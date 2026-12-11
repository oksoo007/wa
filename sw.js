// 웨더얼럿 센터 껍데기 서비스 워커 v1.0 (2026-12-11)
//  '홈 화면에 추가' 때 앱으로 설치되게 하는 최소 장치. 이 껍데기 페이지 파일만 보관해 두고,
//  센터(script.google.com) 자료는 건드리지 않음 (늘 새로 받음). 껍데기를 고치면 CACHE 이름의 버전을 올릴 것.
const CACHE = 'wa-shell-v1.0';
const FILES = ['./', 'index.html', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'icon-maskable-512.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

// 껍데기 파일: 먼저 네트워크(고친 게 바로 반영), 안 되면 보관본
self.addEventListener('fetch', e => {
  if (new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(fetch(e.request).catch(() => caches.match(e.request)));
});
