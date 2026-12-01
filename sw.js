// Offline gyorsítótár. Új verziónál a VERSION-t emeld meg.
const VERSION="koszi-v15";
const FILES=["./","index.html","app.css","app.js","art.js","foods.js","recipes.js","vendor/qrcode.js","manifest.webmanifest","icons/icon-180.png","icons/icon-192.png","icons/icon-512.png"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(VERSION).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==VERSION).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{
  if(e.request.method!=="GET")return;
  // Hálózat először (így a frissítések megérkeznek), offline a gyorsítótárból.
  e.respondWith(fetch(e.request).then(r=>{const c=r.clone();if(r.ok||r.type==="opaque")caches.open(VERSION).then(ca=>ca.put(e.request,c));return r}).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||caches.match("index.html"))));
});
