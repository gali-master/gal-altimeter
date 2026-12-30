// Altimeter: a program mentése, hogy internet nélkül is elinduljon
const C='altimeter-1';
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.add(new Request('./',{cache:'reload'}))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{if(e.request.mode==='navigate')e.respondWith(caches.open(C).then(c=>c.match('./')).then(r=>r||fetch(e.request)));});
