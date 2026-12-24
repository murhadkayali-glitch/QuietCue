// Only the user-initiated desktop path loads the native package.
'use strict';
function validCameraIndex(index) {
  return index===undefined || (Number.isInteger(index) && index>=0 && index<=7);
}
const failureCodes=new Map([[2,'auth'],[4,'quota'],[5,'network'],[6,'server'],[7,'device'],[13,'metric'],[14,'light']]);
function failureCause(code,fallback='sdk') {
  return failureCodes.get(code) ?? fallback;
}
function createCapture(library, onSample, onFailure) {
  let sdk=null,valid=true,last=0;
  function start(secret,cameraIndex,profile='lite') {
    if(sdk) throw new Error('busy');
    if(!['lite','auto'].includes(profile))return onFailure('device');
    if(!validCameraIndex(cameraIndex))return onFailure('device');
    const {SmartSpectraSDK, MetricType, CameraSelection, decodeMetrics} = library;
    let camera=CameraSelection.default;
    if(cameraIndex!==undefined) {
      // Discover only for an explicit selection. Keep opaque IDs inside this process.
      try {
        const id=SmartSpectraSDK.availableCameras()[cameraIndex]?.id;
        if(typeof id!=='string'||!id.trim())return onFailure('device');
        camera=CameraSelection.byId(id);
      } catch(ex) {return onFailure(failureCause(ex?.code,'device'))}
    }
    const active=new SmartSpectraSDK({apiKey:secret,requestedMetrics:[MetricType.TALKING],
      enableAccumulatedOutput:false, enableTelemetry:false, logLevel:library.SmartSpectraLogLevel?.kNone??4});
    sdk=active;
    active.on('validationStatus', code=>{
      if(active!==sdk)return;
      valid=code===0;
      if(!valid){
        // A small allowlist of camera guidance only. No raw device, text or image data.
        const tip=({3:'center',5:'dark',6:'bright',10:'adjusting',11:'lowRate',12:'steady',13:'further',14:'closer',15:'center',16:'center',17:'center'})[code];
        onSample(tip?{state:'missing',tip}:{state:'missing'});
      }
      if(code===2) onFailure('multiple');
    });
    active.on('error',code=>{if(active===sdk)onFailure(failureCause(code))});
    active.on('metrics',(buffer,ts)=>{
      if(active!==sdk || !valid)return;
      try{
        const msg=decodeMetrics(buffer);
        if(!msg || Buffer.isBuffer(msg)) return onSample({state:'missing'});
        const list=msg.face?.talking;
        if(!list?.length)return;
        for(const item of list) {
          const stamp=Number(item.timestamp)||Number(ts);
          if(!Number.isFinite(stamp)||stamp<=last) continue;
          last=stamp;
          if(item.stable!==true || typeof item.detected!=='boolean') onSample({state:'missing'});
          else onSample({state:item.detected?'yes':'no',ms:stamp/1000});
        }
      }catch{onFailure('decode')}
    });
    if(profile==='lite')active.useCamera(camera,{width:640,height:480,fps:30});
    else active.useCamera(camera);
    active.start();
  }
  async function stop(){
    const current=sdk;sdk=null;
    if(!current)return;
    try{await current.stopAsync()}finally{await current.destroy()}
  }
  return {start,stop};
}
module.exports=createCapture;
module.exports.validCameraIndex=validCameraIndex;
module.exports.failureCause=failureCause;
