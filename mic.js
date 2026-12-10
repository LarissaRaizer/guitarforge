/* ===== Microfone: detecção de altura (algoritmo YIN), 100% no aparelho ===== */
const MIC={stream:null,node:null,src:null,tm:null,gen:0,
yin(buf,sr){const W=2048,min=Math.floor(sr/1400),max=Math.min(Math.floor(sr/55),buf.length-W);let rms=0;for(let i=0;i<W;i++)rms+=buf[i]*buf[i];rms=Math.sqrt(rms/W);
if(rms<.008)return{rms,f:null};const d=new Float32Array(max+1);let sum=0;d[0]=1;
for(let t=1;t<=max;t++){let v=0;for(let i=0;i<W;i++){const x=buf[i]-buf[i+t];v+=x*x}sum+=v;d[t]=sum?v*t/sum:1}
let t=min;for(;t<max;t++)if(d[t]<.15){while(t+1<max&&d[t+1]<d[t])t++;break}
if(t>=max)return{rms,f:null};const a=d[t-1],b=d[t],c=d[t+1],den=a-2*b+c,tau=t+(den?(a-c)/(2*den):0);return{rms,f:sr/tau}},
midi:f=>69+12*Math.log2(f/440),
/* Transforma leituras contínuas em "notas tocadas": exige leitura estável e um novo ataque para repetir. */
tracker(){let cand=null,n=0,last=null,armed=true,low=1,fs=[];return(r)=>{
if(!r.f){if(r.rms<.008){armed=true;low=0}cand=null;n=0;fs=[];return null}
if(r.rms<low)low=r.rms;else if(!armed&&r.rms>low*1.45&&r.rms>.015){armed=true;n=0;fs=[]}
const m=Math.round(MIC.midi(r.f));if(m===cand){n++;fs.push(r.f)}else{cand=m;n=1;fs=[r.f]}
if(n<3)return null;const jump=last===null?99:Math.abs(m-last);
if(!armed&&(jump===0||jump===12||jump===19))return null;
last=m;armed=false;low=r.rms;const s=fs.slice(-3).sort((x,y)=>x-y);return{f:s[1],m}}},
async start(onFrame){MIC.stop();const gen=MIC.gen;
if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia)throw new Error('nomic');
const au={echoCancellation:false,noiseSuppression:false,autoGainControl:false},id=typeof S!=='undefined'&&S&&S.micId;let st;
try{st=await navigator.mediaDevices.getUserMedia({audio:id?{...au,deviceId:{exact:id}}:au})}catch(e){if(!id)throw e;st=await navigator.mediaDevices.getUserMedia({audio:au})}
if(gen!==MIC.gen){st.getTracks().forEach(t=>t.stop());return false}
const c=Audio_.c();await c.resume();MIC.stream=st;MIC.src=c.createMediaStreamSource(st);MIC.node=c.createAnalyser();MIC.node.fftSize=4096;MIC.src.connect(MIC.node);
const buf=new Float32Array(MIC.node.fftSize);MIC.tm=setInterval(()=>{MIC.node.getFloatTimeDomainData(buf);onFrame(MIC.yin(buf,c.sampleRate))},50);return true},
stop(){MIC.gen++;clearInterval(MIC.tm);MIC.tm=null;if(MIC.src)MIC.src.disconnect();if(MIC.stream)MIC.stream.getTracks().forEach(t=>t.stop());MIC.stream=MIC.src=MIC.node=null},
err(e){return e&&e.message==='nomic'||location.protocol==='file:'?'Este navegador não liberou o microfone. Abra o app pelo link com https (GitHub Pages).':'Microfone bloqueado ou indisponível. Toque no cadeado ao lado do endereço, permita o microfone e tente de novo.'}};
