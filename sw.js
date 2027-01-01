const C="tongdok-v4",F=["./","config.js","manifest.webmanifest","icon-180.png","icon-192.png","icon-512.png"];
self.addEventListener("install",e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(F)))});
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith("tongdok-")&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",e=>{const r=e.request;if(r.method!=="GET"||new URL(r.url).origin!==location.origin)return;
 e.respondWith(fetch(r).then(s=>{if(s.ok){const c=s.clone();e.waitUntil(caches.open(C).then(x=>x.put(r.mode==="navigate"?"./":r,c)))}return s}).catch(()=>caches.match(r.mode==="navigate"?"./":r)))});
