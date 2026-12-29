// Offline-Start: Programm aus dem Zwischenspeicher, neue Daten zuerst aus dem Netz. Fassung baa2150a3d
const V = 'cm-baa2150a3d', D = 'cm-daten', KERN = ["./","anlagen.js","app.js","core.js","data.js","deepstate.js","ereignisse.js","fonts.css","haiti.js","hand.js","himmel.js","infra.js","kuba.js","leaflet.css","leaflet.js","mehr.js","plus.js","sprech.js","sprecher.js","start.js","verband.js","welt-basis.js","welt-de-ua.js","welt-zahlen.js","welt.js","werkzeug.js","wiki.js","worum.js","zahl.js","manifest.webmanifest","icon-192.png"];
self.addEventListener('install', e => e.waitUntil(caches.open(V).then(c => c.addAll(KERN.map(u => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n !== V && n !== D && n !== 'daten').map(n => caches.delete(n)))).then(() => self.clients.claim())));
const netz = async (r, n) => { const c = await caches.open(n); try { const a = await fetch(r); if (a.ok) c.put(r, a.clone()); return a; } catch (e) { const a = await c.match(r, { ignoreSearch: r.mode === 'navigate' }); if (a) return a; throw e; } };
self.addEventListener('fetch', e => { const r = e.request, u = new URL(r.url); if (r.method !== 'GET') return; const hier = u.origin === location.origin;
  if (r.mode === 'navigate') return e.respondWith(fetch(r).catch(async () => (await caches.match('./')) || Response.error()));
  if (hier && /(?:podcast\.xml|folgen\.json)$/.test(u.pathname)) return;
  if (hier && u.pathname.includes('/daten/')) return e.respondWith(netz(r, D));
  if (hier) return e.respondWith(caches.open(V).then(async c => (await c.match(r)) || netz(r, V)));
  if (/raw\.githubusercontent\.com$/.test(u.hostname) && /\.kmz$/.test(u.pathname)) return e.respondWith(caches.open(D).then(async c => { const a = await c.match(r); if (a) return a; const b = await fetch(r); if (b.ok) { for (const k of await c.keys()) if (/\.kmz$/.test(k.url)) c.delete(k); c.put(r, b.clone()); } return b; })); });
