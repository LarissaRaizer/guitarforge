let S,view='home',Q=null,E=null;const $=s=>document.querySelector(s),M=$('#main'),today=()=>localDay();
const D0={xp:0,streak:0,last:'',minutes:0,done:0,cards:{},stats:{},ach:[],today:{d:'',min:0,m:[]},theme:'dark',trail:{},tech:{},fb:{r:9,s:'Pentatônica Menor',t:'E Standard',k:'sc',mode:'n'}};
const save=()=>DB.set('state',S);
const reward=(x)=>{G.add(S,x);S.done++;save()};
const TABS=[['home','🏠','Início'],['mission','🎯','Missão'],['fret','🎸','Braço'],['ear','👂','Ouvido'],['quiz','❓','Quiz'],['tech','⚡','Técnicas'],['trail','🗺','Trilha'],['lib','📚','Biblioteca']];
function nav(){$('#nav').innerHTML=TABS.map(t=>`<button class="${t[0]===view?'on':''}" onclick="go('${t[0]}')">${t[1]}<br>${t[2]}</button>`).join('')}
function go(v){view=v;nav();V[v]();scrollTo(0,0)}
const bar=p=>`<div class="bar"><i style="width:${Math.min(100,p)}%"></i></div>`;
const V={
home(){const l=G.lvl(S.xp),b=G.base(l),n=G.base(l+1),p=(S.xp-b)/(n-b)*100,st=Object.entries(S.stats).map(([k,v])=>[k,Math.round(v.ok/v.n*100),v.n]).sort((a,c)=>c[1]-a[1]);
M.innerHTML=`<div class="grid"><div class="card"><div class="mu">Nível</div><div class="big">${l}</div></div><div class="card"><div class="mu">XP</div><div class="big">${S.xp}</div></div><div class="card"><div class="mu">🔥 Sequência</div><div class="big">${S.streak}d</div></div><div class="card"><div class="mu">Horas</div><div class="big">${(S.minutes/60).toFixed(1)}</div></div></div>
<div class="card">Progresso até o nível ${l+1}${bar(p)}</div><div class="card">Meta diária (60 min): ${S.today.min} min${bar(S.today.min/60*100)}</div>
<div class="card"><b>Pontos fortes</b><div class="mu">${st.filter(x=>x[1]>=70).map(x=>x[0]+' '+x[1]+'%').join(' · ')||'—'}</div><b>Pontos fracos</b><div class="mu">${st.filter(x=>x[1]<70).map(x=>x[0]+' '+x[1]+'%').join(' · ')||'—'}</div></div>
<div class="card"><b>Escalas dominadas:</b> ${Object.keys(S.trail).length}/${TRAIL.length} · <b>Técnicas:</b> ${Object.keys(S.tech).length}/${TECH.length}<br><b>Próxima meta:</b> ${(TRAIL.find((t,i)=>!S.trail['t'+i])||{n:'Trilha completa!'}).n}</div>
<div class="card"><b>Conquistas</b><br>${G.ACH.map(a=>`<span class="${S.ach.includes(a.id)?'':'mu'}">${S.ach.includes(a.id)?a.t:'🔒 '+a.t.slice(2)}</span>`).join('<br>')}</div><button class="p" onclick="go('mission')">▶ Começar missão de hoje</button>`},
mission(){const ms=ST.mission();M.innerHTML=`<div class="card"><h3>Missão de Hoje</h3>${ms.map((x,i)=>`<div class="card"><b>${x.m} min</b> — ${x.t} <span class="mu">+${x.x}XP</span><br>${S.today.m[i]?'✅ Concluído':`<button onclick="ST.start(${x.m},false,addMin)">⏱ Timer</button> <button class="p" onclick="doneM(${i},${x.x},${x.m})">Concluir</button>`}</div>`).join('')}</div>
<div class="card">Estudo livre:<br>${[15,30,60,120].map(m=>`<button onclick="ST.start(${m},false,addMin)">${m} min</button>`).join(' ')} <button onclick="ST.start(0,true,addMin)">🍅 Pomodoro 25</button> <button onclick="ST.stop()">■ Parar</button></div>`},
fret(){const f=S.fb,tl=Object.keys(TUN).concat(S.custom?['Personalizada']:[]);M.innerHTML=`<div class="card"><select id="r">${NOTES.map((n,i)=>`<option value="${i}" ${i==f.r?'selected':''}>${n}</option>`).join('')}</select> <select id="k">${[...Object.keys(SCALES).map(x=>'S:'+x),...Object.keys(CHORDS).map(x=>'C:'+x)].map(x=>`<option value="${x}" ${x==f.s?'selected':''}>${x.replace(/^[SC]:/,(m)=>m=='S:'?'Escala ':'Arpejo ')}</option>`).join('')}</select> <select id="t">${tl.map(x=>`<option ${x==f.t?'selected':''}>${x}</option>`).join('')}</select> <select id="m"><option value="n">Notas</option><option value="iv" ${f.mode=='iv'?'selected':''}>Intervalos</option></select><br><br><input id="ct" placeholder="Afinação custom: D2 A2 D3 G3 B3 E4" style="width:70%"> <button onclick="cust()">OK</button></div><div class="card fb" id="fb"></div><div class="mu">Toque nas casas para ouvir a nota.</div>`;
const draw=()=>{f.r=+$('#r').value;f.s=$('#k').value;f.t=$('#t').value;f.mode=$('#m').value;const[a,b]=[f.s[0],f.s.slice(2)],iv=(a=='S'?SCALES:CHORDS)[b];renderFret($('#fb'),f.t=='Personalizada'?S.custom:TUN[f.t],f.r,iv,f.mode,22,f.lo||0,f.hi??22);save()};['r','k','t','m'].forEach(i=>$('#'+i).onchange=draw);draw()},
ear(){const modes=['Intervalos','Acordes','Escalas'];if(!E)E={m:0};M.innerHTML=`<div class="card">${modes.map((x,i)=>`<button class="${E.m==i?'p':''}" onclick="E={m:${i}};V.ear()">${x}</button>`).join(' ')}</div><div class="card" id="ea"></div>`;newEar()},
quiz(){Q=A.next(S);M.innerHTML=`<div class="card"><span class="mu">${Q.theme}</span><h3>${Q.q}</h3><div class="opts">${Q.opts.map((o,i)=>`<button onclick="ans(${i})">${o}</button>`).join('')}</div><div id="fb2"></div></div>`},
tech(){M.innerHTML=TECH.map(t=>`<div class="card"><b>${t.n}</b> <span class="mu">início ${t.b[0]} · rec. ${t.b[1]} · avançado ${t.b[2]} BPM</span><br>🎯 ${t.g}<br>✔ ${t.c}<br>Melhor BPM: <b>${S.tech[t.id]||'—'}</b><br><input type="number" id="b_${t.id}" placeholder="BPM" style="width:90px"> <button class="p" onclick="tech('${t.id}')">Registrar</button> <button onclick="metro(+$('#b_${t.id}').value||${t.b[0]})">Metrônomo</button></div>`).join('')},
trail(){M.innerHTML=TRAIL.map((t,i)=>`<div class="card"><b>Módulo ${i+1}</b> — ${t.n} ${S.trail['t'+i]?'✅':''}<br><button onclick="S.fb.s='S:${t.s}';go('fret')">Ver no braço</button> <button onclick="Audio_.seq(SCALES['${t.s}'].map(x=>57+x).concat([69]),.35)">▶ Ouvir</button> ${S.trail['t'+i]?'':`<button class="p" onclick="S.trail['t${i}']=1;reward(50)">Dominei! +50XP</button>`}</div>`).join('')},
lib(){M.innerHTML=`<div class="card"><input type="file" id="up" accept=".txt,.md" multiple> <span class="mu">Arquivos ficam só no seu dispositivo (TXT/MD).</span><br><br><input id="q" placeholder="Buscar palavras-chave" style="width:70%"> <button onclick="srch()">Buscar</button><div>${LIB.docs.map(d=>`<span class="mu">📄 ${d.name} <a href="#" onclick="LIB.del('${d.name}').then(V.lib)">✕</a></span>`).join('<br>')}</div></div><div id="res"></div>`;$('#up').onchange=async e=>{for(const f of e.target.files)await LIB.add(f);V.lib()}}};
function addMin(m){S.minutes+=m;S.today.min+=m;reward(Math.round(m*2));V[view]&&view=='home'&&V.home()}
function doneM(i,x,m){S.today.m[i]=1;S.minutes+=m;S.today.min+=m;reward(x);if(S.today.m.filter(Boolean).length==4){G.toast('🏅 Missão completa! +50 XP bônus');S.xp+=50}save();V.mission()}
function ans(i){const ok=Q.opts[i]===Q.ans;A.review(S,Q,ok);if(ok)reward(5);save();document.querySelectorAll('.opts button').forEach((b,j)=>{b.disabled=1;if(Q.opts[j]===Q.ans)b.classList.add('ok');else if(j===i)b.classList.add('no')});$('#fb2').innerHTML=`<p>${ok?'✅ Correto! +5 XP':'❌ Resposta: '+Q.ans}</p><p class="mu">${Q.exp}</p><button class="p" onclick="V.quiz()">Próxima</button>`}
function newEar(){const r=48+Math.floor(Math.random()*12);let a,opts,play;if(E.m==0){const i=1+Math.floor(Math.random()*12);a=IVL[i];opts=IVL.slice(1);play=()=>Audio_.seq([r,r+i],.7)}else if(E.m==1){const k=Object.keys(CHORDS).slice(0,4);a=A.rnd(k);opts=k;play=()=>Audio_.chord(CHORDS[a].map(x=>r+x))}else{const k=['Maior (Jônio)','Menor Natural (Eólio)','Pentatônica Menor','Dórico','Frígio','Mixolídio'];a=A.rnd(k);opts=k;play=()=>Audio_.seq(SCALES[a].concat([12]).map(x=>r+x),.35)}
E.a=a;E.p=play;$('#ea').innerHTML=`<button class="p" onclick="E.p()">▶ Ouvir</button><div class="opts">${opts.map(o=>`<button onclick="earAns(this,'${o}')">${o}</button>`).join('')}</div><div id="ef"></div>`;play()}
function earAns(b,o){document.querySelectorAll('#ea .opts button').forEach(x=>x.disabled=true);const ok=o===E.a,t=S.stats.Ouvido||(S.stats.Ouvido={n:0,ok:0});t.n++;if(ok){t.ok++;reward(5)}save();b.classList.add(ok?'ok':'no');$('#ef').innerHTML=`${ok?'✅ Acertou! +5 XP':'❌ Era: '+E.a} <button class="p" onclick="newEar()">Próximo</button>`}
function tech(id){const v=+$('#b_'+id).value,t=TECH.find(x=>x.id==id);if(!v)return G.toast('Informe o BPM');if(v>(S.tech[id]||0)){S.tech[id]=v;reward(20+Math.floor(v/10))}else G.toast('Abaixo do seu recorde — continue!');save();V.tech()}
let mt=null;function metro(b){if(mt){clearInterval(mt);mt=null;return}Audio_.click();mt=setInterval(()=>Audio_.click(),60000/b);G.toast('Metrônomo '+b+' BPM (clique de novo para parar)')}
function cust(){const t=parseTuning($('#ct').value);if(!t)return G.toast('Formato inválido');S.custom=t;S.fb.t='Personalizada';save();V.fret()}
function srch(){const r=LIB.search($('#q').value);$('#res').innerHTML=r.map(x=>`<div class="card"><b>${x.name}</b><br><span class="mu">${x.p.replace(/</g,'&lt;')}</span></div>`).join('')||'<div class="card">Nada encontrado.</div>'}
$('#hf').onclick=()=>document.body.classList.toggle('hyper');$('#th').onclick=()=>{S.theme=S.theme=='dark'?'light':'dark';document.body.dataset.theme=S.theme;save()};
(async()=>{await DB.init();S=Object.assign({},D0,await DB.get('state',{}));if(S.today.d!==today())S.today={d:today(),min:0,m:[]};document.body.dataset.theme=S.theme;await LIB.load();go('menu');if('serviceWorker'in navigator&&location.protocol!='file:')navigator.serviceWorker.register('service-worker.js').catch(()=>{})})();

