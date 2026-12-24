const {test}=require('node:test');
const assert=require('node:assert/strict');
const Beat=require('../app/beat.js');
const makeCapture=require('../app/capture.cjs');
const {createStudio,page}=require('../run.cjs');
function run(seq,delay=1150){
 let t=0,total=0;
 const b=new Beat(delay);
 for(const [ms,type] of seq) for(let i=0;i<ms;i+=50){
   t+=50;if(type==='gap')continue;
   total+=+b.sample(t,type==='talk',type!=='unknown')
 }
 return total
}
test('idle and brief movements never advance',()=>{
 assert.equal(run([[3000,'silent'],[440,'talk'],[3100,'silent']]),0)
});
test('real pause advances exactly once',()=>{
 assert.equal(run([[1800,'talk'],[18000,'silent']]),1)
});
test('repeat cue with a hesitation inside',()=>{
 assert.equal(run([[1800,'talk'],[420,'silent'],[1000,'talk'],[2100,'silent'],[1200,'talk'],[2000,'silent']]),2)
});
test('uncertain or missing frames cannot complete a phrase',()=>{
 for(const style of ['gap','unknown']) assert.equal(run([[1600,'talk'],[820,'silent'],[750,style],[2600,'silent']]),0)
});
test('pause setting changes behavior',()=>{
 const seq=[[1400,'talk'],[1150,'silent']];
 assert.equal(run(seq,800),1);assert.equal(run(seq,1750),0)
});
test('stale, duplicate and out-of-order readings do not accumulate',()=>{
 const b=new Beat();for(let n=0;n<100;n++)b.sample(20,true);
 b.sample(0,true);assert.equal(b.voice,0)
});
function harness(){
 const calls=[];
 class SDK{
   static availableCameras(){
     calls.push(['discover']);
     return Array.from({length:8},(_,i)=>({id:'private-id-'+i,name:'private-name-'+i}))
   }
   constructor(o){this.events={};calls.push(['init',o]);this.data=3}
   useCamera(v){calls.push(['camera',v])}
   on(name,f){this.events[name]=f}
   start(){calls.push(['start']);harness.active=this}
   async stopAsync(){calls.push(['stop'])}
   async destroy(){calls.push(['destroy'])}
 }
 const lib={SmartSpectraSDK:SDK,MetricType:{TALKING:13},CameraSelection:{default:'default',byId:id=>({kind:'byId',id})},decodeMetrics:v=>v};
 return {calls,lib}
}
test('adapter selects only TALKING, suppresses telemetry and clears camera',async()=>{
 const h=harness(),seen=[],errors=[];
 const cap=makeCapture(h.lib,s=>seen.push(s),x=>errors.push(x));
 cap.start('dummy');
 assert.deepEqual(h.calls[0][1].requestedMetrics,[13]);assert.equal(h.calls[0][1].enableTelemetry,false);
 assert.deepEqual(h.calls.slice(1),[['camera','default'],['start']]);
 const cb=harness.active.events;
 const samples=[{timestamp:1e6,stable:true,detected:true},{timestamp:2e6,stable:true,detected:false},{timestamp:3e6,stable:false,detected:false}];
 cb.metrics({face:{talking:samples}});cb.metrics({face:{talking:samples}});
 cb.validationStatus(1);cb.metrics({face:{talking:[{timestamp:4e6,stable:true,detected:false}]}});
 assert.deepEqual(seen,[{state:'yes',ms:1000},{state:'no',ms:2000},{state:'missing'},{state:'missing'}]);
 cb.validationStatus(2);assert.deepEqual(errors,['multiple']);await cap.stop();
 assert.deepEqual(h.calls.slice(-2),[['stop'],['destroy']])
});
test('no live access in exported standalone preview',()=>{
 assert.doesNotMatch(page(false),/window\.bridgeToken="[a-f0-9]{64}"/)
});
test('bridge enforces consent and origin, streams only synthetic speech state, stops on exit',async t=>{
 const h=harness(),srv=createStudio(()=>h.lib);
 await new Promise(done=>srv.listen(0,'127.0.0.1',done));t.after(()=>srv.halt());
 const origin='http://127.0.0.1:'+srv.address().port;
 const p=await (await fetch(origin)).text();const token=p.match(/window\.bridgeToken="([a-z0-9]+)"/)[1];
 const go=(site,consent,insightsConsent=true)=>fetch(origin+'/session',{method:'POST',headers:{origin:site,'Content-Type':'application/json','X-QuietCue':token},body:JSON.stringify({consent,insightsConsent,key:'dummy'})});
 assert.equal((await go('https://example.com',true)).status,403);
 assert.equal((await go(origin,false)).status,400);assert.deepEqual(h.calls,[]);
 assert.equal((await go(origin,true,false)).status,400);
 assert.equal((await go(origin,true,null)).status,400);assert.deepEqual(h.calls,[]);
 const good=await go(origin,true); assert.equal(good.status,200);
 harness.active.events.metrics({face:{talking:[{timestamp:1e6,detected:true,stable:true}]}});
 const rd=good.body.getReader();const first=await rd.read();
 assert.deepEqual(JSON.parse(new TextDecoder().decode(first.value)),{state:'yes',ms:1000});
 await rd.cancel();
 for(let i=0;i<50&&h.calls.at(-1)[0]!=='destroy';i++)await new Promise(r=>setTimeout(r,20));
 assert.equal(h.calls.at(-1)[0],'destroy')
});

