// Offline support. Online players always get the newest version (network first);
// offline, or after 3 slow seconds, the saved copy is used. No version bump needed.
const CACHE = 'pawsjaws-v2';
const FILES = ['./', 'study/', 'manifest.webmanifest', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/apple-touch-icon.png'];

self.addEventListener('install', e => e.waitUntil(
  caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())));

self.addEventListener('activate', e => e.waitUntil(
  caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('pawsjaws-') && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim())));

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  const url = new URL(req.url), key = req.mode === 'navigate' ? url.origin + url.pathname : req;  // each page has its own copy
  const net = fetch(req).then(async res => {
    if (res.ok) { const copy = res.clone(); await (await caches.open(CACHE)).put(key, copy); }
    return res;
  });
  e.waitUntil(net.catch(() => {}));
  const saved = () => caches.match(key, { ignoreSearch: true });
  const slow = new Promise(r => setTimeout(r, 3000)).then(saved).then(hit => hit || net);
  e.respondWith(Promise.race([net, slow]).catch(async () => (await saved()) || Response.error()));
});