/* ===== Sprint 1: Campanhas ===== */
TABS.splice(2,0,['camp','🏆','Campanhas']);
V.camp=()=>{CAMP.check(S);const s=CAMP.st(S);M.innerHTML=CAMP.list.map(c=>{const open=s.open.includes(c.id),n=CAMP.cnt(S,c),tot=c.ms.reduce((a,m)=>a+m.x,0),d=s.done[c.id]||[];
if(!open)return`<div class="card camp lock"><h3>🔒 ${c.n}</h3><div class="mu">${c.d}</div><div class="mu">Requer ${c.req} XP — faltam ${Math.max(0,c.req-S.xp)} XP</div>${bar(S.xp/c.req*100)}</div>`;
return`<div class="card camp"><h3>${c.i} ${c.n}</h3><div class="mu">${c.d}</div><div class="mu">Inspirada em: ${c.b}</div>${bar(n/c.ms.length*100)}<div class="mu">${n}/${c.ms.length} missões · ${CAMP.xp(S,c)}/${tot} XP</div>${c.ms.map((m,i)=>`<div class="card"><b>${m.t}</b> <span class="mu">+${m.x} XP</span><div class="mu">${m.d}</div>${d[i]?'✅ Concluída':`<button onclick="go('${m.go}')">Praticar</button> <button class="p" onclick="campDone('${c.id}',${i})">Concluir</button>`}</div>`).join('')}<div class="mu">${CAMP.achs(c).map(a=>(s.ach.includes(a.id)?'🏆 ':'🔒 ')+a.t).join(' · ')}</div></div>`}).join('')+`<div class="card"><b>Histórico</b>${s.hist.slice(0,10).map(h=>`<div class="mu">${new Date(h.t).toLocaleString('pt-BR')} — ${h.m}</div>`).join('')||'<div class="mu">—</div>'}</div>`};
function campDone(id,i){const c=CAMP.list.find(x=>x.id==id),s=CAMP.st(S);if(!s.open.includes(id))return;const d=s.done[id]||(s.done[id]=[]);if(d[i])return;d[i]=1;reward(c.ms[i].x);V.camp()}

