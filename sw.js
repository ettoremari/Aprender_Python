const CACHE='python-quest-v3';
const PYODIDE_CACHE='python-quest-pyodide-0.27.7';
const CORE=['./','./index.html','./styles.css','./app.js','./manifest.webmanifest','./icon.svg'];
const PYODIDE_FILES=['pyodide.js','pyodide.asm.js','pyodide.asm.wasm','python_stdlib.zip','pyodide-lock.json'].map(f=>'./pyodide/'+f);
const PYODIDE_PREFIX='/pyodide/v0.27.7/full/';
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(async c=>{await c.addAll(CORE);await Promise.all(PYODIDE_FILES.map(async path=>{try{const r=await fetch(path);if(r.ok)await c.put(path,r);}catch{}}));}).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k!==CACHE&&k!==PYODIDE_CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET')return;
 const u=new URL(e.request.url);
 if(u.origin===location.origin){
  e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request).then(res=>{if(res.ok){const copy=res.clone();caches.open(CACHE).then(c=>c.put(e.request,copy));}return res;}).catch(()=>caches.match('./index.html'))));
  return;
 }
 if(u.hostname==='cdn.jsdelivr.net'&&u.pathname.startsWith(PYODIDE_PREFIX)){
  e.respondWith(caches.open(PYODIDE_CACHE).then(async cache=>{
   const cached=await cache.match(e.request);if(cached)return cached;
   const response=await fetch(e.request);
   if(response.ok&&response.type!=='opaque')await cache.put(e.request,response.clone());
   return response;
  }));
 }
});
