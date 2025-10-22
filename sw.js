const CACHE_NAME = 'br-pwa-cache-v28';
const PRECACHE_URLS = [
  './',
  './index.html?v=28',
  './index.html',
  './manifest.webmanifest?v=28',
  './manifest.webmanifest',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './lib/NoSleep.min.js',
  './lib/FileSaver.min.js'
];
self.addEventListener('install', (event)=>{
  event.waitUntil((async()=>{
    const cache = await caches.open(CACHE_NAME);
    try { await cache.addAll(PRECACHE_URLS); } catch(e) {}
    self.skipWaiting();
  })());
});
self.addEventListener('activate', (event)=>{
  event.waitUntil((async()=>{
    const keys = await caches.keys();
    await Promise.all(keys.map(k => (k!==CACHE_NAME ? caches.delete(k) : null)));
    await self.clients.claim();
  })());
});
self.addEventListener('fetch', (event)=>{
  event.respondWith((async()=>{
    const cache = await caches.open(CACHE_NAME);
    const cached = await cache.match(event.request, {ignoreSearch:true});
    if (cached) return cached;
    try{
      const resp = await fetch(event.request);
      try{ cache.put(event.request, resp.clone()); }catch(e){}
      return resp;
    }catch(e){
      return cached || new Response('Offline', {status:503,statusText:'Offline'});
    }
  })());
});
