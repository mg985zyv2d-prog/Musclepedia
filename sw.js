// Trzyma całą aplikację w telefonie, żeby działała bez internetu
const V='mapa-miesni-44768cf541';
const F=["./", "app.js", "body.js", "exercises.json", "font-sofia-sans-extra-condensed-latin-800.woff2", "font-sofia-sans-extra-condensed-latin-ext-800.woff2", "font-sofia-sans-latin-400.woff2", "font-sofia-sans-latin-600.woff2", "font-sofia-sans-latin-700.woff2", "font-sofia-sans-latin-800.woff2", "font-sofia-sans-latin-ext-400.woff2", "font-sofia-sans-latin-ext-600.woff2", "font-sofia-sans-latin-ext-700.woff2", "font-sofia-sans-latin-ext-800.woff2", "ikona-180.png", "ikona-192.png", "ikona-512.png", "index.html", "manifest.webmanifest", "themes.js"];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(F.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('mapa-miesni-')&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
e.respondWith(caches.open(V).then(async c=>await c.match(r,{ignoreSearch:true})||(r.mode==='navigate'&&await c.match('./'))||fetch(r)))});
