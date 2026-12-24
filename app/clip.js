// This visible second view paints a cue, pause gate and binary speech samples.
// It never gets camera frames, audio, a key, a desktop or a screen-capture stream.
function makeClipView(canvas, display, problem){
  let g=null;
  let stream, rec, started, chunks=[],url=null, current=null,lastTime=0;
  let closing=false, lastRender=0, frozenAt=0;
  const trace=Array(65).fill(null);
  const C='#b4efc6', P='#ffad80', N='#f8f6ec', M='#a9c1b8';
  const supported=!!(canvas.getContext&&canvas.captureStream&&window.MediaRecorder&&MediaRecorder.isTypeSupported);
  const mime=supported&&['video/webm;codecs=vp8','video/webm','video/mp4'].find(s=>MediaRecorder.isTypeSupported(s));
  function rect(x,y,w,h,color,r=0){
    g.fillStyle=color;g.beginPath();
    if(g.roundRect)g.roundRect(x,y,w,h,r);
    else g.rect(x,y,w,h);
    g.fill()
  }
  function word(s,x,y,size,color=N,weight=600,align='left',face='Arial, sans-serif',max=1160){
    g.font=weight+' '+size+'px '+face;g.fillStyle=color;g.textAlign=align;
    g.direction=/[\u0600-\u06ff]/.test(String(s))?'rtl':'ltr';g.fillText(s,x,y,max)
  }
  function split(cue,size){
    const out=[];let line='';g.font='bold '+size+'px Arial, sans-serif';
    for(const token of cue.split(/\s+/)){
      const next=line?line+' '+token:token;
      if(line&&g.measureText(next).width>1090){out.push(line);line=token}
      else line=next
    }
    if(line)out.push(line);return out
  }
  function render(){
    if(!current)return;
    const {cue,index,total,delay,signal,fraction,armed,ended,autoSteps,manualSteps}=current;
    const now=closing?frozenAt:performance.now();lastRender=now;
    if(now-lastTime>=90){trace.push(signal);trace.shift();lastTime=now}
    const seconds=Math.floor((now-started)/1000);
    const pad=n=>String(n).padStart(2,'0');
    const elapsed=pad(Math.floor(seconds/60))+':'+pad(seconds%60);
    const col=signal===null?M:signal?C:P;
    rect(0,0,1280,720,'#0d2624');rect(48,47,55,55,C,15);
    rect(61,62,29,4,'#133c32',2);rect(61,72,22,4,'#133c32',2);rect(61,82,13,4,'#133c32',2);
    word('QuietCue',122,87,40,N,700);
    word((closing?'Last reading   /   ':'Live rehearsal   /   ')+elapsed,1220,83,28,M,600,'right');
    rect(48,132,1184,2,'#2c4c44');
    word('CUE  '+pad(index+1)+'  /  '+pad(total),640,190,23,C,700,'center');
    let sz=67,rows=split(cue,sz);
    while(rows.length>2&&sz>36){sz-=3;rows=split(cue,sz)}
    rows.forEach((line,i)=>word(line,640,320+(i-(rows.length-1)/2)*sz*1.34,sz,N,700,'center','Arial, sans-serif',1100));
    rect(48,433,1184,6,'#31554b',3);rect(48,433,1184*(index+1)/total,6,C,3);
    word('SmartSpectra SDK   /   Face motion',50,495,24,M);
    word('TALKING = '+(signal===null?'—':signal?'1':'0'),50,551,38,col,700,'left','monospace');
    word(signal===null?'Signal unclear':signal?'Speech motion':'Quiet',410,548,25,col);
    trace.forEach((n,i)=>{const h=n===null?4:n?43:12;rect(50+i*10,619-h/2,6,h,n===null?'#3c5c55':n?C:P,3)});
    rect(749,474,2,180,'#355349');
    word('Pause threshold   '+(delay/1000).toFixed(2)+' s',800,495,24,M);
    word(closing?(ended?'Complete':'Stopped'):signal===null?'Waiting for signal':fraction>0?'Holding a pause':armed?'Ready for a pause':'Waiting for speech',800,550,29,N);
    rect(800,610,421,15,'#35544c',7);
    if(fraction>0)rect(800,610,421*fraction,15,P,7);
    word('No audio or camera frames in this clip',50,688,21,M,500);
    word('Line changes    /    Automatic  '+autoSteps+'     Manual  '+manualSteps,1220,688,22,C,600,'right');
  }
  function detach(){stream?.getTracks().forEach(track=>track.stop());stream=null}
  function clear(){if(url)URL.revokeObjectURL(url);url=null;chunks=[];if(!rec){g?.clearRect(0,0,1280,720);current=null;trace.fill(null)}}
  function start(sample){
    if(!mime||rec)return false;
    if(!g)g=canvas.getContext('2d',{alpha:false});
    if(!g)return false;
    clear();closing=false;current=sample;started=performance.now();lastTime=0;render();
    try{
      stream=canvas.captureStream(12);
      const recorder=new MediaRecorder(stream,{mimeType:mime,videoBitsPerSecond:2200000});
      rec=recorder;
      recorder.ondataavailable=e=>{if(e.data?.size)chunks.push(e.data)};
      recorder.onerror=()=>{rec=null;detach();clear();problem()};
      recorder.onstop=()=>{
        if(rec!==recorder)return;
        rec=null;detach();const type=recorder.mimeType||mime;
        const data=new Blob(chunks,{type});clear();
        if(!data.size){problem();return}
        url=URL.createObjectURL(data);
        display(url,type.includes('mp4')?'mp4':'webm')
      };
      recorder.start(1000);return true;
    }catch{rec=null;detach();clear();return false}
  }
  function update(sample){
    if(rec?.state==='recording'&&!closing){
      current=sample;
      if(performance.now()-lastRender>=75)render()
    }
  }
  function stop(){
    if(rec?.state!=='recording'||closing)return;
    // Camera capture stops independently. Hold only the final canvas reading
    // so a slow video encoder has time to include the last cue and counts.
    closing=true;frozenAt=performance.now();const recorder=rec;
    function holdLast(){
      if(rec!==recorder||recorder.state!=='recording')return;
      render();
      try{stream.getVideoTracks()[0]?.requestFrame?.()}catch{}
    }
    holdLast();
    for(const wait of [160,450,850])setTimeout(holdLast,wait);
    setTimeout(()=>{if(rec===recorder&&recorder.state==='recording')recorder.stop()},1350);
  }
  return {start,update,stop,clear,enabled:!!mime,active:()=>!!rec}
}
