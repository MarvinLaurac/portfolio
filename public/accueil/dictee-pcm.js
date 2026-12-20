// Échantillons mono pour le moteur Vosk local. Aucun retour audio vers les haut-parleurs.
class DicteePCM extends AudioWorkletProcessor {
 constructor(){
  super();
  this.samples=new Float32Array(1600);
  this.used=0;
  this.port.onmessage=()=>{
   if(this.used)this.port.postMessage(this.samples.slice(0,this.used));
   this.port.postMessage(null);
   this.done=true
  }
 }
 process(inputs){
  if(this.done)return false;
  const input=inputs[0]?.[0];
  if(input)for(const value of input){
   this.samples[this.used++]=value*32768;
   if(this.used===this.samples.length){
    this.port.postMessage(this.samples);
    this.used=0
   }
  }
  return true
 }
}
registerProcessor('dictee-pcm',DicteePCM);
