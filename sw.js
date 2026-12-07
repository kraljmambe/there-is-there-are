const KES="thereis-v4";
self.addEventListener("install",e=>{self.skipWaiting();e.waitUntil(caches.open(KES).then(c=>c.addAll(["./","index.html","sobe.js","predmeti.js","manifest.json","ikona.svg"])));});
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!=KES).map(x=>caches.delete(x))))));
self.addEventListener("fetch",e=>{if(e.request.method!="GET")return;
 e.respondWith(fetch(e.request).then(r=>{const k=r.clone();caches.open(KES).then(c=>c.put(e.request,k));return r;}).catch(()=>caches.match(e.request)));});
