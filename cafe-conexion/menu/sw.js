/* Café Conexión: la carta que quedó guardada en los teléfonos (27-dic-2026).
   La carta vivía en esta dirección hasta la mudanza a Tinto-y-Codigo (17-dic-2026)
   y guardaba una copia en el teléfono de quien la abría. Como aquí ya no existe,
   esa copia vieja se quedaba para siempre. Este archivo la reemplaza: borra lo que
   la carta guardó, se da de baja y recarga; el 404.html reenvía entonces a la
   dirección nueva. Solo borra lo de la carta: en este dominio viven otras páginas.
   No borrarlo, ni aunque la página se vuelva a encender: no estorba al reenvío. */
self.addEventListener('install', () => self.skipWaiting());

self.addEventListener('activate', ev => {
  ev.waitUntil((async () => {
    try {
      const llaves = await caches.keys();
      await Promise.all(llaves.filter(k => /^carta-(fotos-)?v\d+$/.test(k)).map(k => caches.delete(k)));
    } catch (e) {}
    try { await self.registration.unregister(); } catch (e) {}
    const ventanas = await self.clients.matchAll({ type: 'window' });
    ventanas.forEach(v => { try { v.navigate(v.url).catch(() => {}); } catch (e) {} });
  })());
});
