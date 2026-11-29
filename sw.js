/* Offline service worker for Bible Adventures */
const CACHE = 'ba-offline-v7';
const ASSETS = [
  '/',
  '/index.html',
  '/manifest.webmanifest',
  '/icons/icon.svg',
  '/icons/apple-touch-icon.png',
  '/icons/pwa-192x192.png',
  '/icons/pwa-512x512.png',
  '/icons/pwa-maskable-512x512.png',
  '/js/sfx.js',
  '/js/art.js',
  '/js/engine.js',
  '/stories/creation.js',
  '/stories/noah.js',
  '/stories/abraham.js',
  '/stories/joseph.js',
  '/stories/bush.js',
  '/stories/redsea.js',
  '/stories/jericho.js',
  '/stories/samuel.js',
  '/stories/david.js',
  '/stories/jonah.js',
  '/stories/daniel.js',
  '/stories/birth.js',
  '/stories/storm.js',
  '/stories/heals.js',
  '/stories/feeding.js',
  '/stories/samaritan.js',
  '/stories/children.js',
  '/stories/zacchaeus.js',
  '/stories/easter.js',
  '/stories/paulsilas.js'
];

self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE).then((c) => c.addAll(ASSETS)).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  const url = new URL(e.request.url);
  if (url.origin !== self.location.origin) {
    // Runtime cache for Google Fonts if visited offline later
    e.respondWith(
      caches.match(e.request).then((cached) => cached || fetch(e.request).then((res) => {
        if (res && res.status === 200) {
          const clone = res.clone();
          caches.open(CACHE).then((c) => c.put(e.request, clone));
        }
        return res;
      }).catch(() => cached))
    );
    return;
  }

  e.respondWith(
    fetch(e.request).then((res) => {
      if (res && res.status === 200) {
        const clone = res.clone();
        caches.open(CACHE).then((c) => c.put(e.request, clone));
      }
      return res;
    }).catch(() => caches.match(e.request).then((cached) => cached || (e.request.mode === 'navigate' ? caches.match('/index.html') : undefined)))
  );
});
