// الشبكة أولًا، والنسخة المخزنة عند انقطاع الإنترنت
self.addEventListener('fetch', (e) => {
  const { request } = e;
  if (request.method !== 'GET' || new URL(request.url).origin !== location.origin) return;
  e.respondWith(caches.open('guilda-v1').then(async (cache) => {
    try {
      const res = await fetch(request);
      if (res.ok) await cache.put(request, res.clone());
      return res;
    } catch {
      return (await cache.match(request)) ?? Response.error();
    }
  }));
});
self.addEventListener('install', (e) => e.waitUntil(caches.open('guilda-v1').then((c) => c.addAll(['./', './icon.png']))));

// الضغط على الإشعار يفتح التطبيق
self.addEventListener('notificationclick', (e) => {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: 'window' }).then((list) => (list[0] ? list[0].focus() : self.clients.openWindow('./'))));
});
