const TUN={'E Standard':[40,45,50,55,59,64],'Eb Standard':[39,44,49,54,58,63],'D Standard':[38,43,48,53,57,62],'Drop D':[38,45,50,55,59,64],'Drop C':[36,43,48,53,57,62],'C Standard':[36,41,46,51,55,60]};
function parseTuning(s){const o=[];for(const t of s.trim().split(/[\s,]+/)){const m=t.match(/^([A-Ga-g][#b]?)(\d)$/);if(!m)return null;let n=NOTES.indexOf(m[1][0].toUpperCase()+(m[1][1]==='#'?'#':''));if(m[1][1]==='b')n=(n+11)%12;o.push(12*(+m[2]+1)+n)}return o.length>=4?o:null}
function renderFret(el,tuning,root,ivs,mode,frets=22,lo=0,hi=frets){const set=new Set(ivs.map(i=>(root+i)%12));let h='<table>';
for(let s=tuning.length-1;s>=0;s--){h+='<tr>';for(let f=lo;f<=hi;f++){const m=tuning[s]+f,pc=m%12,on=set.has(pc);h+=`<td class="${f?'':'n0'}" data-m="${m}">${on?`<span class="dot ${pc===root?'r':''}">${mode==='iv'?IVS[(pc-root+12)%12]:NOTES[pc]}</span>`:''}</td>`}h+='</tr>'}
h+='<tr>'+[...Array(hi-lo+1)].map((_,i)=>{const f=lo+i;return`<td>${lo>0||hi<frets||[3,5,7,9,12,15,17,19,21].includes(f)?f:''}</td>`}).join('')+'</tr></table>';el.innerHTML=h;
el.querySelectorAll('td[data-m]').forEach(td=>td.onclick=()=>Audio_.pluck(+td.dataset.m,0,1.2))}

/* ===== Sprint 2: Desafios do Braço ===== */
const RANK=[['Platina','💎',750],['Ouro','🥇',500],['Prata','🥈',300],['Bronze','🥉',150]];
const rankOf=s=>RANK.find(r=>s>=r[2])||['Sem rank','▫️',0];
const FC={m:null,T:null,lock:0,combo:0,h:0,e:0,x:0,sc:0,t:60,tm:null,
rn:n=>Math.floor(Math.random()*n),
st(){return S.fc||(S.fc={best:[],st:{},bc:0})},
tun(){return S.fb.t=='Personalizada'&&S.custom?S.custom:TUN[S.fb.t]||TUN['E Standard']},
stop(){clearInterval(FC.tm);clearTimeout(FC.to);FC.tm=null},
bon(){const c=FC.combo;return c>=10?20:c>=5?10:c>=3?5:0},
open(){FC.stop();const f=FC.st(),b=f.best[0],r=b?rankOf(b.s):null;
M.innerHTML=`<div class="card"><b>🎯 Desafios do Braço</b><div class="mu">Afinação: ${S.fb.t}</div></div><div class="card"><div class="opts">${[['hunt','🎯 Caça à Nota'],['ivl','↔️ Intervalos'],['scl','🎼 Escalas'],['arp','🎹 Arpejos'],['spd','⏱ Modo Velocidade (60s)']].map(x=>`<button class="p" onclick="FC.go('${x[0]}')">${x[1]}</button>`).join('')}</div></div><div class="card"><b>🏆 Ranking pessoal</b> ${r?r[1]+' '+r[0]:''}<div class="mu">Melhor combo: ${f.bc}x</div>${f.best.map((x,i)=>`<div class="mu">${i+1}. ${rankOf(x.s)[1]} ${x.s} pts · ✅${x.h} ❌${x.e} · ${x.d}</div>`).join('')||'<div class="mu">Jogue o Modo Velocidade!</div>'}<div class="mu">${Object.entries(f.st).map(([k,v])=>`${k}: ✅${v.h} ❌${v.e}`).join(' · ')}</div><div class="mu">Bronze 150 · Prata 300 · Ouro 500 · Platina 750</div></div>`},
go(m){FC.stop();Object.assign(FC,{m,combo:0,h:0,e:0,x:0,sc:0,t:60,lock:0});
M.innerHTML=`<div class="card"><button onclick="FC.open()">← Desafios</button> <span id="fh"></span></div><div class="card"><h3 id="fq"></h3><div id="fcmb" class="combo"></div><div class="fb fcb" id="fg"></div><div id="fa" style="margin-top:10px"></div></div>`;
$('#fg').onclick=e=>{const t=e.target.closest('td[data-m]');if(t)FC.click(t)};if(m=='spd')FC.tm=setInterval(FC.tick,1000);FC.nx()},
grid(w0=-1){const T=FC.tun();let h='<table>';for(let s=T.length-1;s>=0;s--){h+='<tr>';for(let f=0;f<=12;f++)h+=`<td class="${f?'':'n0'}${w0>=0&&(f<w0||f>w0+4)?' dis':''}" data-m="${T[s]+f}"></td>`;h+='</tr>'}return h+'<tr>'+[...Array(13)].map((_,f)=>`<td>${[3,5,7,9,12].includes(f)?f:''}</td>`).join('')+'</tr></table>'},
hd(){const e=$('#fh');if(!e)return;const sp=FC.m=='spd';e.innerHTML=`✅ ${FC.h} · ❌ ${FC.e} · 🔥 ${FC.combo}x · XP ${sp?Math.floor(FC.sc/2):FC.x}`+(sp?` · ${FC.sc} pts · ⏱ ${FC.t}s`:'')},
cb(){const e=$('#fcmb');if(!e)return;if(FC.combo>=3){e.textContent=`🔥 ${FC.combo}x COMBO`;e.className='combo on'+(FC.combo>=10?' c10':FC.combo>=5?' c5':'');e.style.animation='none';e.offsetHeight;e.style.animation='';if([3,5,10].includes(FC.combo))G.toast(`🔥 ${FC.combo}x COMBO!`)}else{e.textContent='';e.className='combo'}},
nx(){if(!$('#fg')||(FC.m=='spd'&&FC.t<=0))return;FC.lock=0;FC.hd();const q=$('#fq'),a=$('#fa');a.innerHTML='';const k=FC.m=='spd'?(FC.rn(2)?'hunt':'ivl'):FC.m;
if(k=='hunt'){const p=FC.rn(12);FC.T={pc:p};$('#fg').innerHTML=FC.grid();q.textContent='Encontre '+NOTES[p]}
else if(k=='ivl'){const r=FC.rn(12),i=1+FC.rn(11);FC.T={pc:(r+i)%12};$('#fg').innerHTML=FC.grid();q.textContent=`Encontre ${i==6?'o':'a'} ${IVL[i]} acima de ${NOTES[r]}`}
else if(k=='scl'){const ks=Object.keys(SCALES).slice(0,5),n=ks[FC.rn(5)],r=FC.rn(12),w=FC.rn(8);FC.T={set:new Set(SCALES[n].map(x=>(r+x)%12)),w};$('#fg').innerHTML=FC.grid(w);q.textContent=`Monte a ${n} de ${NOTES[r]} nas casas ${w}–${w+4}`;a.innerHTML='<button class="p" onclick="FC.ver()">Verificar</button>'}
else{const rs=['C','D','E','F','G','A','B'],ty=[['Maior',''],['Menor','m'],['7 (Dominante)','7'],['7M','maj7']],ch=[0,1,2,3].map(()=>{const r=rs[FC.rn(7)],t=ty[FC.rn(4)];return{n:r+t[1],pcs:CHORDS[t[0]].map(x=>(NOTES.indexOf(r)+x)%12)}});FC.T={ch,i:0,ok:0};$('#fg').innerHTML=FC.grid();FC.aq()}},
aq(){const T=FC.T;$('#fq').textContent='Monte: '+T.ch.map(c=>c.n).join(', ');$('#fa').innerHTML=`<div>Acorde ${T.i+1}/4: <b>${T.ch[T.i].n}</b> — marque as notas do acorde</div><button class="p" onclick="FC.ver()">Verificar</button>`},
na(){FC.T.i++;FC.lock=0;$('#fg').innerHTML=FC.grid();FC.aq()},
click(t){if(FC.lock||t.classList.contains('dis'))return;const m=+t.dataset.m,pc=m%12;Audio_.pluck(m,0,.8);
if(FC.m=='scl'||FC.m=='arp'){const on=t.classList.toggle('fc-sel');t.textContent=on?NOTES[pc]:'';return}
t.textContent=NOTES[pc];FC.lock=1;const d=FC.m=='spd';
if(pc==FC.T.pc){t.classList.add('fc-ok');FC.hit(d?350:700,5)}else{t.classList.add('fc-no');document.querySelectorAll('#fg td[data-m]').forEach(c=>{if(+c.dataset.m%12==FC.T.pc){c.classList.add('fc-tg');c.textContent=NOTES[FC.T.pc]}});FC.miss(d?900:1600)}},
hit(d,x){const f=FC.st(),s=f.st[FC.m]||(f.st[FC.m]={h:0,e:0});s.h++;FC.combo++;FC.h++;f.bc=Math.max(f.bc,FC.combo);FC.sc+=10+FC.bon();if(FC.m!='spd'){FC.x+=x;reward(x)}FC.cb();FC.hd();save();if(d)FC.to=setTimeout(FC.nx,d)},
miss(d){const f=FC.st(),s=f.st[FC.m]||(f.st[FC.m]={h:0,e:0});s.e++;FC.combo=0;FC.e++;FC.sc=Math.max(0,FC.sc-3);FC.cb();FC.hd();save();if(d)FC.to=setTimeout(FC.nx,d)},
ver(){if(FC.lock)return;FC.lock=1;const T=FC.T,all=[...document.querySelectorAll('#fg td[data-m]:not(.dis)')];let h=0,e=0,ms=0,tot=0,ok;
if(FC.m=='scl'){all.forEach(t=>{const pc=+t.dataset.m%12,on=T.set.has(pc),sl=t.classList.contains('fc-sel');if(on)tot++;t.classList.remove('fc-sel');if(sl&&on){h++;t.classList.add('fc-ok')}else if(sl){e++;t.classList.add('fc-no')}else if(on){ms++;t.classList.add('fc-tg')}if(sl||on)t.textContent=NOTES[pc]});ok=!e&&!ms;
$('#fa').innerHTML=`<p>✅ Acertos: ${h}/${tot} · ❌ Erros: ${e} · 🔵 Faltaram: ${ms}</p>${ok?'<p>Perfeito! +30 XP</p>':''}<button class="p" onclick="FC.nx()">Próximo</button>`;ok?FC.hit(0,30):FC.miss(0)}
else{const c=T.ch[T.i],set=new Set(c.pcs),got=new Set();all.forEach(t=>{const pc=+t.dataset.m%12;if(t.classList.contains('fc-sel')){t.classList.remove('fc-sel');if(set.has(pc)){got.add(pc);t.classList.add('fc-ok')}else{e++;t.classList.add('fc-no')}t.textContent=NOTES[pc]}});
const mp=c.pcs.filter(p=>!got.has(p));mp.forEach(p=>all.forEach(t=>{if(+t.dataset.m%12==p&&!t.classList.contains('fc-ok')){t.classList.add('fc-tg');t.textContent=NOTES[p]}}));ok=!e&&!mp.length;if(ok)T.ok++;
$('#fa').innerHTML=`<p>${ok?'✅ Correto! +10 XP':`❌ Erros: ${e} · Faltaram: ${mp.map(p=>NOTES[p]).join(' ')}`}</p>`+(T.i>=3?`<p>Resultado: ${T.ok}/4 acordes</p><button class="p" onclick="FC.nx()">Novo desafio</button>`:'<button class="p" onclick="FC.na()">Próximo acorde</button>');ok?FC.hit(0,10):FC.miss(0)}},
tick(){if(!$('#fg')){FC.stop();return}FC.t--;FC.hd();if(FC.t<=0)FC.end()},
end(){FC.stop();FC.lock=1;const sc=FC.sc,r=rankOf(sc),xp=Math.floor(sc/2),f=FC.st(),pb=!f.best.length||sc>f.best[0].s;f.best.push({s:sc,h:FC.h,e:FC.e,d:new Date().toLocaleDateString('pt-BR')});f.best.sort((a,b)=>b.s-a.s);f.best.length=Math.min(5,f.best.length);if(xp>0)reward(xp);else save();
$('#fq').textContent='⏱ Tempo esgotado!';$('#fg').innerHTML='';$('#fa').innerHTML=`<h2>${r[1]} ${r[0]}</h2><p>${sc} pts · ✅ ${FC.h} · ❌ ${FC.e} · +${xp} XP${pb?' · 🎉 Novo recorde pessoal!':''}</p><button class="p" onclick="FC.go('spd')">Jogar de novo</button> <button onclick="FC.open()">Ranking</button>`}};
