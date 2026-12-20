const CACHE_NAME = 'psi-dpc-v1';

self.addEventListener('install', (event) => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(self.clients.claim());
});

self.addEventListener('fetch', (event) => {
  // Selalu ambil data terbaru dari internet (cocok untuk Firebase real-time)
  event.respondWith(fetch(event.request));
});
