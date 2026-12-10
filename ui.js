/* ===== v12: capa de abertura, ícone do microfone e ajuste para PC ===== */
const RODAPE='<footer class="rodape">Beyond the Riff © 2026. Todos os direitos reservados | Desenvolvido por Larissa Raizer | Arte: @speedcult666</footer>';
(()=>{const c=document.createElement('div');c.id='capa';c.setAttribute('role','dialog');c.setAttribute('aria-label','Abertura');
c.innerHTML=`<img src="capa.webp" alt="Ilustração em estilo tatuagem de um headbanger de cabelo e barba longos, de óculos"><div class="capa-txt"><h1>Beyond<br>the Riff</h1><button class="p" id="iniciar">Iniciar</button></div>${RODAPE}`;
document.body.appendChild(c);const b=c.querySelector('#iniciar');b.focus();
b.onclick=()=>{try{Audio_.c().resume()}catch(e){}c.classList.add('sai');setTimeout(()=>c.remove(),400)}})();

const ICO_MIC='<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3M8 21h8"/><path class="corte" d="M4 3l16 18"/></svg>';
$('#hf').insertAdjacentHTML('beforebegin',`<button id="micbtn">${ICO_MIC}</button>`);
function paintMic(){const b=$('#micbtn'),on=!!(S&&S.mic),l=on?'Microfone ativado: toque para desativar':'Microfone desativado: toque para ativar';b.className=on?'on':'';b.title=l;b.setAttribute('aria-label',l);b.setAttribute('aria-pressed',on)}
$('#micbtn').onclick=()=>SL.setMic(!S.mic);

/* o menu cresce para ocupar a tela do computador, sem precisar rolar */
function fitMenu(){const s=document.querySelector('.stage');if(!s)return;s.style.zoom=1;if(!matchMedia('(min-width:900px) and (orientation:landscape)').matches)return;
s.style.zoom=Math.max(.7,Math.min(1.8,(innerWidth-40)/s.offsetWidth,(innerHeight-24)/s.offsetHeight))}
addEventListener('resize',fitMenu);
(()=>{const n=nav;nav=function(){n();paintMic()};
const m=V.menu;V.menu=()=>{m();document.querySelector('.stage').insertAdjacentHTML('beforeend',RODAPE);fitMenu();document.fonts.ready.then(fitMenu)};
const wide=f=>function(){f.apply(this,arguments);M.firstElementChild.classList.add('wide')};
SL.home=wide(SL.home);SL.band=wide(SL.band);V.camp=wide(V.camp)})();
