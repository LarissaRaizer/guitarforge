/* ===== Sprint 8: estilos e bandas, tablatura com som, correção por microfone, cópia do progresso ===== */
/* Os exercícios são ORIGINAIS: treinam o estilo, não reproduzem músicas das bandas. */
const STYLES=[
{id:'dom',n:'Doom Metal',niv:1,sc:[0,3,5,6,7,10],scn:'Blues',bpm:70,foco:'Andamento lento, peso e a blue note (b5). Bom para começar: há tempo para pensar em cada nota.',
 b:[['Witchfinder General',0,[0,3,5,6,5,3,0,0]],['Cathedral',2,[0,0,6,5,3,5,3,0]],['Crowbar',3,[0,3,0,5,6,5,3,0]],['Uncle Acid & The Deadbeats',5,[0,7,6,5,3,5,6,5]],['The Sword',0,[0,5,7,5,10,7,5,0]]]},
{id:'hrd',n:'Hard Rock',niv:2,sc:[0,3,5,7,10],scn:'Pentatônica Menor',bpm:104,foco:'Groove e melodia com a pentatônica, a base do rock.',
 b:[['Ratt',5,[0,3,5,3,7,5,3,0]],['Dokken',4,[0,7,10,7,5,7,3,0]],['Whitesnake',3,[0,5,3,5,7,10,7,5]],['Warrant',0,[0,0,3,5,0,7,5,3]]]},
{id:'pwr',n:'Power/Heavy Metal',niv:3,sc:[0,2,3,5,7,8,10],scn:'Menor Natural (Eólio)',bpm:128,foco:'Linhas épicas na menor natural, com a 6ª menor dando o drama.',
 b:[['Accept',5,[0,3,5,7,8,7,5,3]],['W.A.S.P.',0,[0,7,8,7,5,3,2,0]],['Savatage',2,[0,2,3,7,8,7,3,2]]]},
{id:'thr',n:'Thrash Metal',niv:4,sc:[0,1,3,5,7,8,10],scn:'Frígio',bpm:150,foco:'Corda grave como pedal e a tensão da b2 (Frígio).',
 b:[['Metallica',0,[0,1,0,3,0,1,5,3]],['Megadeth',2,[0,3,1,0,7,8,7,5]],['Anthrax',5,[0,5,3,1,0,3,5,7]],['Exodus',0,[0,1,3,1,0,8,7,5]],['Sodom',3,[0,0,1,5,3,1,0,1]]]},
{id:'spd',n:'Speed Metal',niv:5,sc:[0,2,3,5,7,8,11],scn:'Menor Harmônica',bpm:176,foco:'Velocidade e saltos na menor harmônica. Comece devagar e suba o andamento.',
 b:[['Skull Fist',0,[0,3,7,8,11,12,8,7]],['Enforcer',5,[0,2,3,5,7,8,11,12]],['Haunt',2,[0,7,5,3,2,3,7,8]],['Ambush',3,[0,8,7,5,3,5,2,0]],['Evil Invaders',0,[0,11,12,8,7,3,2,0]]]}];
const LV=[['Aquecimento','Só o desenho principal, devagar.',.6,20],['Riff','O desenho alternado com a nota pedal (a tônica repetida).',.8,35],['Solo','Desenho, escala subindo em grupos e final uma oitava acima.',1,50]];
const NPT=['Dó','Dó#','Ré','Ré#','Mi','Fá','Fá#','Sol','Sol#','Lá','Lá#','Si'];
const nm=m=>`${NPT[m%12]} (${NOTES[m%12]}${Math.floor(m/12)-1})`;
const DEG=[['tônica','o chão do riff, onde ele descansa'],['2ª menor','a tensão sombria do Frígio'],['2ª maior','nota de passagem'],['3ª menor','é ela que dá a cor "menor"'],['3ª maior','a cor "maior", mais aberta'],['4ª justa','um suspense que pede resolução'],['trítono (b5)','o intervalo mais tenso, a marca do Doom'],['5ª justa','a base do power chord'],['6ª menor','o drama da menor natural e harmônica'],['6ª maior','o brilho do Dórico'],['7ª menor','o peso do rock e do blues'],['7ª maior','a "sensível", que puxa de volta para a tônica']];

