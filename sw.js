/* Organize service worker: network first with revalidation (new versions arrive on return), cache when offline.
   Studio Core files are versioned (?v=…), so they are kept cache-first and the app opens offline.
   Deletes only its own caches. Never touches GitHub API or gist traffic. */
const V='organize-3.5.1';
const CORE=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./icon-maskable-512.png','./apple-touch-icon.png','./wisdom.js','../Studio-core/1/brand/Organize.svg',
  './scene/dawn.webp','./scene/morning.webp','./scene/noon.webp','./scene/afternoon.webp','./scene/sunset.webp','./scene/night.webp',
  '../Studio-core/1/studio.css?v=1.20.1','../Studio-core/1/icons.js?v=1.20.1','../Studio-core/1/studio.js?v=1.20.1'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>Promise.all(CORE.map(u=>c.add(u).catch(()=>{})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V&&/^organize-/.test(x)).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);
  if(u.origin!==location.origin)return;
  if(u.pathname.indexOf('/Studio-core/')>=0&&u.searchParams.has('v')){
    e.respondWith(caches.match(r).then(m=>m||fetch(r).then(res=>{if(res.ok){const cp=res.clone();caches.open(V).then(c=>c.put(r,cp))}return res})));return}
  if(u.searchParams.has('v'))return;  /* the update check reads index.html?v=… from the network */
  e.respondWith(fetch(new Request(r,{cache:'no-cache'})).then(res=>{if(res.ok){const cp=res.clone();caches.open(V).then(c=>c.put(r,cp))}return res}).catch(()=>caches.match(r,{ignoreSearch:true}).then(m=>m||caches.match('./index.html'))));
});
