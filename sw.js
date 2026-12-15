/* M J STREAMS service worker: shows push notifications and opens the right page when tapped. */
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));

self.addEventListener('push', e => {
  let d = {};
  try { d = e.data ? e.data.json() : {}; }
  catch (_) { d = { body: e.data ? e.data.text() : '' }; }
  const icon = new URL('mj-icon.jpg', self.registration.scope).href;
  const opts = {
    body: d.body || '',
    icon,
    badge: icon,
    data: { url: d.url || '/' },
    vibrate: [120, 60, 120]
  };
  if (d.image) opts.image = d.image;
  if (d.tag) { opts.tag = d.tag; opts.renotify = true; }
  e.waitUntil(self.registration.showNotification(d.title || 'M J STREAMS', opts));
});

self.addEventListener('notificationclick', e => {
  e.notification.close();
  const target = new URL((e.notification.data && e.notification.data.url) || '/', self.location.origin).href;
  e.waitUntil((async () => {
    if (new URL(target).origin !== self.location.origin) return self.clients.openWindow(target);
    const all = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
    for (const c of all) {
      if (new URL(c.url).origin === self.location.origin && 'focus' in c) {
        try { await c.focus(); if ('navigate' in c) await c.navigate(target); return; } catch (_) {}
      }
    }
    return self.clients.openWindow(target);
  })());
});
