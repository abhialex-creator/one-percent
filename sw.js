/* opens without internet: saved files first, a fresh copy in the background */
const V='op-e6974769b0',CORE=["./", "app.css", "local.js", "app.js", "food.json", "path.json", "verses.json", "manifest.webmanifest", "icons/180.png", "icons/192.png", "fonts/ns-400.woff2", "fonts/ns-500.woff2", "fonts/ns-600.woff2", "fonts/ns-700.woff2"];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(CORE.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!=V&&x!='op-books').map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!='GET'||u.origin!=location.origin)return;
 if(u.pathname.endsWith('/news.json'))return e.respondWith(fetch(e.request).then(r=>{if(r.ok){const c=r.clone();caches.open('op-books').then(x=>x.put('news.json',c))}return r}).catch(()=>caches.open('op-books').then(x=>x.match('news.json')).then(r=>r||new Response('[]'))));
 const book=u.pathname.includes('/bible/');
 e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(hit=>hit||fetch(e.request).then(r=>{if(r.ok){const c=r.clone();caches.open(book?'op-books':V).then(x=>x.put(e.request,c))}return r})))});
