/* Hyland Cookbook — offline cache. Bump VERSION on every release. */
const VERSION = 'hc-2.3.0';
const SHELL = ['./', 'index.html', 'styles.css', 'config.js', 'data.js', 'engine.js', 'mixes.js', 'guide.js', 'realestate.js', 'production.js', 'customers.js', 'app.js', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png',
  ...['cuke','banana','paracetamol','donut','viagor','mouth-wash','flu-medicine','gasoline','energy-drink','motor-oil','mega-bean','chili','battery','iodine','addy','horse-semen','og-kush','sour-diesel','green-crack','gdp','meth','shrooms','cocaine'].map(i => `img/${i}.png`)];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET') return;
  if (url.hostname.endsWith('workers.dev')) return; // crew sync always goes to the network
  if (url.origin === location.origin) {
    // network first so updates show up right away, cache as fallback for offline
    e.respondWith(fetch(e.request).then(res => {
      const copy = res.clone(); caches.open(VERSION).then(c => c.put(e.request, copy)); return res;
    }).catch(() => caches.match(e.request).then(r => r || caches.match('index.html'))));
  } else if (url.hostname.includes('fonts.g')) {
    e.respondWith(caches.match(e.request).then(r => r || fetch(e.request).then(res => {
      const copy = res.clone(); caches.open(VERSION).then(c => c.put(e.request, copy)); return res;
    })));
  }
});
