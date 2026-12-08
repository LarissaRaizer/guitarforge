const TUN={'E Standard':[40,45,50,55,59,64],'Eb Standard':[39,44,49,54,58,63],'D Standard':[38,43,48,53,57,62],'Drop D':[38,45,50,55,59,64],'Drop C':[36,43,48,53,57,62],'C Standard':[36,41,46,51,55,60]};
function parseTuning(s){const o=[];for(const t of s.trim().split(/[\s,]+/)){const m=t.match(/^([A-Ga-g][#b]?)(\d)$/);if(!m)return null;let n=NOTES.indexOf(m[1][0].toUpperCase()+(m[1][1]==='#'?'#':''));if(m[1][1]==='b')n=(n+11)%12;o.push(12*(+m[2]+1)+n)}return o.length>=4?o:null}
function renderFret(el,tuning,root,ivs,mode,frets=22){const set=new Set(ivs.map(i=>(root+i)%12));let h='<table>';
for(let s=tuning.length-1;s>=0;s--){h+='<tr>';for(let f=0;f<=frets;f++){const m=tuning[s]+f,pc=m%12,on=set.has(pc);h+=`<td class="${f?'':'n0'}" data-m="${m}">${on?`<span class="dot ${pc===root?'r':''}">${mode==='iv'?IVS[(pc-root+12)%12]:NOTES[pc]}</span>`:''}</td>`}h+='</tr>'}
h+='<tr>'+[...Array(frets+1)].map((_,f)=>`<td>${[3,5,7,9,12,15,17,19,21].includes(f)?f:''}</td>`).join('')+'</tr></table>';el.innerHTML=h;
el.querySelectorAll('td[data-m]').forEach(td=>td.onclick=()=>Audio_.pluck(+td.dataset.m,0,1.2))}
