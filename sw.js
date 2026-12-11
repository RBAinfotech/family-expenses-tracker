const C="expense-v2";const FILES=["./","./index.html","./manifest.json","./icon-192.png","./icon-512.png"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(FILES)));self.skipWaiting()});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))));self.clients.claim()});
self.addEventListener("fetch",e=>{if(e.request.method!=="GET")return;const u=new URL(e.request.url);
 const req=u.origin===location.origin&&u.pathname.endsWith("/index.html")&&u.search?new Request(u.origin+u.pathname):e.request;
 e.respondWith(fetch(e.request).then(r=>{const cp=r.clone();if(r.ok&&(u.origin===location.origin||/cdnjs|fonts/.test(e.request.url)))caches.open(C).then(c=>c.put(req,cp));return r}).catch(()=>caches.match(req,{ignoreSearch:true})))});