test('missing camera consent or automatic processing consent is rejected before loading the SDK',async t=>{
 let loads=0;
 const srv=createStudio(()=>{loads++;throw Error('unexpected load')});
 await new Promise(done=>srv.listen(0,'127.0.0.1',done));t.after(()=>srv.halt());
 const origin='http://127.0.0.1:'+srv.address().port;
 const html=await (await fetch(origin)).text();
 const token=html.match(/window\.bridgeToken="([a-z0-9]+)"/)[1];
 for(const opts of [{},{consent:true},{insightsConsent:true},{consent:1,insightsConsent:true},{consent:true,insightsConsent:'true'}]){
  const r=await fetch(origin+'/session',{method:'POST',headers:{origin,'Content-Type':'application/json','X-QuietCue':token},body:JSON.stringify({...opts,key:'dummy',cameraIndex:0})});
  assert.equal(r.status,400)
 }
 assert.equal(loads,0)
});
async function consentedSession(t,load){
 const srv=createStudio(load);
 await new Promise(done=>srv.listen(0,'127.0.0.1',done));t.after(()=>srv.halt());
 const origin='http://127.0.0.1:'+srv.address().port;
 const html=await (await fetch(origin)).text();
 const token=html.match(/window\.bridgeToken="([a-z0-9]+)"/)[1];
 return async cameraIndex=>{
   const response=await fetch(origin+'/session',{method:'POST',signal:AbortSignal.timeout(4000),
     headers:{origin,'Content-Type':'application/json','X-QuietCue':token},
     body:JSON.stringify({consent:true,insightsConsent:true,key:'dummy',cameraIndex})});
   assert.equal(response.status,200);
   return response
 }
}
test('numbered cameras resolve locally by opaque ID, including indices 0 and 7',async t=>{
 const h=harness(),session=await consentedSession(t,()=>h.lib);
 for(const index of [0,7]){
   const response=await session(index);
   assert.deepEqual(h.calls.slice(-4).map(call=>call[0]),['discover','init','camera','start']);
   assert.deepEqual(h.calls.at(-2),['camera',{kind:'byId',id:'private-id-'+index}]);
   harness.active.events.error(7,'private-name-'+index);
   assert.deepEqual(JSON.parse(await response.text()),{state:'end',cause:'device'});
   assert.deepEqual(h.calls.slice(-2),[['stop'],['destroy']])
 }
});
test('invalid camera indices end with device before the SDK loads',async t=>{
 let loads=0;
 const session=await consentedSession(t,()=>{loads++;throw Error('unexpected load')});
 for(const index of [null,false,'0',-1,8,1.5,{},[]]){
   assert.deepEqual(JSON.parse(await (await session(index)).text()),{state:'end',cause:'device'})
 }
 assert.equal(loads,0)
});
test('missing cameras and discovery failures never fall back to a different device',async t=>{
 const h=harness(),session=await consentedSession(t,()=>h.lib);
 for(const discover of [()=>[],()=>[{id:' '}],()=>{throw Error('private-name')}]){
   h.lib.SmartSpectraSDK.availableCameras=discover;
   assert.deepEqual(JSON.parse(await (await session(0)).text()),{state:'end',cause:'device'});
   assert.deepEqual(h.calls,[])
 }
});
test('synchronous SDK startup errors use safe causes and release the camera',async t=>{
 const h=harness(),session=await consentedSession(t,()=>h.lib);
 for(const [code,cause] of [[2,'auth'],[4,'quota'],[5,'network'],[7,'device'],[13,'metric'],[14,'light'],[99,'sdk']]){
   h.lib.SmartSpectraSDK.prototype.start=()=>{throw Object.assign(Error('private-id'),{code})};
   assert.deepEqual(JSON.parse(await (await session(0)).text()),{state:'end',cause});
   assert.deepEqual(h.calls.slice(-2),[['stop'],['destroy']])
 }
});
test('unreliable data always cancels an armed pause on every slider setting',()=>{
 for(let ms=650;ms<=2400;ms+=50){
  assert.equal(run([[1550,'talk'],[ms-100,'silent'],[50,'unknown'],[3400,'silent']],ms),0)
 }
});
test('one real pause advances exactly once for all slider settings',()=>{
 for(let ms=650;ms<=2400;ms+=50){
  assert.equal(run([[2300,'talk'],[ms+5000,'silent']],ms),1)
 }
});
test('Lite requests 640 by 480 at 30 fps, or the camera default only by user selection',async()=>{
  const h=harness(),observed=[],errors=[];
  h.lib.SmartSpectraSDK.prototype.useCamera=function(...opts){observed.push(opts)};
  const cap=makeCapture(h.lib,()=>{},x=>errors.push(x));
  cap.start('dummy');await cap.stop();
  cap.start('dummy',1,'auto');await cap.stop();
  cap.start('dummy',0,'invalid');await cap.stop();
  assert.deepEqual(observed,[['default',{width:640,height:480,fps:30}],[{kind:'byId',id:'private-id-1'}]]);
  assert.deepEqual(errors,['device'])
});
test('Low frame warnings invalidate pending pauses and no vendor text is sent',async()=>{
 const h=harness(),seen=[];
 const cap=makeCapture(h.lib,s=>seen.push(s),()=>{});
 cap.start('dummy');
 const cb=harness.active.events;
 cb.validationStatus(11,0,'sensitive');cb.metrics({face:{talking:[{timestamp:10,stable:true,detected:true}]}});
 cb.validationStatus(5);cb.validationStatus(0);cb.metrics({face:{talking:[{timestamp:10000,stable:true,detected:true}]}});
 assert.deepEqual(seen,[{state:'missing',tip:'lowRate'},{state:'missing',tip:'dark'},{state:'yes',ms:10}]);
 await cap.stop()
});
