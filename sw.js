// سند — العمل دون إنترنت + تحديث تلقائي عند الاتصال
const VERSION='v3.0.0';
const CACHE='sanad-'+VERSION;
const FILES=['./','./index.html','./themes.js','./native-bridge.js','./manifest.webmanifest','./icon-180.png','./icon-192.png','./icon-512.png'];

self.addEventListener('install',e=>{
  e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()));
});
self.addEventListener('activate',e=>{
  e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));
});
self.addEventListener('message',e=>{ if(e.data==='skipWaiting')self.skipWaiting(); });

// الشبكة أولاً (لأحدث نسخة) ثم الكاش عند انقطاع النت أو بطئه
self.addEventListener('fetch',e=>{
  const r=e.request, u=new URL(r.url);
  if(r.method!=='GET'||u.origin!==location.origin)return;
  e.respondWith((async()=>{
    const cache=await caches.open(CACHE);
    try{
      const ctl=new AbortController(); const t=setTimeout(()=>ctl.abort(),4000);
      const res=await fetch(r,{signal:ctl.signal,cache:'no-cache'}); clearTimeout(t);
      if(res&&res.ok)cache.put(r,res.clone());
      return res;
    }catch(err){
      return (await cache.match(r,{ignoreSearch:true})) || (await cache.match('./index.html')) || Response.error();
    }
  })());
});
