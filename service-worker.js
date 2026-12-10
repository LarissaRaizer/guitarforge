const C='gf-v13',F=['./','index.html','style.css','app.js','mic.js','setlist.js','ui.js','capa.webp','database.js','audio.js','fretboard.js','adaptive-learning.js','gamification.js','study-engine.js','upload-manager.js','manifest.json','icon.svg','metal.woff2','type.woff2'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'}))).then(()=>self.skipWaiting()))));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request))));
