// Royals Team app shell: works offline for the page itself; live data always comes from the network.
const C = 'royals-v101', SHELL = ['./', 'index.html', 'os.js', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png'];
const API = 'https://script.google.com/macros/s/AKfycbzZ-Mz48LYerRjpxESIEok3B-A9lnH5oXQdfW0KOKa031BOroIcSYLXJovUSHfEaS4zVw/exec';
self.addEventListener('install', e => { e.waitUntil(caches.open(C).then(c => c.addAll(SHELL))); self.skipWaiting(); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== C && x !== 'royals-push').map(x => caches.delete(x))))); self.clients.claim(); });
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  if (/\.(mp3|mp4)$/.test(u.pathname)) return;
  e.respondWith(fetch(e.request).then(r => { const cp = r.clone(); caches.open(C).then(c => c.put(e.request, cp)); return r; }).catch(() => caches.match(e.request)));
});
// Notifications: the push carries no text; the worker asks the server what to show.
self.addEventListener('push', e => {
  e.waitUntil((async () => {
    let m = { title: 'Royals Team', body: 'You have an update. Tap to open.', url: './' };
    try {
      const r = await (await caches.open('royals-push')).match('pid'); const pid = r && await r.text();
      if (pid) { const j = await (await fetch(API, { method: 'POST', headers: { 'Content-Type': 'text/plain' }, body: JSON.stringify({ fn: 'pushInbox', args: [pid] }) })).json(); if (j && j.ok && j.data) m = j.data; }
    } catch (x) {}
    await self.registration.showNotification(m.title, { body: m.body, icon: 'icon-192.png', badge: 'icon-192.png', data: { url: m.url }, tag: 'royals' });
  })());
});
self.addEventListener('notificationclick', e => {
  e.notification.close(); const url = new URL((e.notification.data && e.notification.data.url) || './', self.registration.scope).href;
  e.waitUntil(clients.matchAll({ type: 'window', includeUncontrolled: true }).then(ws => { for (const w of ws) { if ('focus' in w) { w.navigate(url).catch(() => {}); return w.focus(); } } return clients.openWindow(url); }));
});
