// FK Maç Merkezi · bildirim servis çalışanı. Sadece bildirimleri gösterir; sayfaları önbelleğe almaz.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));
self.addEventListener('push', (e) => {
  let d = {};
  try { d = e.data ? e.data.json() : {}; } catch (_) { d = { b: e.data && e.data.text() }; }
  const baslik = d.t || 'FK Maç Merkezi';
  e.waitUntil(self.registration.showNotification(baslik, {
    body: d.b || '',
    icon: '/img/icon-192.png',
    tag: d.g || undefined,
    renotify: !!d.g, // aynı maçın ikinci golü ilkinin yerine geçer ama yine ses çıkarır
    data: { u: d.u || '/' },
  }));
});
self.addEventListener('notificationclick', (e) => {
  e.notification.close();
  const hedef = new URL((e.notification.data && e.notification.data.u) || '/', self.location.origin).href;
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((l) => {
    for (const c of l) if (c.url === hedef && 'focus' in c) return c.focus();
    return self.clients.openWindow(hedef);
  }));
});