const SL={x:null,
tun:()=>S.fb.t=='Personalizada'&&S.custom?S.custom:TUN[S.fb.t]||TUN['E Standard'],
st(){return S.sl||(S.sl={best:{},xp:{d:'',n:0}})},
pos(m,T,rf){let best=null;T.forEach((o,s)=>{const f=m-o;if(f<0||f>22)return;const d=f<rf?rf-f:f>rf+4?f-rf-4:0,c=d*2+s*.1;if(!best||c<best.c)best={m,s,f,c}});return best},
build(sty,band,lv){const T=SL.tun(),rf=band[1],root=T[0]+rf,mo=band[2];let seq;
if(lv==0)seq=mo;else if(lv==1)seq=mo.flatMap(x=>[0,0,x]);
else{const up=[...sty.sc,...sty.sc.map(x=>x+12)].slice(0,sty.sc.length+3),run=[];for(let i=0;i<up.length-2;i+=2)run.push(up[i],up[i+1],up[i+2]);seq=[...mo,...run,...mo.map(x=>x+12),12]}
return{root,rf,notes:seq.map(i=>SL.pos(root+i,T,rf)).filter(Boolean)}},
stop(){MIC.stop();if(SL.x){SL.halt();SL.x.on=false}SL.tuner_on=false},
home(){SL.stop();SL.x=null;const b=SL.st().best;M.innerHTML=`<div class="card"><h3>Setlist</h3><div class="mu">Estilos e bandas sempre abertos, com ou sem ofensiva. A ordem de 1 a 5 é só uma sugestão de dificuldade. Os exercícios são originais, no clima de cada estilo (não são as músicas das bandas).</div><div class="chips"><button class="p" onclick="SL.tuner()">Afinador</button></div></div>`+SL.sw()+
STYLES.map(s=>`<div class="card"><h3>${s.niv}. ${s.n}</h3><div class="mu">${s.foco}</div><div class="chips">${s.b.map((x,i)=>{const n=LV.filter((_,l)=>(b[s.id+i+l]||0)>=90).length;return`<button onclick="SL.band('${s.id}',${i})">${x[0]}${n?` <span class="st">${'★'.repeat(n)}</span>`:''}</button>`}).join('')}</div></div>`).join('')},
band(id,i){SL.stop();SL.x=null;const s=STYLES.find(x=>x.id==id),x=s.b[i],T=SL.tun(),key=NPT[(T[0]+x[1])%12];
M.innerHTML=`<div class="card"><button onclick="SL.home()">← Setlist</button><h3>${x[0]}</h3><div class="mu">${s.n} · Tom de ${key} · ${s.scn} · afinação ${S.fb.t}</div></div>`+
LV.map((l,n)=>{const r=SL.st().best[id+i+n];return`<div class="card"><b>Nível ${n+1}: ${l[0]}</b> <span class="mu">${Math.round(s.bpm*l[2])} BPM</span><div class="mu">${l[1]}</div><div class="mu">${r===undefined?'Ainda não tocado com microfone':`Melhor resultado: ${r}% de primeira${r>=90?' ★':''}`}</div><button class="p" onclick="SL.play('${id}',${i},${n})">Praticar</button></div>`}).join('')+
`<div class="card"><div class="mu">Para estudar as músicas de verdade:</div><a href="https://www.songsterr.com/?pattern=${encodeURIComponent(x[0])}" target="_blank" rel="noopener">Procurar ${x[0]} no Songsterr</a></div>`},
play(id,i,lv){const s=STYLES.find(x=>x.id==id),band=s.b[i],ex=SL.build(s,band,lv);
SL.open({key:id+i+lv,title:`${band[0]} · ${LV[lv][0]}`,sub:`Tom de ${NPT[ex.root%12]} · ${s.scn} · afinação ${S.fb.t}`,notes:ex.notes,root:ex.root%12,bpm:Math.round(s.bpm*LV[lv][2]),xp:LV[lv][3],back:()=>SL.band(id,i)})},
scale(){const f=S.fb,[a,b]=[f.s[0],f.s.slice(2)],iv=(a=='S'?SCALES:CHORDS)[b],T=SL.tun(),lo=f.lo||0,hi=f.hi??22,set=new Set(iv.map(x=>(f.r+x)%12)),all=new Map();
T.forEach((o,s)=>{for(let fr=lo;fr<=hi;fr++){const m=o+fr;if(set.has(m%12)&&!all.has(m))all.set(m,{m,s,f:fr})}});
let up=[...all.values()].sort((p,q)=>p.m-q.m);const r=up.findIndex(n=>n.m%12==f.r);if(r>0)up=up.slice(r);if(up.length)up=up.filter(n=>n.m<=up[0].m+24);
if(up.length<3)return G.toast('Região pequena demais: escolha mais casas');
SL.open({key:'',title:`${NPT[f.r]}: ${b}`,sub:`Subindo e descendo · casas ${lo}–${hi} · ${S.fb.t}`,notes:up.concat(up.slice(0,-1).reverse()),root:f.r,bpm:80,xp:0,back:()=>V.fret()})},
open(x){SL.stop();Object.assign(x,{i:0,bad:new Set(),errs:[],on:false,done:false,speed:1,tms:[],mute:0,paid:false});SL.x=x;SL.draw();scrollTo(0,0)},
draw(){const x=SL.x,mic=!!S.mic;
const spd=`<select id="slspd">${[.5,.75,1].map(v=>`<option value="${v}" ${v==x.speed?'selected':''}>${Math.round(x.bpm*v)} BPM</option>`).join('')}</select>`;
const ctr=mic?`<button id="slmic" class="p">🎤 Tocar e corrigir</button><button id="slhear">▶ Ouvir</button>${spd}<button id="slskip">Pular nota</button><button id="slre">Recomeçar</button>`
:`<button id="slhear" class="p">▶ Tocar junto</button>${spd}<button id="slloop">Repetir: ${x.loop?'sim':'não'}</button><button id="slprev">◀ Nota</button><button id="slnext">Nota ▶</button><button id="slre">Recomeçar</button>`;
M.innerHTML=`<div class="slhead"><button id="slback">← Voltar</button><div><b>${x.title}</b><div class="mu">${x.sub}</div></div></div>${SL.sw(true)}
<div class="card"><div id="tab" class="tab"></div><div class="chips">${ctr}</div><div id="slheard" class="mu" aria-live="polite">${mic?'Toque uma nota por vez, no seu ritmo.':'Sem microfone: toque junto, seguindo o destaque na tablatura.'}</div><div id="sldev"></div></div>
<div id="slmsg" aria-live="polite"></div>
<div class="card"><div id="slnow"></div><div id="slfb" class="fb slfb"></div></div>`;
$('#slback').onclick=()=>{SL.stop();x.back()};$('#slhear').onclick=mic?SL.hear:SL.along;$('#slspd').onchange=e=>{x.speed=+e.target.value;if(x.playing){SL.halt();SL.along()}};$('#slre').onclick=()=>SL.open(x);
if(mic){$('#slmic').onclick=SL.toggle;$('#slskip').onclick=SL.skip}else{$('#slloop').onclick=e=>{x.loop=!x.loop;e.target.textContent='Repetir: '+(x.loop?'sim':'não')};const step=d=>{SL.halt();x.i=Math.max(0,Math.min(x.notes.length-1,x.i+d));SL.paint();Audio_.pluck(x.notes[x.i].m,0,1)};$('#slprev').onclick=()=>step(-1);$('#slnext').onclick=()=>step(1)}
SL.paint()},
/* Botão de ativar/desativar o microfone */
sw(short){const on=!!S.mic;return`<div class="card sw"><div><b>Microfone ${on?'ativado':'desativado'}</b>${short?'':`<div class="mu">${on?'O app pode ouvir e corrigir.':'Você estuda normalmente. Ao ativar, o navegador pede sua permissão.'} O som é analisado só no aparelho: nada é gravado nem enviado.</div>`}</div><button class="${on?'':'p'}" role="switch" aria-checked="${on}" onclick="SL.setMic(${!on})">${on?'Desativar':'Ativar'}</button></div>`},
async setMic(on){SL.stop();if(on){try{if(!await MIC.start(()=>{}))return;MIC.stop();S.mic=true}catch(e){S.mic=false;G.toast('Microfone não liberado');const el=M.querySelector('.sw>div');if(el)el.insertAdjacentHTML('beforeend',`<div class="mu">${MIC.err(e)}</div>`);return}}else S.mic=false;
save();if($('#slspd'))SL.open(SL.x);else if($('#tn')||$('#tnoff'))SL.tuner();else if(view=='tabs')SL.home();else go(view)},
async inputs(){const el=$('#sldev');if(!el||!navigator.mediaDevices.enumerateDevices)return;const l=(await navigator.mediaDevices.enumerateDevices()).filter(d=>d.kind=='audioinput'&&d.deviceId);if(l.length<2){el.innerHTML='';return}
el.innerHTML=`<label class="mu">Entrada de som <select>${l.map((d,i)=>`<option value="${i}" ${d.deviceId==S.micId?'selected':''}>${(d.label||'Entrada '+(i+1)).replace(/</g,'&lt;')}</option>`).join('')}</select></label>`;
el.querySelector('select').onchange=e=>{S.micId=l[+e.target.value].deviceId;save();if($('#tn'))SL.tuner();else{const x=SL.x;MIC.stop();x.on=false;SL.toggle()}}},
/* Estudo sem microfone: o destaque anda junto com o som */
halt(){const x=SL.x;if(!x)return;(x.tms||[]).forEach(clearTimeout);clearInterval(x.clock);x.playing=false;const b=$('#slhear');if(b&&!S.mic)b.textContent='▶ Tocar junto'},
along(){const x=SL.x;if(x.playing)return SL.halt();SL.halt();x.playing=true;$('#slhear').textContent='■ Parar';
if(x.i>=x.notes.length-1)x.i=0;const gap=60000/(x.bpm*x.speed);
const run=from=>{x.tms=x.notes.slice(from).map((n,k)=>setTimeout(()=>{if(SL.x!==x||!$('#tab'))return SL.halt();x.i=from+k;SL.paint();Audio_.pluck(n.m,0,Math.min(1.2,gap/1000*1.5))},k*gap));
x.tms.push(setTimeout(()=>{x.i=0;if(x.loop)run(0);else{SL.halt();SL.paint()}},(x.notes.length-from)*gap+300))};run(x.i);
x.clock=setInterval(()=>{if(document.visibilityState!=='visible')return;x.sec=(x.sec||0)+1;if(x.sec%60)return;const st=SL.st(),d=localDay();if(st.xp.d!==d)st.xp={d,n:0};S.minutes++;S.today.min++;if(st.xp.n<100){st.xp.n+=2;reward(2)}else save()},1000)},
paint(){const x=SL.x,T=SL.tun(),tb=$('#tab');if(!tb)return;let h='<table>';
for(let s=T.length-1;s>=0;s--)h+=`<tr><th>${NOTES[T[s]%12]}</th>${x.notes.map((n,k)=>`<td class="${k<x.i?(x.bad.has(k)?'w':'d'):k==x.i?'c':''}">${n.s==s?`<span>${n.f}</span>`:''}</td>`).join('')}</tr>`;
tb.innerHTML=h+'</table>';const cur=tb.querySelector('td.c');if(cur)tb.scrollLeft=cur.offsetLeft-tb.clientWidth/2;
const n=x.notes[x.i],now=$('#slnow'),fb=$('#slfb');if(!n){now.innerHTML='<b>Fim da sequência</b>';fb.innerHTML='';return}
const d=DEG[(n.m-x.root+120)%12];now.innerHTML=`<b>Nota ${x.i+1} de ${x.notes.length}:</b> corda ${T.length-n.s} (${NOTES[T[n.s]%12]}), ${n.f?'casa '+n.f:'solta'} · <b>${nm(n.m)}</b><div class="mu">${d[0]}: ${d[1]}</div>`;
const lo=Math.max(0,Math.min(...x.notes.map(q=>q.f))),hi=Math.max(lo+4,Math.max(...x.notes.map(q=>q.f)));
renderFret(fb,T,0,[],'n',22,lo,Math.min(22,hi));const rows=fb.querySelectorAll('tr');const td=rows[T.length-1-n.s].children[n.f-lo];if(td){td.innerHTML=`<span class="dot r">${NOTES[n.m%12]}</span>`;fb.scrollLeft=td.offsetLeft-fb.clientWidth/2}},
hear(){const x=SL.x;x.tms.forEach(clearTimeout);const gap=60000/(x.bpm*x.speed);x.mute=Date.now()+x.notes.length*gap+700;
x.tms=x.notes.map((n,k)=>setTimeout(()=>{Audio_.pluck(n.m,0,Math.min(1.2,gap/1000*1.5))},k*gap))},
async toggle(){const x=SL.x,b=$('#slmic');if(x.on){x.on=false;MIC.stop();b.textContent='🎤 Tocar e corrigir';$('#slheard').textContent='Microfone desligado.';return}
if(x.done)return SL.open(x);x.tms.forEach(clearTimeout);x.mute=0;const tr=MIC.tracker();b.textContent='Ligando...';
try{const ok=await MIC.start(r=>{if(SL.x!==x||Date.now()<x.mute)return;const el=$('#slheard');if(!el)return SL.stop();
 if(r.f){const m=Math.round(MIC.midi(r.f)),c=Math.round((MIC.midi(r.f)-m)*100);el.textContent=`Ouvindo: ${nm(m)} ${c>0?'+':''}${c} cents`}else el.textContent=r.rms<.008?'Ouvindo... (silêncio)':'Ouvindo... (som sem nota clara: toque uma corda só)';
 const note=tr(r);if(note)SL.judge(note.f)});
 if(!ok||SL.x!==x)return;x.on=true;b.textContent='■ Parar microfone';SL.inputs()}catch(e){b.textContent='🎤 Tocar e corrigir';$('#slmsg').innerHTML=`<div class="card">${MIC.err(e)}</div>`}},
/* Compara a frequência ouvida com a nota esperada e devolve o tipo de erro e a aula */
explain(f,n){const T=SL.tun(),mf=MIC.midi(f),p=Math.round(mf),c=Math.round((mf-n.m)*100),df=p-n.m,str=T.length-n.s,where=n.f?`corda ${str}, casa ${n.f}`:`corda ${str} solta`;
if(p==n.m&&Math.abs(c)<=35)return null;
if(Math.abs(mf-n.m)<.65)return{t:'afinação',h:`Nota certa, mas ${c>0?'alta':'baixa'} (${c>0?'+':''}${c} cents)`,x:n.f?(c>0?'Você pode estar apertando forte demais ou empurrando a corda para o lado (um bend sem querer). Aperte só o suficiente, logo atrás do traste.':'Confira a afinação desta corda no Afinador.'):'A corda solta está desafinada. Ajuste no Afinador antes de continuar.',a:'É como um rádio um pouco fora da estação: a música é a certa, mas chiando. 100 cents = 1 casa.'};
if(df%12==0)return{t:'oitava',h:`Mesma nota, oitava ${df>0?'acima':'abaixo'}`,x:`Você tocou ${nm(p)}, e o pedido é ${nm(n.m)}: ${where}.`,a:'É o mesmo apartamento em outro andar: o nome se repete a cada 12 semitons (12 casas na mesma corda).'};
if(Math.abs(df)==1)return{t:'casa vizinha',h:`Uma casa ${df>0?'acima':'abaixo'}`,x:`Saiu ${nm(p)}. Vá para ${where}.`,a:'Cada casa é um degrau de meio tom. Você parou um degrau '+(df>0?'depois':'antes')+'.'};
const near=[n.s-1,n.s+1].find(s=>T[s]!==undefined&&T[s]+n.f==p);
if(near!==undefined)return{t:'corda vizinha',h:'Corda vizinha',x:`A casa parece certa, mas saiu ${nm(p)}, o som da corda ${T.length-near}. Toque na ${where}.`,a:'É como bater na porta ao lado: o número está certo, o andar não. Olhe a linha da tablatura antes do número.'};
const alt=n.f+df;return{t:'nota diferente',h:`Saiu ${nm(p)}, o pedido é ${nm(n.m)}`,x:`Está ${Math.abs(df)} semitons ${df>0?'acima':'abaixo'}${alt>=0&&alt<=22?` (seria a casa ${alt} nesta corda)`:''}. O certo é ${where}.`,a:'Na tablatura, a linha é a corda e o número é a casa. A linha de baixo é a corda mais grave.'}},
judge(f){const x=SL.x,n=x.notes[x.i];if(!n||x.done)return;const e=SL.explain(f,n),box=$('#slmsg');
if(!e){box.innerHTML=`<div class="card ok">Certo: ${nm(n.m)}</div>`;x.i++;SL.paint();if(x.i>=x.notes.length)SL.finish();return}
if(!x.bad.has(x.i)){x.bad.add(x.i);x.errs.push(e.t)}
box.innerHTML=`<div class="card err"><b>${e.h}</b><p>${e.x}</p><p class="mu">${e.a}</p><p class="mu">Nesta posição, ${nm(n.m)} é a ${DEG[(n.m-x.root+120)%12][0]} do tom de ${NPT[x.root]}.</p></div>`},
skip(){const x=SL.x;if(x.done||!x.notes[x.i])return;if(!x.bad.has(x.i)){x.bad.add(x.i);x.errs.push('pulada')}x.i++;SL.paint();if(x.i>=x.notes.length){if(x.on||x.errs.some(t=>t!='pulada'))SL.finish();else $('#slmsg').innerHTML='<div class="card">Sequência concluída sem avaliação.</div>'}},
finish(){const x=SL.x;x.done=true;const used=x.on||x.errs.some(t=>t!='pulada');MIC.stop();x.on=false;$('#slmic').textContent='🎤 Tentar de novo';if(!used)return;
const tot=x.notes.length,good=tot-x.bad.size,pc=Math.floor(good/tot*100),st=SL.st(),d=localDay();if(st.xp.d!==d)st.xp={d,n:0};
let xp=Math.min(good,Math.max(0,100-st.xp.n));st.xp.n+=xp;let star='';
if(x.key){const prev=st.best[x.key]||0;if(pc>=90&&prev<90){xp+=x.xp;star=`<p><span class="st">★</span> Nível dominado: +${x.xp} XP</p>`}st.best[x.key]=Math.max(prev,pc)}
if(xp)reward(xp);save();
const cnt={};x.errs.forEach(t=>cnt[t]=(cnt[t]||0)+1);const top=Object.entries(cnt).sort((a,b)=>b[1]-a[1])[0];
const TIP={'afinação':'Afine antes de começar e relaxe a pressão dos dedos.','oitava':'Confira em qual corda está o número na tablatura.','casa vizinha':'Toque mais devagar e olhe o marcador no braço antes de palhetar.','corda vizinha':'Treine só a mão da palheta, nomeando a corda antes de tocar.','nota diferente':'Use "Ouvir" em 50% e decore o desenho em pedaços de 4 notas.','pulada':'Volte às notas puladas isoladamente.'};
$('#slmsg').innerHTML=`<div class="card"><h3>${pc}% de primeira (${good} de ${tot})</h3>${star}<p>${top?`Erro mais comum: <b>${top[0]}</b> (${top[1]}x). ${TIP[top[0]]}`:'Sem erros. Suba o andamento ou vá para o próximo nível.'}</p><div class="mu">Notas marcadas em laranja na tablatura são as que precisaram de nova tentativa.${xp?` Total: +${xp} XP.`:''}</div></div>`},
async tuner(){SL.stop();SL.x=null;const T=SL.tun();M.innerHTML=`<div class="card"><button onclick="SL.home()">← Setlist</button><h3>Afinador</h3><div class="mu">Afinação ${S.fb.t}: toque uma corda solta.</div><div class="chips">${T.map((m,s)=>`<button onclick="Audio_.pluck(${m},0,2)">${T.length-s}ª ${NOTES[m%12]}</button>`).join('')}</div></div>${SL.sw()}${S.mic?'<div class="card tuner"><div id="tn" class="big">–</div><div class="gauge"><i id="tg"></i></div><div id="th2" class="mu">Ligando o microfone...</div><div id="sldev"></div></div>':'<div class="card mu" id="tnoff">Sem microfone, afine de ouvido: toque nos botões acima para ouvir cada corda.</div>'}`;
if(!S.mic)return;
SL.tuner_on=true;let hist=[];try{await MIC.start(r=>{const n=$('#tn');if(!n)return SL.stop();if(!r.f){hist=[];return}hist.push(r.f);hist=hist.slice(-5);const f=[...hist].sort((a,b)=>a-b)[hist.length>>1],mf=MIC.midi(f);
let k=0;T.forEach((m,s)=>{if(Math.abs(m-mf)<Math.abs(T[k]-mf))k=s});const c=Math.round((mf-T[k])*100);n.textContent=`${T.length-k}ª corda · ${NOTES[T[k]%12]}`;$('#tg').style.left=50+Math.max(-50,Math.min(50,c))+'%';
$('#th2').textContent=Math.abs(c)<=8?'Afinada':Math.abs(c)>150?`Longe do alvo: ouvi ${nm(Math.round(mf))}`:c<0?`Baixa (${c} cents): aperte a corda`:`Alta (+${c} cents): afrouxe a corda`;n.classList.toggle('fine',Math.abs(c)<=8)});
const h=$('#th2');if(h&&MIC.stream)h.textContent='Pode tocar.';SL.inputs()}catch(e){const h=$('#th2');if(h)h.textContent=MIC.err(e)}}};

