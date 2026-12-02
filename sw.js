// Pyko Service Worker – macht die App komplett offline nutzbar.
// Funktioniert lokal (localhost) und online in einem Unterordner (z. B. GitHub Pages).
const VERSION = 'pyko-v2';
const BASE = new URL('./', self.registration.scope).href;
const ASSETS = ['./', 'styles.css', 'minipy.js', 'pruefung.js', 'struktogramm.js', 'kurs-lf2.js', 'kurs-lf3.js', 'ui.js', 'app.js', 'lektion.js',
  'manifest.webmanifest', 'icon-48.png', 'icon-64.png', 'icon-96.png', 'icon-128.png', 'icon-192.png', 'icon-256.png', 'icon-512.png', 'icon-maskable-512.png']
  .map(p => new URL(p, BASE).href);
const FONT_HOSTS = ['fonts.googleapis.com', 'fonts.gstatic.com'];

self.addEventListener('install', e => {
  e.waitUntil((async () => {
    const c = await caches.open(VERSION);
    await Promise.all(ASSETS.map(u => fetch(u, { cache: 'reload' }).then(r => r.ok && c.put(u, r)).catch(() => {})));
    await self.skipWaiting();
  })());
});
self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    for (const k of await caches.keys()) if (k !== VERSION && k !== 'pyko-fonts') await caches.delete(k);
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', e => {
  const req = e.request, url = new URL(req.url);
  if (req.method !== 'GET') return;
  // Schrift von Google Fonts: einmal laden, danach aus dem Speicher (offline)
  if (FONT_HOSTS.includes(url.hostname)) {
    e.respondWith((async () => {
      const c = await caches.open('pyko-fonts');
      const hit = await c.match(req);
      if (hit) return hit;
      try { const res = await fetch(req); if (res.ok || res.type === 'opaque') c.put(req, res.clone()); return res; }
      catch (_) { return new Response('', { status: 503 }); }
    })());
    return;
  }
  if (url.origin !== location.origin || url.pathname.includes('/__')) return;
  const key = req.mode === 'navigate' ? BASE : url.href.split('#')[0].split('?')[0];
  if (req.mode === 'navigate') {
    // Die App-Seite: immer zuerst die neueste Version, offline aus dem Speicher
    e.respondWith((async () => {
      const c = await caches.open(VERSION);
      try {
        const res = await fetch(req, { cache: 'no-store' });
        if (res.ok) { await c.put(BASE, res.clone()); return res; }
      } catch (_) { }
      return (await c.match(BASE)) || new Response('Offline', { status: 503 });
    })());
    return;
  }
  // Alles andere: sofort aus dem Speicher, im Hintergrund aktualisieren
  e.respondWith((async () => {
    const c = await caches.open(VERSION);
    const cached = await c.match(key);
    const net = fetch(req).then(res => { if (res.ok) c.put(key, res.clone()); return res; }).catch(() => null);
    if (cached) { e.waitUntil(net); return cached; }
    return (await net) || new Response('Offline', { status: 503 });
  })());
});
