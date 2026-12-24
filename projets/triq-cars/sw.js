// Garde la page TRIQ dans le téléphone : après une 1re visite, elle s'ouvre même sans connexion (sans la vidéo).
const CACHE='triq-cars-v1';
const BASE=['./','photos/classe-c-flou.webp','photos/classe-c-mini.webp','photos/classe-c.webp','photos/cles.webp','photos/clio-flou.webp','photos/clio-mini.webp','photos/clio.webp','photos/duster-flou.webp','photos/duster-mini.webp','photos/duster.webp','photos/fiat-flou.webp','photos/fiat-mini.webp','photos/fiat.webp','photos/golf-flou.webp','photos/golf-mini.webp','photos/golf.webp','photos/route.jpg','photos/tucson-flou.webp','photos/tucson-mini.webp','photos/tucson.webp'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(BASE)));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith("triq-cars")&&x!==CACHE).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
 const r=e.request;if(r.method!=='GET'||r.url.endsWith('.mp4')||r.headers.has('range'))return;
 if(r.mode==='navigate'){
  // la page : réseau d'abord (3 s max), sinon la copie gardée
  e.respondWith((async()=>{const c=await caches.open(CACHE);
   try{const net=await Promise.race([fetch(r),new Promise((_,ko)=>setTimeout(ko,3000))]);if(net.ok)c.put('./',net.clone());return net}
   catch{return (await c.match('./'))||Response.error()}})());return}
 // photos et polices : la copie gardée d'abord, sinon le réseau (et on garde)
 e.respondWith(caches.open(CACHE).then(async c=>{const hit=await c.match(r,{ignoreSearch:true});if(hit)return hit;
  const net=await fetch(r);if(net.ok||net.type==='opaque')c.put(r,net.clone());return net}));
});
