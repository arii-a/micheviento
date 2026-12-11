// Recibe los avisos del calendario aunque la página esté cerrada.
self.addEventListener("push", (e) => {
  const d = e.data ? e.data.json() : {};
  e.waitUntil(self.registration.showNotification(d.titulo || "calendario de adviento", { body: d.texto || "¡Hoy se abre una ventanita nueva!", icon: "icon-192.png", badge: "icon-192.png" }));
});
self.addEventListener("notificationclick", (e) => {
  e.notification.close();
  e.waitUntil(clients.matchAll({ type: "window" }).then((v) => (v[0] ? v[0].focus() : clients.openWindow("./"))));
});
