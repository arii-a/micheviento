/* Instalar en iPhone + activar avisos diarios. La clave pública es la de avisos/claves.json. */
const CLAVE_AVISOS = "BP2Us_hIEMmJQAalFuCiWyf5ga_nwCuQYRTCvk49YfEPJL-Retw8e5SsfnAhUP9TCMPyxTAhu0GO0pIdE_4FemA";
if ("serviceWorker" in navigator) navigator.serviceWorker.register("sw.js").catch(() => {});

(function () {
  const pista = document.querySelector("footer small");
  if (!pista || !("serviceWorker" in navigator)) return;
  const boton = document.createElement("button");
  boton.type = "button";
  boton.id = "avisos";
  boton.textContent = "activar avisos 🔔";
  boton.style.cssText = "display:block;margin:10px auto 0;background:none;border:0;font:inherit;text-decoration:underline wavy;color:inherit;";
  pista.after(boton);
  const instalada = navigator.standalone || matchMedia("(display-mode: standalone)").matches;
  const aviso = (t) => alert(t);

  boton.addEventListener("click", async () => {
    if (!instalada) return aviso("Para recibir avisos en iPhone: toca el botón de compartir de Safari (el cuadradito con la flecha), elige 'Añadir a pantalla de inicio' y abre el calendario desde ese ícono. Luego toca 'activar avisos' otra vez 💌");
    if (!("PushManager" in window)) return aviso("Este iPhone necesita iOS 16.4 o más nuevo para recibir avisos.");
    if (await Notification.requestPermission() !== "granted") return aviso("Sin permiso no puedo avisarte. Puedes activarlo en Ajustes > Notificaciones.");
    const reg = await navigator.serviceWorker.ready;
    const pad = "=".repeat((4 - (CLAVE_AVISOS.length % 4)) % 4);
    const clave = Uint8Array.from(atob((CLAVE_AVISOS + pad).replace(/-/g, "+").replace(/_/g, "/")), (c) => c.charCodeAt(0));
    const sub = (await reg.pushManager.getSubscription()) || (await reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: clave }));
    boton.textContent = "avisos activados ✓";
    aviso("¡Listo! Ahora te abre WhatsApp para mandarme tu 'llave' de avisos. Solo dale enviar 💌");
    const texto = "AVISOS " + JSON.stringify(sub);
    const tel = (typeof CONFIG !== "undefined" && CONFIG.whatsapp) || "";
    location.href = "https://api.whatsapp.com/send?" + (tel ? "phone=" + tel + "&" : "") + "text=" + encodeURIComponent(texto);
  });
})();
