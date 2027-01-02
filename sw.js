/* 오프라인 실행. 파일을 바꿔 올릴 때 숫자를 하나 올리면 새 파일을 확실히 받습니다. */
var V = 'typing-v06-1', FILES = ['./', 'index.html', 'config.js', 'texts.js', 'hunt.html', 'jsqr.js', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png'];
self.addEventListener('install', function (e) { e.waitUntil(caches.open(V).then(function (c) { return Promise.all(FILES.map(function (f) { return c.add(new Request(f, { cache: 'reload' })); })); }).then(function () { return self.skipWaiting(); })); });
self.addEventListener('activate', function (e) { e.waitUntil(caches.keys().then(function (k) { return Promise.all(k.filter(function (x) { return x.indexOf('typing-') === 0 && x !== V; }).map(function (x) { return caches.delete(x); })); }).then(function () { return self.clients.claim(); })); });
self.addEventListener('fetch', function (e) {
  var r = e.request; if (r.method !== 'GET' || new URL(r.url).origin !== location.origin) return;
  e.respondWith(caches.open(V).then(function (c) {
    return c.match(r, { ignoreSearch: true }).then(function (hit) {
      var net = fetch(r, { cache: 'no-cache' }).then(function (x) { if (x.ok) c.put(r, x.clone()); return x; });
      if (hit) { e.waitUntil(net.catch(function () {})); return hit; }
      return net.catch(function () { return r.mode === 'navigate' ? c.match('index.html') : Response.error(); });
    });
  }));
});
