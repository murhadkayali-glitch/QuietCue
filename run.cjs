'use strict';
const http = require('node:http'), fs = require('node:fs'), path = require('node:path');
const {randomBytes} = require('node:crypto');
const {spawn}=require('node:child_process');
const startCapture=require('./app/capture.cjs');
const src = f=>fs.readFileSync(path.join(__dirname,'app',f),'utf8');
const token=randomBytes(32).toString('hex');
function page(connected=false){
  const js=['beat.js','clip.js','screen.js'].map(src).join('\n');
  return src('layout.html').replace('/*STYLES*/',()=>src('studio.css'))
    .replace('/*LOCAL*/',()=>connected?'window.bridgeToken="'+token+'";':'')
    .replace('/*SCRIPT*/',()=>js)
}
function createStudio(nativeLibrary=()=>require('@smartspectra/node-sdk')) {
  let inUse=null;
  function fail(res,code){res.writeHead(code);res.end()}
  const srv=http.createServer(async (req,res)=>{
    const host='127.0.0.1:'+srv.address().port;
    res.setHeader('Cache-Control','no-store');
    res.setHeader('Content-Security-Policy',"default-src 'none'; style-src 'unsafe-inline'; script-src 'unsafe-inline'; connect-src 'self'; media-src blob:; base-uri 'none'; form-action 'none'; frame-ancestors 'none'");
    res.setHeader('X-Content-Type-Options','nosniff');
    res.setHeader('Permissions-Policy','microphone=(), camera=()');
    res.setHeader('Referrer-Policy','no-referrer');
    if(req.headers.host!==host)return fail(res,403);
    if(req.method==='GET' && req.url==='/'){
      res.writeHead(200,{'Content-Type':'text/html; charset=utf-8'});res.end(page(true));return;
    }
    if(req.method!=='POST'||!['/session','/stop'].includes(req.url))return fail(res,404);
    if(req.headers.origin!=='http://'+host||req.headers['x-quietcue']!==token)return fail(res,403);
    if(req.url==='/stop'){if(inUse)await inUse('stop');res.end();return}
    if(inUse) return fail(res,409);
    if(req.headers['content-type']!=='application/json')return fail(res,415);
    let chunks='', payload;
    try{
      for await(const part of req){if(chunks.length+part.length>4096)return fail(res,413);chunks+=part}
      payload=JSON.parse(chunks);chunks='';
    }catch{return fail(res,400)}
    if(!payload || payload.consent!==true || payload.insightsConsent!==true || typeof payload.key!=='string'||!payload.key.trim())return fail(res,400);
    if(payload.profile!==undefined&&!['lite','auto'].includes(payload.profile))return fail(res,400);
    if(inUse) return fail(res,409);
    res.writeHead(200,{'Content-Type':'application/x-ndjson; charset=utf-8'});res.flushHeaders();
    const send=x=>{ if(!res.destroyed&&!res.writableEnded)res.write(JSON.stringify(x)+'\n') };
    let cap,ending=false;
    const limit=setTimeout(()=>end('limit'),180000);
    const heart=setInterval(()=>send({state:'heartbeat'}),1000);
    async function end(cause) {
      if(ending)return;ending=true;
      clearTimeout(limit);clearInterval(heart);
      if(!res.destroyed){send({state:'end',cause});res.end()}
      const watchdog=setTimeout(()=>process.exit(1),5000);watchdog.unref();
      try{await cap?.stop()}catch{console.error('Camera did not shut down normally. Closing the local app.');process.exit(1)}
      clearTimeout(watchdog);inUse=null;
    }
    inUse=end;
    res.on('close',()=>end('stop'));
    try {
      if(!startCapture.validCameraIndex(payload.cameraIndex))return end('device');
      cap=startCapture(nativeLibrary(), send, reason=>setImmediate(()=>end(reason)));
      cap.start(payload.key.trim(),payload.cameraIndex,payload.profile);
    } catch(ex) {
      const code=ex?.code;
      const cause=code==='MODULE_NOT_FOUND'||code==='ERR_DLOPEN_FAILED'?'package':startCapture.failureCause(code);
      setImmediate(()=>end(cause));
    }
    finally {payload.key=''}
  });
  srv.halt=async()=>{if(inUse)await inUse('stop');srv.close();srv.closeAllConnections()};
  return srv;
}
module.exports={createStudio,page};
if(require.main===module){
  const srv=createStudio();
  srv.listen(0,'127.0.0.1',()=>{
    const url='http://127.0.0.1:'+srv.address().port+'/';
    console.log('QuietCue  |  '+url+'\nOpen this address locally. Stop with Ctrl+C. No camera starts on launch.');
    if(!process.argv.includes('--no-open')){
      const cmd=process.platform==='win32'?['rundll32',['url.dll,FileProtocolHandler',url]]:process.platform==='darwin'?['open',[url]]:['xdg-open',[url]];
      const child=spawn(cmd[0],cmd[1],{stdio:'ignore',detached:true});child.on('error',()=>{});child.unref();
    }
  });
  for(const signal of ['SIGINT','SIGTERM'])process.on(signal,async()=>{await srv.halt();process.exit(0)});
}
