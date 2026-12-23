// أحدث نسخة من النت الأول، ولو مفيش نت يفتح آخر نسخة محفوظة
const C="daftar-5";
self.addEventListener("install",e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(["./","manifest.json","icon.png","cloud.js"])))});
self.addEventListener("activate",e=>e.waitUntil(self.clients.claim()));
self.addEventListener("fetch",e=>{const u=new URL(e.request.url);if(e.request.method!=="GET"||u.origin!==location.origin||u.pathname.endsWith(".mp4"))return;
 e.respondWith(fetch(e.request).then(r=>{if(r.ok){const k=r.clone();e.waitUntil(caches.open(C).then(c=>c.put(e.request,k)))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||(e.request.mode==="navigate"?caches.match("./"):Response.error()))))});
