// Offline-Start: Programm aus dem Zwischenspeicher, neue Daten zuerst aus dem Netz. Fassung 43ffa45d9e
const V = 'cm-43ffa45d9e', D = 'cm-daten', KERN = ["./","fonts.css","leaflet.css","leaflet.js","core.js","ereignisse.js","data.js","infra.js","anlagen.js","app.js","wiki.js","verband.js","welt.js","werkzeug.js","welt-basis.js","welt-de-ua.js","manifest.webmanifest","icon-192.png"];
self.addEventListener('install', e => e.waitUntil(caches.open(V).then(c => c.addAll(KERN.map(u => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n !== V && n !== D).map(n => caches.delete(n)))).then(() => self.clients.claim())));
const netz = async (r, n) => { const c = await caches.open(n); try { const a = await fetch(r); if (a.ok) c.put(r, a.clone()); return a; } catch (e) { const a = await c.match(r, { ignoreSearch: r.mode === 'navigate' }); if (a) return a; throw e; } };
self.addEventListener('fetch', e => { const r = e.request, u = new URL(r.url); if (r.method !== 'GET') return; const hier = u.origin === location.origin;
  if (r.mode === 'navigate') return e.respondWith(fetch(r).catch(async () => (await caches.match('./')) || Response.error()));
  if (hier && u.pathname.includes('/daten/')) return e.respondWith(netz(r, D));
  if (hier) return e.respondWith(caches.open(V).then(async c => (await c.match(r)) || netz(r, V)));
  if (/raw\.githubusercontent\.com$/.test(u.hostname) && /\.kmz$/.test(u.pathname)) return e.respondWith(caches.open(D).then(async c => { const a = await c.match(r); if (a) return a; const b = await fetch(r); if (b.ok) { for (const k of await c.keys()) if (/\.kmz$/.test(k.url)) c.delete(k); c.put(r, b.clone()); } return b; })); });
