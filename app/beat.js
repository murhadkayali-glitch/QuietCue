/* Pure transition rule shared by the offline simulator and the camera path.
   A pause is counted only after evidence of speaking, never after missing data. */
(function(root) {
  class Beat {
    constructor(delay=1150) {this.delay=delay;this.reset()}
    reset(){ this.last=null;this.voice=0;this.pause=0;this.prev=false;this.phase='ready' }
    sample(time, talking, reliable=true){
      if(!reliable || typeof talking!=='boolean' || !Number.isFinite(time)){
        this.reset();this.phase='lost';return false
      }
      if(this.last!==null && time<=this.last) return false;
      if(this.last!==null && time-this.last>420) this.reset();
      const dt=this.last===null?0:time-this.last;
      this.last=time;
      if(talking){
        if(this.prev) this.voice+=dt;
        this.pause=0;
        this.phase=this.voice>=680?'armed':'speech';
      } else {
        if(!this.prev)this.pause+=dt;
        const armed=this.voice>=680;
        if(!armed && this.pause>240) this.voice=0;
        this.phase=armed?'pause':'ready';
        if(armed && this.pause>=this.delay){this.reset();return true}
      }
      this.prev=talking;return false
    }
    fraction(){return this.phase==='pause'?Math.min(1,this.pause/this.delay):0}
  }
  if(typeof module!=='undefined') module.exports=Beat;
  else root.Beat=Beat;
})(globalThis);
