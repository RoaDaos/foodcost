const CACHE = 'foodcost-v24';
const FILES = ['./', 'index.html', 'manifest.webmanifest', 'icon-192.png?v=2', 'icon-512.png?v=2', 'icon-maskable-512.png?v=2', 'apple-touch-icon.png?v=2'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, {cache: 'reload'})))));
  self.skipWaiting();
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k.startsWith('foodcost-') && k !== CACHE).map(k => caches.delete(k)))));
  self.clients.claim();
});

// Pagina: întâi internet (ca să primești versiunea nouă), offline din cache.
// Restul (iconițe, fonturi): întâi cache.
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  if (new URL(e.request.url).hostname.endsWith('open-meteo.com')) return; // prognoza vine mereu de pe internet
  if (new URL(e.request.url).href.startsWith(self.registration.scope + 'meteo/')) return; // aplicația meteo are propriul sw.js
  if (new URL(e.request.url).href.startsWith(self.registration.scope + 'start/')) return; // pagina de prezentare
  if (new URL(e.request.url).href.startsWith(self.registration.scope + 'margo/')) return; // site-ul de test
  if (new URL(e.request.url).href.startsWith(self.registration.scope + 'rechenkoch/')) return; // site-ul de test
  if (new URL(e.request.url).href.startsWith(self.registration.scope + 'import/')) return; // rețete de importat: mereu de pe internet
  if (e.request.mode === 'navigate') {
    e.respondWith(fetch(e.request).then(r => {
      const copy = r.clone(); caches.open(CACHE).then(c => c.put('index.html', copy)); return r;
    }).catch(() => caches.match('index.html')));
    return;
  }
  e.respondWith(caches.match(e.request).then(hit => hit || fetch(e.request).then(r => {
    if (r.ok || r.type === 'opaque') { const copy = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); }
    return r;
  })));
});

// notificare „stoc minim”: deschide aplicația la tab-ul Inventar
self.addEventListener('notificationclick', e => {
  e.notification.close();
  const url = new URL((e.notification.data && e.notification.data.url) || './#inventar', self.registration.scope).href;
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(list => {
    for (const c of list) { if ('focus' in c) { c.navigate(url).catch(() => {}); return c.focus(); } }
    return self.clients.openWindow(url);
  }));
});
