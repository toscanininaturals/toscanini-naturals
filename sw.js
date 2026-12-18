/* Toscanini Naturals service worker v27: network-first, auto update */
const CACHE='tn-v27';
self.addEventListener('install',e=>{self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);if(u.origin!==location.origin)return;const fresh=/\.(html|css|js)$/.test(u.pathname)||r.mode==='navigate';if(fresh){e.respondWith(fetch(r,{cache:'no-store'}).then(res=>{const c=res.clone();caches.open(CACHE).then(ch=>ch.put(r,c));return res}).catch(()=>caches.match(r)))}else{e.respondWith(caches.match(r).then(hit=>hit||fetch(r).then(res=>{const c=res.clone();caches.open(CACHE).then(ch=>ch.put(r,c));return res})))}});
