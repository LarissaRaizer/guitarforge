const localDay=(t=Date.now())=>{const d=new Date(t);return`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`};
const G={lvl:x=>Math.floor(Math.sqrt(x/100))+1,base:l=>100*(l-1)**2,
ACH:[{id:'a1',t:'🥇 Primeira Missão',c:s=>s.done>=1},{id:'a2',t:'🎸 100 Exercícios',c:s=>s.done>=100},{id:'a3',t:'🔥 7 Dias Consecutivos',c:s=>s.streak>=7},{id:'a4',t:'⏱ 10 Horas de Prática',c:s=>s.minutes>=600},{id:'a5',t:'⭐ Nível 5',c:s=>G.lvl(s.xp)>=5},{id:'a6',t:'👂 Ouvido Afiado (50 acertos)',c:s=>(s.stats.Ouvido||{ok:0}).ok>=50},{id:'a7',t:'🎼 Mestre da Pentatônica',c:s=>!!(s.trail.t0&&s.trail.t1)},{id:'a8',t:'⚡ Rei do Alternate Picking',c:s=>(s.tech.alt||0)>=160}],
toast(m){const t=document.getElementById('toast');t.textContent=m;t.className='show';setTimeout(()=>t.className='',2600)},
add(S,xp){const l0=G.lvl(S.xp);S.xp+=xp;const d=localDay();if(S.last!==d){const y=localDay(Date.now()-864e5);S.streak=S.last===y?S.streak+1:1;S.last=d}
let m=`+${xp} XP`;if(G.lvl(S.xp)>l0)m=`🎉 NÍVEL ${G.lvl(S.xp)}!`;G.ACH.forEach(a=>{if(!S.ach.includes(a.id)&&a.c(S)){S.ach.push(a.id);m=`🏆 Conquista: ${a.t}`}});G.toast(m)}};

