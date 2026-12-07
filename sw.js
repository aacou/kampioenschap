/* Maakt de pagina installeerbaar als app. Er wordt niets bewaard, zodat je altijd de nieuwste versie en stand ziet. */
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', () => {});
