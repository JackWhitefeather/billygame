// Offline cache for The Adventures of Billy. Bump VERSION whenever the game changes.
const VERSION='billy-v6';
const FILES=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png','apple-touch-icon.png'];
self.addEventListener('install',e=>{ e.waitUntil(caches.open(VERSION).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting())); });
self.addEventListener('activate',e=>{ e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==VERSION).map(k=>caches.delete(k)))).then(()=>self.clients.claim())); });
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET') return;
  const page=e.request.mode==='navigate'||/(\/|index\.html)$/.test(new URL(e.request.url).pathname);
  if(page){ // network first (3 s), so a new version shows on the first reload; cached copy only when offline/slow
    e.respondWith(new Promise(res=>{
      const t=setTimeout(()=>caches.match(e.request,{ignoreSearch:true}).then(h=>h&&res(h)),3000);
      fetch(e.request).then(r=>{ clearTimeout(t); if(r&&r.ok){ const c=r.clone(); caches.open(VERSION).then(ca=>ca.put(e.request,c)); } res(r); })
        .catch(()=>{ clearTimeout(t); caches.match(e.request,{ignoreSearch:true}).then(h=>res(h||Response.error())); });
    }));
    return;
  }
  e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(hit=>{
    const net=fetch(e.request).then(r=>{ if(r&&r.ok){ const c=r.clone(); caches.open(VERSION).then(ca=>ca.put(e.request,c)); } return r; }).catch(()=>hit);
    return hit||net;
  }));
});
