const key='tuwun27-v2.0.1',pages=['./','./index.html','./manifest.webmanifest','./icon.png']
self.oninstall=e=>e.waitUntil(caches.open(key).then(c=>c.addAll(pages)).then(()=>self.skipWaiting()))
self.onactivate=e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('tuwun27-')&&k!==key).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))
self.onfetch=e=>{let r=e.request;if(r.method==='GET'&&pages.some(p=>new URL(p,self.registration.scope).href===r.url))e.respondWith(fetch(r).catch(()=>caches.open(key).then(c=>c.match(r))))}
