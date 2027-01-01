/* opens without internet: saved files first, a fresh copy in the background */
const V='op-af3e0f5776',CORE=["./", "app-751c59cf.css", "local-4b6be6ec.js", "app-00585c00.js", "food.json", "path.json", "verses.json", "manifest.webmanifest", "icons/edge-180.png", "icons/edge-192.png", "fonts/sans.woff2", "fonts/sans-ext.woff2", "fonts/serif.woff2", "fonts/serif-ext.woff2"];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(CORE.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!=V&&x!='op-books').map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!='GET'||u.origin!=location.origin)return;
 if(u.pathname.endsWith('/news.json'))return e.respondWith(fetch(e.request).then(r=>{if(r.ok){const c=r.clone();caches.open('op-books').then(x=>x.put('news.json',c))}return r}).catch(()=>caches.open('op-books').then(x=>x.match('news.json')).then(r=>r||new Response('[]'))));
 /* the page itself: the newest one if the internet answers quickly, else the saved one */
 if(e.request.mode=='navigate')return e.respondWith((async()=>{const old=await caches.match('./',{ignoreSearch:true});const net=fetch(e.request,{cache:'no-cache'}).then(r=>{if(!r.ok)throw 0;return r});if(!old)return net;return Promise.race([net,new Promise((_,no)=>setTimeout(no,2500))]).catch(()=>old)})());
 const book=u.pathname.includes('/bible/');
 e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(hit=>hit||fetch(e.request).then(r=>{if(r.ok){const c=r.clone();caches.open(book?'op-books':V).then(x=>x.put(e.request,c))}return r})))});

/* reminders: a knock carries nothing private. What to say is worked out here from what the app left on this phone */
const read=()=>new Promise(ok=>{try{const r=indexedDB.open('op',1);r.onupgradeneeded=()=>r.result.createObjectStore('kv');r.onerror=()=>ok(null);r.onsuccess=()=>{const g=r.result.transaction('kv').objectStore('kv').get('b');g.onsuccess=()=>{ok(g.result||null);r.result.close()};g.onerror=()=>ok(null)}}catch{ok(null)}});
const p2=n=>String(n).padStart(2,'0'),key=d=>d.getFullYear()+'-'+p2(d.getMonth()+1)+'-'+p2(d.getDate()),many=(n,w)=>n+' '+w+(n==1?'':'s');
const PAGE={quiet:'bible',gym:'body',food:'body',steps:'body',news:'news',better:'plan',money:'money',water:'body',word:'words'};
const words=(b,now)=>{if(!b?.hab)return{title:'One Percent',body:'Open the app and see what is left today.',go:'today',left:0};
 const k=key(new Date(now-b.end*36e5)),n=b.hab.length,done=b.D?.[k]||[],L=b.hab.filter(h=>!done.includes(h[0])),x=b.X?.[k],h=Math.max(0,Math.round((((b.end*60-(now.getHours()*60+now.getMinutes()))%1440+1440)%1440||1440)/6)/10),hi=b.name?b.name+', ':'';
 if(!x)return{title:hi+'you have been away',body:'Two minutes is enough to start again. Tick just one thing.',go:'today',left:L.length};
 if(b.sun==k&&h<=10&&h>3)return{title:hi+'time for your weekly reset',body:'Five small steps, about three minutes.'+(b.late?`\n${many(b.late,'late task')} to clear.`:''),go:'today',left:L.length};
 if(!L.length)return{title:`All ${n} done${b.name?', '+b.name:''}`,body:b.sk>1?`That is ${b.sk} days in a row. Rest well.`:'Rest well. Again tomorrow.',go:'today',left:0};
 const say=L.slice(0,3).map(([i,t])=>t+(i=='quiet'&&x.quiet?': '+x.quiet:i=='gym'&&x.gym?': '+x.gym:i=='better'&&x.better?': '+x.better:'')).join('. ')+(L.length>3?`. And ${L.length-3} more.`:'.');
 const title=h<=3?`${L.length} left, ${h<1?'less than an hour':many(Math.floor(h),'hour')} to go`:!done.length?`${hi}${n} to go today`:`${L.length} of ${n} still open`;
 return{title,body:[say,h<=3?'':x.ev,b.late&&h>3?many(b.late,'late task')+' waiting.':'',b.warn?.[0]].filter(Boolean).join('\n').slice(0,230),go:h<=3||!done.length?PAGE[L[0][0]]||'today':'today',left:L.length}};
const tell=async()=>{let m;try{m=words(await read(),new Date())}catch{m={title:'One Percent',body:'Open the app and see what is left today.',go:'today',left:0}}
 await self.registration.showNotification(m.title,{body:m.body,tag:'op',renotify:true,icon:'icons/edge-192.png',data:{go:m.go}});try{await(m.left?self.navigator.setAppBadge?.(m.left):self.navigator.clearAppBadge?.())}catch{}};
self.addEventListener('push',e=>e.waitUntil(tell()));
self.addEventListener('message',e=>{if(e.data=='tell')e.waitUntil(tell())});
self.addEventListener('notificationclick',e=>{e.notification.close();const go=e.notification.data?.go||'today';e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(l=>{const c=l[0];if(c){c.postMessage({go});return c.focus()}return self.clients.openWindow('./#'+go)}))});
