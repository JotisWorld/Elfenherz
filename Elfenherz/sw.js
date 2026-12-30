// Elfenherz: neueste Fassung aus dem Netz, ohne Netz die gespeicherte
const LAGER='elfenherz-1',DATEIEN=['./','index.html','manifest.webmanifest','symbol-192.png','symbol-512.png','symbol-180.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(LAGER).then(c=>c.addAll(DATEIEN)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('elfenherz-')&&n!==LAGER).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;e.respondWith(fetch(e.request.mode==='navigate'?e.request.url:e.request,{cache:'no-cache'}).then(r=>{if(r.ok){let k=r.clone();caches.open(LAGER).then(c=>c.put(e.request,k))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true})))});
