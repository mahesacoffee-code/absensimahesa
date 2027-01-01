self.addEventListener('install', (event) => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(self.clients.claim());
});

// Biarkan request ke Supabase dan API tetap online-first agar data selalu realtime
self.addEventListener('fetch', (event) => {
  event.respondWith(fetch(event.request));
});
