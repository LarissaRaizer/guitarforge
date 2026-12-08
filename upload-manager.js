const LIB={docs:[],async load(){LIB.docs=await DB.get('lib',[])},
async add(file){if(!/\.(txt|md|markdown)$/i.test(file.name))return false;const t=await file.text();LIB.docs=LIB.docs.filter(d=>d.name!==file.name);LIB.docs.push({name:file.name,text:t});await DB.set('lib',LIB.docs);return true},
search(q){const w=q.toLowerCase().split(/\s+/).filter(Boolean),r=[];LIB.docs.forEach(d=>d.text.split(/\n{2,}/).forEach(p=>{const l=p.toLowerCase(),sc=w.filter(x=>l.includes(x)).length;if(sc)r.push({name:d.name,p:p.slice(0,300),sc})}));return r.sort((a,b)=>b.sc-a.sc).slice(0,15)},
async del(n){LIB.docs=LIB.docs.filter(d=>d.name!==n);await DB.set('lib',LIB.docs)}};
