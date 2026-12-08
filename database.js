const DB={db:null,init(){return new Promise(r=>{const q=indexedDB.open('guitarforge',1);q.onupgradeneeded=()=>q.result.createObjectStore('kv');q.onsuccess=()=>{DB.db=q.result;r()};q.onerror=()=>r()})},
get(k,d){return new Promise(r=>{try{const q=DB.db.transaction('kv').objectStore('kv').get(k);q.onsuccess=()=>r(q.result??d);q.onerror=()=>r(d)}catch(e){r(d)}})},
set(k,v){return new Promise(r=>{try{const t=DB.db.transaction('kv','readwrite');t.objectStore('kv').put(v,k);t.oncomplete=()=>r();t.onerror=()=>r()}catch(e){r()}})}};
