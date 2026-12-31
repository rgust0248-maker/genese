// gerado por montar_pwa.py: a versão muda sozinha quando o conteúdo muda
const CACHE='genese-281bcd78a0cd';
const LOCAIS=["./", "index.html", "manifest.json", "icone-192.png", "icone-512.png", "icone-mascara-512.png"];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll([...LOCAIS.map(u=>new Request(u,{cache:'reload'})),'https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.min.js']))));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('genese-')&&n!==CACHE).map(n=>caches.delete(n)))).then(()=>clients.claim())));
self.addEventListener('message',e=>{if(e.data==='atualizar')skipWaiting()});
self.addEventListener('fetch',e=>{if(e.request.method==='GET')e.respondWith(caches.open(CACHE).then(c=>c.match(e.request,{ignoreSearch:true})).then(r=>r||fetch(e.request)))});