/* ===== Sprint 2: botão Desafios do Braço ===== */
(()=>{const f=V.fret;V.fret=function(){FC.stop();f.apply(V,arguments);M.insertAdjacentHTML('afterbegin','<div class="card"><button class="p" onclick="FC.open()">🎯 Desafios do Braço</button> <span class="mu">modo gamificado</span></div>')}})();

/* ===== Sprint 3: região do braço e campo harmônico ===== */
const REG=[['Braço todo',0,22],['Casas 0–4',0,4],['Casas 5–8',5,8],['Casas 7–10',7,10],['Casas 12–15',12,15],['Casas 17–20',17,20]];
const HF={
Menor:{sc:'Menor Natural (Eólio)',deg:['i','ii°','III','iv','v','VI','VII'],tri:['Menor','Diminuto','Maior','Menor','Menor','Maior','Maior'],tet:['m7','m7(b5)','7M','m7','m7','7M','7 (Dominante)'],use:['Menor Natural (Eólio)','Pentatônica Menor','Blues','Menor Harmônica']},
Maior:{sc:'Maior (Jônio)',deg:['I','ii','iii','IV','V','vi','vii°'],tri:['Maior','Menor','Menor','Maior','Maior','Menor','Diminuto'],tet:['7M','m7','m7','7M','7 (Dominante)','m7','m7(b5)'],use:['Maior (Jônio)','Pentatônica Maior','Mixolídio','Lídio']}};
const SUF={'Maior':'','Menor':'m','Diminuto':'°','7M':'7M','m7':'m7','7 (Dominante)':'7','m7(b5)':'m7(b5)'};
function setRegion(lo,hi){S.fb.lo=lo;S.fb.hi=hi;save();V.fret()}
function setStart(v){const lo=+v;setRegion(lo,Math.min(22,lo+3))}
function showFret(s,r){S.fb.s=s;if(r!==undefined)S.fb.r=r;save();V.fret()}
function setKey(m){S.fb.key=m;save();V.fret()}
(()=>{const prev=V.fret;V.fret=function(){prev.apply(V,arguments);const f=S.fb,lo=f.lo||0,hi=f.hi??22;
$('#fb').insertAdjacentHTML('beforebegin',`<div class="card"><b>Região do braço</b><div class="chips">${REG.map(x=>`<button class="${lo==x[1]&&hi==x[2]?'p':''}" onclick="setRegion(${x[1]},${x[2]})">${x[0]}</button>`).join('')}</div>${rangeUI('setRegion',lo,hi)}</div>`);
const m=f.key||(/Maior|Lídio|Mixolídio/.test(f.s)?'Maior':'Menor'),h=HF[m],sc=SCALES[h.sc];
const kr=f.kr??4;
const chip=(label,scale,root)=>`<button class="${f.s==scale&&f.r==root?'p':''}" onclick="showFret('${scale}',${root})">${label}</button>`;
const rows=h.deg.map((d,i)=>{const r=(kr+sc[i])%12,c=t=>chip(NOTES[r]+SUF[t],'C:'+t,r);return`<tr><td><b>${d}</b></td><td>${c(h.tri[i])}</td><td>${c(h.tet[i])}</td><td class="mu">${CHORDS[h.tri[i]].map(x=>NOTES[(r+x)%12]).join(' ')}</td></tr>`}).join('');
M.insertAdjacentHTML('beforeend',`<div class="card" id="hfield"><h3>Campo harmônico</h3><label>Tom da música <select onchange="S.fb.kr=+this.value;save();V.fret()">${NOTES.map((n,i)=>`<option value="${i}" ${i==kr?'selected':''}>${n}</option>`).join('')}</select></label> <button class="${m=='Maior'?'p':''}" onclick="setKey('Maior')">Maior</button> <button class="${m=='Menor'?'p':''}" onclick="setKey('Menor')">Menor</button>
<table class="hf"><tr class="mu"><td>Grau</td><td>Tríade</td><td>Tétrade</td><td>Notas da tríade</td></tr>${rows}</table>
<b>Escalas para esse tom</b><div class="chips">${h.use.map(n=>chip(NOTES[kr]+' '+n,'S:'+n,kr)).join('')}</div>
${m=='Menor'?`<div class="mu">Dica de metal: troque o ${NOTES[(kr+7)%12]}m por ${NOTES[(kr+7)%12]}7 para criar tensão antes de voltar ao ${NOTES[kr]}m, e use a Menor Harmônica nesse momento.</div>`:''}
<div class="mu">Toque em um acorde ou escala para ver no braço, na região escolhida.</div></div>`)}})();

