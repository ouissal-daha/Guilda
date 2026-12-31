// الشبكة أولًا، والنسخة المخزنة عند انقطاع الإنترنت
self.addEventListener('fetch', (e) => {
  const { request } = e;
  if (request.method !== 'GET' || new URL(request.url).origin !== location.origin) return;
  e.respondWith(caches.open('guilda-v2').then(async (cache) => {
    try {
      const res = await fetch(request);
      if (res.ok) await cache.put(request, res.clone());
      return res;
    } catch {
      return (await cache.match(request)) ?? Response.error();
    }
  }));
});
self.addEventListener('install', (e) => e.waitUntil(caches.open('guilda-v2').then((c) => c.addAll(['./', './icon.png']))));

// الضغط على الإشعار يفتح الصفحة المقصودة
self.addEventListener('notificationclick', (e) => {
  e.notification.close();
  const url = e.notification.data?.url || '/';
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((list) => {
    if (!list[0]) return self.clients.openWindow('./#' + url);
    list[0].postMessage({ open: url });
    return list[0].focus();
  }));
});
