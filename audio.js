const NOTES=['C','C#','D','D#','E','F','F#','G','G#','A','A#','B'];
const SCALES={'Pentatônica Menor':[0,3,5,7,10],'Pentatônica Maior':[0,2,4,7,9],'Blues':[0,3,5,6,7,10],'Maior (Jônio)':[0,2,4,5,7,9,11],'Menor Natural (Eólio)':[0,2,3,5,7,8,10],'Dórico':[0,2,3,5,7,9,10],'Frígio':[0,1,3,5,7,8,10],'Lídio':[0,2,4,6,7,9,11],'Mixolídio':[0,2,4,5,7,9,10],'Lócrio':[0,1,3,5,6,8,10],'Menor Harmônica':[0,2,3,5,7,8,11],'Menor Melódica':[0,2,3,5,7,9,11],'Frígio Dominante':[0,1,4,5,7,8,10],'Diminuta (T-S)':[0,2,3,5,6,8,9,11]};
const CHORDS={'Maior':[0,4,7],'Menor':[0,3,7],'Diminuto':[0,3,6],'Aumentado':[0,4,8],'7M':[0,4,7,11],'m7':[0,3,7,10],'7 (Dominante)':[0,4,7,10],'m7(b5)':[0,3,6,10],'sus2':[0,2,7],'sus4':[0,5,7]};
const IVL=['Uníssono','2ª menor','2ª maior','3ª menor','3ª maior','4ª justa','Trítono','5ª justa','6ª menor','6ª maior','7ª menor','7ª maior','Oitava'];
const IVS=['1','b2','2','b3','3','4','b5','5','b6','6','b7','7'];
const Audio_={ctx:null,
c(){return this.ctx||(this.ctx=new (window.AudioContext||window.webkitAudioContext)())},
pluck(m,t=0,d=1.2){const c=this.c(),f=440*2**((m-69)/12),o=c.createOscillator(),g=c.createGain(),l=c.createBiquadFilter(),s=c.currentTime+t;o.type='sawtooth';o.frequency.value=f;l.type='lowpass';l.frequency.setValueAtTime(3000,s);l.frequency.exponentialRampToValueAtTime(400,s+d);g.gain.setValueAtTime(.0001,s);g.gain.exponentialRampToValueAtTime(.25,s+.01);g.gain.exponentialRampToValueAtTime(.0001,s+d);o.connect(l);l.connect(g);g.connect(c.destination);o.start(s);o.stop(s+d+.05)},
seq(ms,gap=.45){ms.forEach((m,i)=>this.pluck(m,i*gap))},
chord(ms){ms.forEach((m,i)=>this.pluck(m,i*.03,1.8))},
click(){const c=this.c(),o=c.createOscillator(),g=c.createGain();o.frequency.value=1000;g.gain.setValueAtTime(.3,c.currentTime);g.gain.exponentialRampToValueAtTime(.001,c.currentTime+.05);o.connect(g);g.connect(c.destination);o.start();o.stop(c.currentTime+.06)},
prog(root,degs){degs.forEach((d,i)=>{const r=root+d[0];setTimeout(()=>this.chord(d[1].map(x=>r+x)),i*1100)})}};
