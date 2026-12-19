/* Alter FitnessPlanner-Service-Worker: räumt sich selbst ab.
   Löscht nur die alten Caches (nicht die von GUDE Apps), meldet sich ab und lädt offene Fenster neu.
   Die laden dann die Weiterleitung auf https://dariogude.github.io/gudeapps/fitness/ */
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    await caches.delete('fp-v1');
    await self.registration.unregister();
    const wins = await self.clients.matchAll({ type: 'window' });
    wins.forEach(c => c.navigate(c.url).catch(() => {}));
  })());
});
