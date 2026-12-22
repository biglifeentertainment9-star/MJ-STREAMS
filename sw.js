// MJ Streams service worker: shows push alerts on the phone and opens the link when tapped.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));

self.addEventListener('push', (event) => {
  let d = {};
  try { d = event.data ? event.data.json() : {}; }
  catch (e) { d = { body: event.data ? event.data.text() : '' }; }
  const opts = {
    body: d.body || '',
    icon: d.icon || '/mj-icon.jpg',
    badge: '/mj-icon.jpg',
    image: d.image || undefined,
    data: { url: d.url || '/' },
  };
  event.waitUntil(self.registration.showNotification(d.title || 'MJ Streams', opts));
});

self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  const url = (event.notification.data && event.notification.data.url) || '/';
  event.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((list) => {
    for (const c of list) { if ('focus' in c) { return c.focus(); } }
    return self.clients.openWindow(url);
  }));
});
