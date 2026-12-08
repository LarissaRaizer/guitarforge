const A={rnd:a=>a[Math.floor(Math.random()*a.length)],shuf(a){return a.map(x=>[Math.random(),x]).sort((p,q)=>p[0]-q[0]).map(x=>x[1])},
gens:[
()=>{const r=A.rnd(NOTES),i=1+Math.floor(Math.random()*11),a=NOTES[(NOTES.indexOf(r)+i)%12];return{id:`iv:${r}:${i}`,theme:'Intervalos',q:`Qual é a ${IVL[i]} acima de ${r}?`,ans:a,pool:NOTES,exp:`${IVL[i]} = ${i} semitons. ${r} + ${i} semitons = ${a}. Na guitarra: mesma corda, ${i} casas à frente.`}},
()=>{const n=Object.keys(CHORDS).slice(0,7),t=A.rnd(n),r=A.rnd(NOTES),a=CHORDS[t].map(x=>NOTES[(NOTES.indexOf(r)+x)%12]).join(' ');const w=A.shuf(n.filter(x=>x!==t)).slice(0,3).map(x=>CHORDS[x].map(y=>NOTES[(NOTES.indexOf(r)+y)%12]).join(' '));return{id:`ch:${r}:${t}`,theme:'Acordes',q:`Quais as notas de ${r} ${t}?`,ans:a,opts:A.shuf([a,...w]),exp:`Fórmula de ${t}: semitons [${CHORDS[t]}] a partir de ${r}.`}},
()=>{const k=A.rnd(Object.keys(SCALES).slice(0,5)),r=A.rnd(NOTES),a=SCALES[k].map(x=>NOTES[(NOTES.indexOf(r)+x)%12]).join(' ');const w=A.shuf(Object.keys(SCALES).filter(x=>x!==k)).slice(0,3).map(x=>SCALES[x].map(y=>NOTES[(NOTES.indexOf(r)+y)%12]).join(' '));return{id:`sc:${r}:${k}`,theme:'Escalas',q:`Notas de ${r} ${k}?`,ans:a,opts:A.shuf([a,...w]),exp:`${k}: semitons [${SCALES[k]}] a partir de ${r}.`}},
()=>{const t=A.rnd(['E Standard','Drop D','D Standard']),s=Math.floor(Math.random()*6),f=1+Math.floor(Math.random()*12),a=NOTES[(TUN[t][s]+f)%12];return{id:`fb:${t}:${s}:${f}`,theme:'Braço',q:`${t}: qual nota na corda ${6-s} (1=aguda), casa ${f}?`,ans:a,pool:NOTES,exp:`Nota solta ${NOTES[TUN[t][s]%12]} + ${f} semitons = ${a}.`}}],
build(g){const q=g();q.opts=q.opts||A.shuf([q.ans,...A.shuf(q.pool.filter(x=>x!==q.ans)).slice(0,3)]);return q},
next(S){const due=Object.entries(S.cards).filter(([k,c])=>c.due<=Date.now()).sort((a,b)=>a[1].ease-b[1].ease)[0];
if(due&&Math.random()<.6){for(let i=0;i<60;i++){const q=A.build(A.rnd(A.gens));if(q.id===due[0])return q}}
const w=Object.entries(S.stats).filter(([k,v])=>v.n>=3&&v.ok/v.n<.6).map(x=>x[0]);const th=w.length&&Math.random()<.5?w[0]:null;
for(let i=0;i<30;i++){const q=A.build(A.rnd(A.gens));if(!th||q.theme===th)return q}return A.build(A.rnd(A.gens))},
review(S,q,ok){const c=S.cards[q.id]||{ease:2.5,int:0,due:0};if(ok){c.int=c.int?Math.ceil(c.int*c.ease):1;c.ease=Math.min(3,c.ease+.1)}else{c.int=0;c.ease=Math.max(1.3,c.ease-.3)}c.due=Date.now()+(ok?c.int*864e5:6e4);S.cards[q.id]=c;
const t=S.stats[q.theme]||(S.stats[q.theme]={n:0,ok:0});t.n++;if(ok)t.ok++}};