/* ===== Sprint 4: o Palco (menu central) ===== */
const MENU=[['fret','Braço','Escalas, regiões e campo harmônico'],['tabs','Tablaturas','Em construção'],['ear','Ouvido','Intervalos, acordes e escalas'],['desafios','Duelo','Desafios de notas e velocidade'],['camp','Turnê','Campanhas do Thrash ao Doom'],['lib','Acervo','Sua biblioteca de materiais'],['home','Camarim','Seu progresso e conquistas']];
const EXTRA=[['mission','Show de hoje'],['quiz','Quiz'],['tech','Técnica'],['trail','Trilha']];
const FLAME='<svg viewBox="0 0 24 30"><path d="M13 1c1 6-5 8-5 13-2-1-3-3-3-5C2 12 1 16 2 20c1 6 5 9 10 9s10-3 10-10C22 11 15 9 13 1z" fill="currentColor"/><path d="M12 16c0 4-4 5-4 8s2 5 4 5 4-2 4-5-3-4-4-8z" fill="#fff3c4"/></svg>',EMBLEM='<svg viewBox="0 0 60 66" aria-hidden="true"><path d="M30 64C14 48 3 32 3 17 3 7 15 2 30 2s27 5 27 15c0 15-11 31-27 47z" fill="#17121c" stroke="#7c3aed" stroke-width="3"/><path d="M34 9L17 36h11l-5 20 21-30H32z" fill="#22d3ee"/></svg>';
const streakNow=()=>S.last===localDay()||S.last===localDay(Date.now()-864e5)?S.streak:0;
function week(){const n=streakNow(),lit=new Set();if(n){const[y,m,d]=S.last.split('-').map(Number);for(let i=0;i<Math.min(n,7);i++)lit.add(localDay(new Date(y,m-1,d-i,12).getTime()))}
const now=new Date();return['D','S','T','Q','Q','S','S'].map((l,i)=>{const k=localDay(new Date(now.getFullYear(),now.getMonth(),now.getDate()-now.getDay()+i,12).getTime());return`<li class="${lit.has(k)?'on':''}${i==now.getDay()?' hoje':''}">${l}</li>`}).join('')}
nav=function(){FC.stop();document.body.dataset.view=view;$('#nav').innerHTML=view=='menu'?'':`<button onclick="go('menu')">← Voltar ao palco</button>`};
V.desafios=()=>FC.open();
V.tabs=()=>{M.innerHTML=`<div class="card"><h3>Tablaturas</h3><p>O leitor com som ainda não foi construído.</p><p class="mu">Enquanto isso, você pode estudar a região e a escala da música no Braço.</p><button class="p" onclick="go('fret')">Abrir o Braço</button></div>`};
V.menu=()=>{CAMP.check(S);const s=CAMP.st(S),open=CAMP.list.filter(c=>s.open.includes(c.id));
const cur=open.find(c=>CAMP.cnt(S,c)<c.ms.length)||open[open.length-1]||CAMP.list[0],n=CAMP.cnt(S,cur),done=s.done[cur.id]||[];
const goal=cur.ms.find((m,i)=>!done[i]),ach=CAMP.achs(cur).find(a=>!s.ach.includes(a.id)),next=CAMP.list.find(c=>!s.open.includes(c.id)),k=streakNow();
M.innerHTML=`<div class="stage">
<div class="hud"><div class="fire ${k?'on':''}">${FLAME}<b>${k}</b><small>ofensiva</small></div>${EMBLEM}<div class="score"><b>${String(S.xp).padStart(5,'0')}</b><small>XP · nível ${G.lvl(S.xp)}</small></div></div>
<h1>Beyond<br>the Riff</h1><ul class="week">${week()}</ul>
<div class="poster"><div class="menu">${MENU.map(x=>`<button onclick="go('${x[0]}')"><b>${x[1]}</b><small>${x[2]}</small></button>`).join('')}</div>
<div class="extra">${EXTRA.map(x=>`<button onclick="go('${x[0]}')">${x[1]}</button>`).join('')}</div></div>
<div class="rack"><button onclick="go('camp')"><small>Campanha atual</small><b>${cur.n}</b>${bar(n/cur.ms.length*100)}<small>${n} de ${cur.ms.length} missões</small></button>
<button onclick="go('${goal?goal.go:'camp'}')"><small>Objetivo atual</small><b>${goal?goal.t:'Campanha concluída'}</b></button>
<button onclick="go('camp')"><small>Próxima conquista</small><b>${ach?ach.t:'Todas desta campanha'}</b>${ach?`<small>${ach.n-n==1?'falta 1 missão':`faltam ${ach.n-n} missões`}</small>`:''}</button>
<button onclick="go('camp')"><small>Próximo desbloqueio</small><b>${next?next.n:'Tudo liberado'}</b>${next?`<small>faltam ${Math.max(0,next.req-S.xp)} XP</small>`:''}</button></div></div>`};

