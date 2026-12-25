/* bewaart de app zodat hij ook zonder internet opent; verhoog V bij een nieuwe versie van kaart.json */
const V='pad-3',F=['./','index.html','kaart.js','kaart.json','manifest.webmanifest','icon-192.png','letter.woff2'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('pad-')&&x!=V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!='GET')return;const font=u.pathname.endsWith('.woff2');if(u.origin!=location.origin)return;
 const put=r=>{if(r.ok||r.type=='opaque'){const c=r.clone();caches.open(V).then(x=>x.put(e.request,c))}return r};
 e.respondWith(font||u.pathname.endsWith('.json')?caches.match(e.request).then(r=>r||fetch(e.request).then(put)):fetch(e.request).then(put).catch(()=>caches.match(e.request).then(r=>r||caches.match('index.html'))))});
