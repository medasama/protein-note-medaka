// たんぱく質ノート service worker
// ファイルを更新したら VERSION を上げる（古いキャッシュが消えて新しい版が配られる）
const VERSION = 'pnm-v1.31.1';
const ASSETS = [
  './', 'index.html', 'style.css', 'app.js', 'photos.js', 'foods.json', 'manifest.webmanifest',
  'icons/icon-192.png', 'icons/icon-512.png', 'icons/apple-touch-icon.png', 'icons/icon-maskable-512.png',
  'characters/medaka-kihon.png', 'characters/medaka-swim.png', 'characters/medaka-thanks2.png', 'characters/medaka-jump.png', 'characters/medaka-smile.png', 'characters/medaka-ojigi.png', 'characters/medaka-m1.png', 'characters/medaka-m2.png', 'characters/medaka-m3.png', 'characters/medaka-m4.png', 'characters/medaka-m5.png', 'characters/medaka-c01.png', 'characters/medaka-c03.png', 'characters/medaka-c04.png', 'characters/medaka-c05.png', 'characters/medaka-c06.png', 'characters/medaka-c07.png', 'characters/medaka-c08.png', 'characters/medaka-c09.png', 'characters/medaka-c20.png', 'characters/medaka-c21.png', 'characters/medaka-c22.png',
  'characters/medaka-c23.png', 'characters/medaka-c24.png', 'characters/medaka-c25.png', 'characters/medaka-c26.png', 'characters/medaka-c27.png', 'characters/medaka-c28.png', 'characters/medaka-c29.png', 'characters/medaka-c30.png', 'characters/medaka-c31.png', 'characters/medaka-c32.png', 'characters/xmas-bn-day.svg', 'characters/xmas-bn-night.svg', 'characters/xmas-bells.svg',
  'characters/zukan/medaka-m1.png', 'characters/zukan/medaka-m5.png', 'characters/zukan/medaka-c01.png', 'characters/zukan/medaka-c03.png', 'characters/zukan/medaka-c04.png', 'characters/zukan/medaka-c05.png', 'characters/zukan/medaka-c06.png', 'characters/zukan/medaka-c07.png', 'characters/zukan/medaka-c08.png', 'characters/zukan/medaka-c09.png', 'characters/zukan/medaka-c20.png', 'characters/zukan/medaka-c21.png', 'characters/zukan/medaka-c22.png', 'characters/zukan/medaka-c27.png', 'characters/zukan/medaka-c28.png', 'characters/zukan/medaka-c23.png', 'characters/zukan/medaka-c24.png', 'characters/zukan/medaka-c25.png', 'characters/zukan/medaka-c26.png', 'characters/zukan/medaka-c29.png', 'characters/zukan/medaka-c30.png', 'characters/zukan/medaka-c31.png', 'characters/zukan/medaka-c32.png',
  // お正月2027（v1.31.0）
  'characters/medaka-c47.png', 'characters/medaka-c48.png', 'characters/medaka-c49.png', 'characters/medaka-c50.png', 'characters/medaka-c51.png', 'characters/medaka-c52.png', 'characters/medaka-c53.png', 'characters/medaka-c57.png', 'characters/medaka-c58.png', 'characters/medaka-c59.png', 'characters/medaka-c60.png', 'characters/medaka-c61.png', 'characters/medaka-c62.png', 'characters/ny-bn-day.svg', 'characters/ny-bn-night.svg', 'characters/ny-rope.svg',
  'characters/zukan/medaka-c47.png', 'characters/zukan/medaka-c48.png', 'characters/zukan/medaka-c50.png', 'characters/zukan/medaka-c51.png', 'characters/zukan/medaka-c52.png', 'characters/zukan/medaka-c53.png', 'characters/zukan/medaka-c57.png', 'characters/zukan/medaka-c58.png', 'characters/zukan/medaka-c59.png', 'characters/zukan/medaka-c60.png', 'characters/zukan/medaka-c61.png', 'characters/zukan/medaka-c62.png',
];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});
// キャッシュ優先（オフラインで動く）。裏で取り直してキャッシュを更新する
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(
    caches.open(VERSION).then(async cache => {
      const hit = await cache.match(e.request, { ignoreSearch: true });
      const net = fetch(e.request).then(res => {
        if (res.ok) cache.put(e.request, res.clone());
        return res;
      }).catch(() => hit);
      return hit || net;
    })
  );
});
