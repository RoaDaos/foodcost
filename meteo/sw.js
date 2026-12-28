const CACHE = 'meteo-v1';
const FILES = ['./', 'index.html', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES))); self.skipWaiting(); });
// șterge doar versiunile vechi ale acestei aplicații, nu și cache-ul celorlalte de pe roadaos.github.io
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('meteo-') && k !== CACHE).map(k => caches.delete(k))))); self.clients.claim(); });
// datele meteo merg mereu direct la internet
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(fetch(e.request).then(r => { if (r.ok) { const c = r.clone(); caches.open(CACHE).then(k => k.put(e.request, c)); } return r; }).catch(() => caches.open(CACHE).then(k => k.match(e.request).then(h => h || k.match('index.html')))));
});
