// Simpan kulit aplikasi sahaja supaya mesej "tiada internet" boleh keluar. Data sistem sentiasa dari pelayan.
// Naikkan nombor VERSI bila fail di sini berubah. Hanya cache "sukan-" dipadam kerana laman lain mungkin berkongsi alamat.
const VERSI = 'sukan-v2';
const KULIT = ['./', 'gaya.css', 'aplikasi.js', 'logo.webp'].concat(...['admin', 'rumah', 'pencatat', 'umum'].map(f => [f + '/', f + '/manifest.json', f + '/ikon-192.png']));
self.addEventListener('install', e => e.waitUntil(caches.open(VERSI).then(c => c.addAll(KULIT)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('sukan-') && x !== VERSI).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(fetch(e.request).then(r => { if (r.ok) { const s = r.clone(); e.waitUntil(caches.open(VERSI).then(c => c.put(e.request, s))); } return r; })
    .catch(() => caches.open(VERSI).then(c => c.match(e.request, { ignoreSearch: true })).then(r => r || Response.error())));
});
