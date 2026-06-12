const CACHE_NAME = 'supplylink-v1';
const ASSETS = [
  './',
  './index.html',
  './dashboard.html',
  './shop.html',
  './vegetables.html',
  './masala.html',
  './biscuits.html',
  './chips.html',
  './drinks.html',
  './cart.html',
  './checkout.html',
  './order-history.html',
  './admin.html',
  './admin-orders.html',
  './profile.html',
  './style.css',
  './supplylink.js',
  './auth.js',
  './users.js',
  './products.js',
  './cart-logic.js',
  './orders-logic.js',
  './manifest.json',
  './icon.svg'
];

self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(ASSETS);
    })
  );
});

self.addEventListener('fetch', (e) => {
  e.respondWith(
    caches.match(e.request).then((response) => {
      return response || fetch(e.request);
    })
  );
});
