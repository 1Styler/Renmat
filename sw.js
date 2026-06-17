self.addEventListener('install', (e) => {
  self.skipWaiting();
});

self.addEventListener('fetch', (e) => {
  // Lar appen hente ferske matvaredata live fra Open Food Facts API
});