/* ===== Sprint 6: região livre no Braço e nos Desafios (braço horizontal) ===== */
function rangeUI(fn,lo,hi){const o=v=>[...Array(23)].map((_,i)=>`<option ${i==v?'selected':''}>${i}</option>`).join('');
return`<div class="range">Da casa <select class="de" onchange="${fn}(+this.value,Math.max(+this.value,${hi}))">${o(lo)}</select> até a casa <select class="ate" onchange="${fn}(Math.min(${lo},+this.value),+this.value)">${o(hi)}</select></div>`}
const fcReg=()=>{let lo=S.fb.lo||0,hi=S.fb.hi??22;hi=Math.max(hi,Math.min(22,lo+3));lo=Math.min(lo,hi-3);return[lo,hi]};
function setRegionFC(lo,hi){S.fb.lo=lo;S.fb.hi=hi;save();FC.go(FC.m)}
FC.grid=function(w0=-1){const T=FC.tun(),[lo,hi]=fcReg(),full=lo==0&&hi==22;let h='<table>';
for(let s=T.length-1;s>=0;s--){h+='<tr>';for(let f=lo;f<=hi;f++)h+=`<td class="${f?'':'n0'}${full&&w0>=0&&(f<w0||f>w0+4)?' dis':''}" data-m="${T[s]+f}"></td>`;h+='</tr>'}
h+='<tr>';for(let f=lo;f<=hi;f++)h+=`<td>${!full||[3,5,7,9,12,15,17,19,21].includes(f)?f:''}</td>`;return h+'</tr></table>'};
(()=>{const go0=FC.go,nx0=FC.nx;
FC.go=function(m){go0.call(FC,m)};
FC.nx=function(){nx0.call(FC);const g=$('#fg');if(!g||!g.firstChild)return;const[lo,hi]=fcReg(),full=lo==0&&hi==22;
if(FC.T&&FC.T.pc!=null&&![...g.querySelectorAll('td[data-m]')].some(t=>+t.dataset.m%12==FC.T.pc))return FC.nx();
if(FC.T&&FC.T.set&&!full)$('#fq').textContent=$('#fq').textContent.replace(/casas \d+–\d+/,`casas ${lo}–${hi}`);
let r=$('#freg');if(!r){g.insertAdjacentHTML('beforebegin','<div id="freg"></div>');r=$('#freg')}
r.innerHTML=`<div class="chips">${REG.map(x=>`<button class="${lo==x[1]&&hi==x[2]?'p':''}" onclick="setRegionFC(${x[1]},${x[2]})">${x[0]}</button>`).join('')}</div>${rangeUI('setRegionFC',lo,hi)}${FC.m=='spd'?'<div class="mu">Mudar a região reinicia a rodada.</div>':''}`}})();

