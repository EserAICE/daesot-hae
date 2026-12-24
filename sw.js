// 다섯 해 — 오프라인 서비스 워커. 앱을 고치면 VERSION을 올려 주세요.
const VERSION = 'daseot-hae-v20';
const SHELL = ['./', './index.html', './manifest.webmanifest', './gowun-batang-700.woff2',
  './icon-192-v2.png', './icon-512-v2.png', './icon-maskable-512-v2.png', './apple-touch-icon-v2.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k.startsWith('daseot-hae-') && k !== VERSION).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
// 캐시를 먼저 보여 주고, 인터넷이 되면 뒤에서 새 버전을 받아 둡니다.
self.addEventListener('fetch', e => {
  // 실마리 글꼴(구글 폰트)은 한 번 받으면 따로 보관해 오프라인에서도 씁니다. / Fonts are kept for offline use.
  if (e.request.method === 'GET' && /^fonts\.(googleapis|gstatic)\.com$/.test(new URL(e.request.url).hostname)) {
    e.respondWith(caches.open('gfonts').then(async c => {
      const hit = await c.match(e.request);
      if (hit) return hit;
      try { const res = await fetch(e.request); if (res.ok || res.type === 'opaque') c.put(e.request, res.clone()); return res; }
      catch (_) { return Response.error(); }
    }));
    return;
  }
  const req = e.request;
  const url = new URL(req.url);
  // 영어판(/en/)과 육아 다이어리(/yuljae/)는 각자 서비스 워커가 맡습니다.
  if (req.method !== 'GET' || url.origin !== location.origin || url.pathname.includes('/en/') || url.pathname.includes('/yuljae/')) return;
  const key = req.mode === 'navigate' ? './index.html' : req;
  e.respondWith(caches.open(VERSION).then(async cache => {
    const hit = await cache.match(key, { ignoreSearch: true });
    const net = fetch(req).then(res => {
      if (res.ok) cache.put(key, res.clone());
      return res;
    }).catch(() => hit);
    if (hit) { e.waitUntil(net); return hit; }
    return net;
  }));
});
