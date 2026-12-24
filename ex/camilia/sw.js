// Garde le menu Camilia dans le téléphone : après une 1re visite, il s'ouvre même sans connexion.
const CACHE='camilia-menu-v1';
const BASE=['./','photos/fleur-mini.webp','photos/fleur.webp','photos/jus-fraise.webp','photos/jus-kiwi.webp','photos/jus-mangue.webp','photos/jus-mini.webp','photos/jus-orange.webp','photos/panini-fromage.webp','photos/panini-kefta.webp','photos/panini-mini.webp','photos/panini-poulet.webp','photos/panini-thon.webp','photos/petale-1.webp','photos/petale-2.webp','photos/pizza-margherita-mini.webp','photos/pizza-margherita.webp','photos/pizza-olives.webp','photos/pizza-saisons.webp','photos/pizza-vegetarienne.webp','photos/salade-composee.webp','photos/salade-mini.webp','photos/salade-nicoise.webp','photos/salade-poulet.webp','photos/salade-thon.webp','photos/story-jus.webp','photos/story-panini.webp','photos/story-tacos.webp','photos/tacos-gratine.webp','photos/tacos-kefta.webp','photos/tacos-mini.webp','photos/tacos-mixte.webp','photos/tacos-poulet.webp'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(BASE)));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith("camilia-menu")&&x!==CACHE).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
 const r=e.request;if(r.method!=='GET')return;
 if(r.mode==='navigate'){
  // la page : réseau d'abord (3 s max), sinon la copie gardée
  e.respondWith((async()=>{const c=await caches.open(CACHE);
   try{const net=await Promise.race([fetch(r),new Promise((_,ko)=>setTimeout(ko,3000))]);if(net.ok)c.put('./',net.clone());return net}
   catch{return (await c.match('./'))||Response.error()}})());return}
 // photos et polices : la copie gardée d'abord, sinon le réseau (et on garde)
 e.respondWith(caches.open(CACHE).then(async c=>{const hit=await c.match(r,{ignoreSearch:true});if(hit)return hit;
  const net=await fetch(r);if(net.ok||net.type==='opaque')c.put(r,net.clone());return net}));
});
