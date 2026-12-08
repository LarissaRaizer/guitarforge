const TECH=[
{id:'alt',n:'Alternate Picking',b:[80,130,180],g:'Palheta alternada limpa em cordas adjacentes',c:'4 repetições sem erro com metrônomo'},
{id:'eco',n:'Economy Picking',b:[70,110,160],g:'Combinar alternada e sweep em mudanças de corda',c:'Sem ruído de cordas, 3 execuções limpas'},
{id:'swp',n:'Sweep Picking',b:[60,100,150],g:'Arpejos de 3 a 5 cordas com abafamento',c:'Notas separadas, sem acorde borrado'},
{id:'leg',n:'Legato',b:[80,120,170],g:'Hammer/pull encadeados com volume uniforme',c:'Volume uniforme em 8 notas seguidas'},
{id:'ham',n:'Hammer-On',b:[70,110,150],g:'Ataque de martelo forte sem palhetada',c:'Som nítido em todas as cordas'},
{id:'pul',n:'Pull-Off',b:[70,110,150],g:'Puxada com volume igual à nota anterior',c:'Sem notas mudas'},
{id:'tap',n:'Tapping',b:[60,100,140],g:'Tapping 8 dedos com abafamento',c:'Padrões de 3 notas limpos'},
{id:'pm',n:'Palm Mute',b:[90,140,200],g:'Cavalgadas e galopes de metal',c:'Abafamento consistente por 1 min'},
{id:'hyb',n:'Hybrid Picking',b:[70,100,140],g:'Palheta + dedos em padrões de cordas saltadas',c:'Sem tensão na mão direita'},
{id:'tre',n:'Tremolo Picking',b:[100,160,220],g:'Palhetada rápida em nota única',c:'Constância por 30 s'},
{id:'sks',n:'String Skipping',b:[60,100,150],g:'Saltos entre cordas não adjacentes',c:'Precisão sem olhar'}];
const TRAIL=[{n:'Pentatônica Menor',s:'Pentatônica Menor'},{n:'Pentatônica Maior',s:'Pentatônica Maior'},{n:'Escala Blues',s:'Blues'},{n:'Escala Maior',s:'Maior (Jônio)'},{n:'Menor Natural',s:'Menor Natural (Eólio)'},{n:'Modo Dórico',s:'Dórico'},{n:'Modo Mixolídio',s:'Mixolídio'},{n:'Frígio / Frígio Dominante',s:'Frígio Dominante'},{n:'Lídio',s:'Lídio'},{n:'Menor Harmônica (Neoclássico)',s:'Menor Harmônica'},{n:'Menor Melódica',s:'Menor Melódica'},{n:'Diminuta e Lócrio',s:'Diminuta (T-S)'}];
const ST={mission:()=>[{m:5,t:'Aquecimento Cromático',x:15},{m:10,t:'Pentatônica Menor (caixas 1–5)',x:30},{m:10,t:'Alternate Picking com metrônomo',x:30},{m:5,t:'Quiz de Harmonia',x:20}],
tm:null,left:0,tot:0,pomo:false,start(min,pomo,done){ST.stop();ST.pomo=pomo;ST.tot=ST.left=(pomo?25:min)*60;ST.cb=done;ST.tm=setInterval(()=>{ST.left--;ST.draw();if(ST.left<=0){ST.stop();ST.cb&&ST.cb(ST.tot/60)}},1000);ST.draw()},
stop(){clearInterval(ST.tm);ST.tm=null;ST.draw()},draw(){const e=document.getElementById('timer');if(!e)return;e.textContent=ST.tm?`⏱ ${String(Math.floor(ST.left/60)).padStart(2,'0')}:${String(ST.left%60).padStart(2,'0')}`:''}};
