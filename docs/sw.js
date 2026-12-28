const C='itinerary-saya-c704409b';
const F=['./','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png','jspdf.umd.min.js'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('itinerary-saya-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
// Selalu dari perangkat dulu, jadi langsung terbuka walau sinyal hilang.
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
e.respondWith(caches.open(C).then(c=>c.match(r.mode==='navigate'?'./':r,{ignoreSearch:true})).then(h=>h||fetch(r)))});