/* ===== Sprint 1: Campanhas ===== */
const CAMP={
list:[
{id:'thr',n:'Thrash Metal',k:'Thrash',i:'⚔️',req:0,b:'Metallica, Megadeth, Anthrax, Exodus, Sodom',d:'Velocidade, precisão e riffs agressivos: palm mute galopado, palhetada alternada rápida e escalas sombrias.',ms:[
{t:'Galope em Palm Mute',d:'Mi grave, galope em 140 BPM por 1 minuto sem perder o abafamento.',x:25,go:'tech'},
{t:'Riffs com Trítono',d:'Monte riffs com Frígio e trítono (b5) usando power chords.',x:30,go:'fret'},
{t:'Alternate Picking 170',d:'Cromático e padrões 1-2-3-4 a 170 BPM, 4 repetições limpas.',x:35,go:'tech'},
{t:'Solo Frígio Dominante',d:'Visualize e toque a escala sobre um riff em Mi.',x:40,go:'fret'},
{t:'Ouvido de Tensão',d:'Acerte 5 intervalos de 2ª menor e trítono.',x:50,go:'ear'}]},
{id:'hrd',n:'Hard Rock',k:'Hard Rock',i:'🎤',req:100,b:'Ratt, Dokken, Whitesnake, Warrant',d:'Melodia, groove e feeling: pentatônicas, bends, vibrato e riffs com cadências clássicas.',ms:[
{t:'Pentatônicas com Bends',d:'Toque Menor e Maior com bends de tom e vibrato controlado.',x:30,go:'fret'},
{t:'Cadências I–IV–V',d:'Responda 5 questões de harmonia sobre cadências.',x:30,go:'quiz'},
{t:'Licks de Hammer e Pull',d:'Licks rápidos de hammer-on/pull-off em 110 BPM.',x:35,go:'tech'},
{t:'Mixolídio no Rock',d:'Explore o Mixolídio sobre um acorde dominante.',x:40,go:'fret'},
{t:'Acordes com 7ª e sus',d:'Identifique acordes de 7ª e sus de ouvido.',x:45,go:'ear'}]},
{id:'pwr',n:'Power/Heavy Metal',k:'Power/Heavy',i:'🛡️',req:250,b:'Accept, W.A.S.P., Savatage',d:'Riffs marcantes, melodias épicas e harmonias em terças com Menor Natural e Dórico.',ms:[
{t:'Menor Natural e Dórico',d:'Compare as duas escalas e ouça a diferença da 6ª.',x:35,go:'fret'},
{t:'Legato Heavy',d:'Sequências de legato com volume uniforme em 120 BPM.',x:40,go:'tech'},
{t:'Harmonias em Terças',d:'Monte linhas dobradas em terças na escala menor.',x:40,go:'fret'},
{t:'Cavalgada Heavy',d:'Palm mute em colcheias a 140 BPM com acentos.',x:45,go:'tech'},
{t:'Arpejos Menores',d:'Economy picking em arpejos menores a 110 BPM.',x:50,go:'tech'}]},
{id:'spd',n:'Speed Metal',k:'Speed',i:'⚡',req:500,b:'Skull Fist, Enforcer, Haunt, Ambush, Evil Invaders',d:'Agilidade e melodia: palhetada veloz, tremolo, saltos de corda e arpejos.',ms:[
{t:'Alternate Picking 180',d:'Padrões em 180 BPM com 4 repetições limpas.',x:45,go:'tech'},
{t:'Tremolo Picking',d:'Nota única a 160 BPM por 30 segundos.',x:45,go:'tech'},
{t:'String Skipping',d:'Frases com saltos em escala menor a 100 BPM.',x:50,go:'tech'},
{t:'Sweep de 3 Cordas',d:'Arpejos de tríade com sweep a 100 BPM.',x:55,go:'tech'},
{t:'Ouvido Modal',d:'Reconheça 5 escalas e modos de ouvido.',x:55,go:'ear'}]},
{id:'dom',n:'Doom Metal',k:'Doom',i:'🕯️',req:750,b:'Witchfinder General, Cathedral, Crowbar, Uncle Acid & The Deadbeats, The Sword',d:'Peso e atmosfera: andamentos lentos, bends largos, afinações graves e dissonância.',ms:[
{t:'Riffs Lentos e Pesados',d:'Riffs a 60 BPM com vibrato largo e sustain.',x:50,go:'tech'},
{t:'Pentatônica + Blue Note',d:'Explore a blue note (b5) na Pentatônica Menor.',x:50,go:'fret'},
{t:'Afinações Graves',d:'Visualize Drop C e C Standard no braço.',x:55,go:'fret'},
{t:'Ouvido Dissonante',d:'Acerte 5 trítonos e acordes diminutos.',x:60,go:'ear'},
{t:'Dinâmica e Abafamento',d:'Palm mute lento (60 BPM) alternando intensidade.',x:65,go:'tech'}]}],
achs(c){return[{id:c.id+'1',t:c.k+' — Iniciado',n:1},{id:c.id+'2',t:c.k+' — Veterano',n:3},{id:c.id+'3',t:c.k+' — Lenda',n:c.ms.length}]},
st(S){return S.camp||(S.camp={done:{},open:[],ach:[],hist:[]})},
log(S,m){const h=CAMP.st(S).hist;h.unshift({t:Date.now(),m});h.length=Math.min(h.length,30)},
cnt(S,c){return(CAMP.st(S).done[c.id]||[]).filter(Boolean).length},
xp(S,c){const d=CAMP.st(S).done[c.id]||[];return c.ms.reduce((a,m,i)=>a+(d[i]?m.x:0),0)},
fx(c){const o=document.createElement('div');o.className='unlock';o.innerHTML=`<div><div class="ic">🔓</div><h2>CAMPANHA DESBLOQUEADA</h2><p>${c.i} ${c.n}</p></div>`;o.onclick=()=>o.remove();document.body.appendChild(o);G.toast('🔓 Nova campanha: '+c.n);setTimeout(()=>o.remove(),3400)},
check(S){const s=CAMP.st(S);let ch=0;CAMP.list.forEach(c=>{if(!s.open.includes(c.id)&&S.xp>=c.req){s.open.push(c.id);ch=1;CAMP.log(S,'🔓 Campanha desbloqueada: '+c.n);if(c.req>0)CAMP.fx(c)}
if(s.open.includes(c.id))CAMP.achs(c).forEach(a=>{if(!s.ach.includes(a.id)&&CAMP.cnt(S,c)>=a.n){s.ach.push(a.id);ch=1;CAMP.log(S,'🏆 Conquista: '+a.t);G.toast('🏆 '+a.t)}})});if(ch)DB.set('state',S)}};
(()=>{const o=G.add;G.add=function(S,xp){o.call(G,S,xp);CAMP.check(S)}})();