/* ===== Sprint 7: estrelas por prática, campanhas sempre abertas ===== */
CAMP.list.forEach(c=>c.req=0);
let P=null;
const MIN=180,rec=(c,i)=>{const s=S.star||(S.star={});return s[c+i]||(s[c+i]={sec:0,day:{},hits:0,clean:false,got:0})};
const isTech=m=>m.go=='tech',bpmOf=m=>+(m.d.match(/(\d+) BPM/)||[0,80])[1],daysOk=r=>Object.values(r.day).filter(x=>x>=MIN).length;
const starsOf=(m,r)=>[r.sec>=MIN,daysOk(r)>=3,r.sec>=MIN&&(isTech(m)?r.clean:r.hits>=10)];
const nStars=c=>c.ms.reduce((a,m,i)=>a+starsOf(m,rec(c.id,i)).filter(Boolean).length,0);
const medal=c=>{const n=nStars(c),all=c.ms.every((m,i)=>starsOf(m,rec(c.id,i))[0]);return n==15?'Ouro':all&&n>=10?'Prata':all?'Bronze':''};
function award(){const c=CAMP.list.find(x=>x.id==P.cid),m=c.ms[P.i],r=rec(P.cid,P.i),n=starsOf(m,r).filter(Boolean).length;
if(n>r.got){const gain=(n-r.got)*m.x;r.got=n;const s=CAMP.st(S);(s.done[c.id]||(s.done[c.id]=[]))[P.i]=1;CAMP.log(S,`★ ${m.t}: ${n} de 3`);reward(gain);G.toast(`★ ${n} de 3 em ${m.t} · +${gain} XP`)}}
function startP(cid,i){stopP(true);const c=CAMP.list.find(x=>x.id==cid);P={cid,i,sec:0};P.tm=setInterval(tickP,1000);go(c.ms[i].go);drawP()}
function tickP(){if(!P||document.visibilityState!=='visible')return;const r=rec(P.cid,P.i),d=localDay();P.sec++;r.sec++;r.day[d]=(r.day[d]||0)+1;
if(r.day[d]%60==0&&r.day[d]<=900){S.minutes++;S.today.min++;reward(2)}award();if(P.sec%10==0)save();drawP()}
function stopP(quiet){if(!P)return;clearInterval(P.tm);P=null;if(mt){clearInterval(mt);mt=null}save();drawP();if(!quiet)go('camp')}
function cleanP(){rec(P.cid,P.i).clean=true;award();save();drawP()}
function drawP(){let el=$('#pbar');if(!P){if(el)el.remove();document.body.classList.remove('praticando');return}
const c=CAMP.list.find(x=>x.id==P.cid),m=c.ms[P.i],r=rec(P.cid,P.i);document.body.classList.add('praticando');
if(!el){el=document.createElement('div');el.id='pbar';document.body.appendChild(el)}
const t=`${Math.floor(P.sec/60)}:${String(P.sec%60).padStart(2,'0')}`,st=starsOf(m,r).map(x=>x?'★':'☆').join('');
const key=P.cid+P.i+st+r.clean+(r.sec>=MIN);
if(el.dataset.k!=key){el.dataset.k=key;el.innerHTML=`<div><b>${m.t}</b> <span class="st">${st}</span> <span id="ptm"></span></div><div class="chips"><button onclick="go('${m.go}')">Abrir treino</button>${isTech(m)?`<button onclick="metro(${bpmOf(m)})">Metrônomo ${bpmOf(m)}</button>${r.sec>=MIN&&!r.clean?`<button class="p" onclick="cleanP()">Toquei limpo a ${bpmOf(m)} BPM</button>`:''}`:''}<button onclick="stopP()">Encerrar</button></div>`}
$('#ptm').textContent=t+(isTech(m)?'':` · ${Math.min(10,r.hits)}/10 acertos`)}
function hitP(where){if(!P)return;const m=CAMP.list.find(x=>x.id==P.cid).ms[P.i];if(m.go!=where)return;rec(P.cid,P.i).hits++;award();drawP()}
(()=>{const rv=A.review;A.review=function(s,q,ok){rv.apply(A,arguments);if(ok)hitP('quiz')};
const ea=earAns;earAns=function(b,o){const ok=o===E.a;ea(b,o);if(ok)hitP('ear')};
const fh=FC.hit;FC.hit=function(){fh.apply(FC,arguments);hitP('fret')}})();
V.camp=()=>{CAMP.check(S);const s=CAMP.st(S);M.innerHTML=`<div class="card"><h3>Turnê</h3><div class="mu">Tudo aberto para treinar. Estrelas: ★ 3 min de prática · ★★ 3 min em 3 dias diferentes · ★★★ técnica: confirmar que saiu limpo; demais: 10 acertos.<br>Selos: Bronze (★ nas 5 missões) · Prata (10 estrelas) · Ouro (15).</div></div>`+
CAMP.list.map(c=>{const md=medal(c),n=nStars(c);return`<div class="card camp"><h3>${c.n}</h3><div class="mu">${c.d}</div>${bar(n/15*100)}<div class="mu">${n}/15 estrelas · ${md?'Selo de '+md:'sem selo ainda'}</div>${c.ms.map((m,i)=>`<div class="card"><b>${m.t}</b> <span class="st">${starsOf(m,rec(c.id,i)).map(x=>x?'★':'☆').join('')}</span><div class="mu">${m.d}</div><button class="p" onclick="startP('${c.id}',${i})">Praticar</button></div>`).join('')}</div>`}).join('')+`<div class="card"><b>Histórico</b>${s.hist.slice(0,10).map(h=>`<div class="mu">${new Date(h.t).toLocaleString('pt-BR')} — ${h.m}</div>`).join('')||'<div class="mu">—</div>'}</div>`};
(()=>{const menu=V.menu;V.menu=()=>{menu();const b=document.querySelector('.rack button:last-child');if(!b)return;
const next=CAMP.list.find(c=>medal(c)!='Ouro');b.innerHTML=next?`<small>Próximo selo</small><b>${next.n}</b><small>${nStars(next)}/15 estrelas</small>`:'<small>Selos</small><b>Tudo em ouro</b>'}})();