/* Cópia de segurança do progresso */
function bkpSave(){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify({app:'beyond-the-riff',v:1,state:S,lib:LIB.docs})],{type:'application/json'}));a.download=`beyond-the-riff-progresso-${localDay()}.json`;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000)}
async function bkpLoad(file){let d;try{d=JSON.parse(await file.text())}catch(e){}
if(!d||d.app!=='beyond-the-riff'||!d.state||typeof d.state.xp!=='number')return G.toast('Este arquivo não é uma cópia do app');
if(!confirm(`Substituir o progresso atual (${S.xp} XP) pelo da cópia (${d.state.xp} XP)?`))return;
SL.stop();await DB.set('state',d.state);if(Array.isArray(d.lib))await DB.set('lib',d.lib);location.reload()}

/* Ligações com o resto do app */
V.tabs=()=>SL.home();
MENU[1]=['tabs','Tablaturas','Estilos, bandas e microfone'];
(()=>{const n=nav;nav=function(){SL.stop();n()};
const fr=V.fret;V.fret=function(){SL.stop();fr.apply(V,arguments);$('#fb').insertAdjacentHTML('afterend',`<div class="card"><button class="p" onclick="SL.scale()">${S.mic?'🎤 Treinar esta escala com correção':'Estudar esta escala na tablatura'}</button> <span class="mu">usa a região e o tom escolhidos</span></div>`)};
const fo=FC.open;FC.open=function(){SL.stop();fo.apply(FC,arguments)};
const hm=V.home;V.home=()=>{hm();M.insertAdjacentHTML('beforeend',SL.sw()+'<div class="card"><b>Seu progresso</b><div class="mu">É salvo sozinho neste navegador e continua aqui mesmo que a ofensiva acabe. Guarde uma cópia para trocar de aparelho ou se limpar o navegador.</div><div class="chips"><button class="p" onclick="bkpSave()">Salvar cópia</button><label class="file">Restaurar cópia<input type="file" accept=".json,application/json" hidden onchange="this.files[0]&&bkpLoad(this.files[0])"></label></div></div>')}})();
document.addEventListener('visibilitychange',()=>{if(document.visibilityState!=='visible'){MIC.stop();SL.halt();if(SL.x){SL.x.on=false;const b=$('#slmic');if(b)b.textContent='🎤 Tocar e corrigir'}}});
if(navigator.storage&&navigator.storage.persist)navigator.storage.persist().catch(()=>{});
