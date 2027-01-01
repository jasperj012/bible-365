const C="tongdok-v5",F=["./","config.js","manifest.webmanifest","icon-180.png","icon-192.png","icon-512.png"];
self.addEventListener("install",e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:"reload"})))))});
self.addEventListener("activate",e=>e.waitUntil((async()=>{const k=(await caches.keys()).filter(x=>x.startsWith("tongdok-")&&x!==C);await Promise.all(k.map(x=>caches.delete(x)));await self.clients.claim();
 /* 자동 업데이트가 없던 v1~v4 사용자의 열린 화면을 한 번 새로 고침 */
 if(k.some(x=>/-v[1-4]$/.test(x)))for(const c of await self.clients.matchAll({type:"window"}))c.navigate(c.url).catch(()=>{})})()));
self.addEventListener("fetch",e=>{const r=e.request,u=new URL(r.url);if(r.method!=="GET"||u.origin!==location.origin||u.pathname.endsWith("/version.txt"))return;const nav=r.mode==="navigate";
 e.respondWith((nav?fetch(r.url,{cache:"no-cache",credentials:"same-origin"}):fetch(r,{cache:"no-cache"})).then(s=>{if(s.ok){const c=s.clone();e.waitUntil(caches.open(C).then(x=>x.put(nav?"./":r,c)))}return s}).catch(()=>caches.match(nav?"./":r)))});
