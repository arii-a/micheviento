/* Todo lo que pasa al abrir una cajita: animación, vales, stickers, carta y fotos. */

/* ---------- stickers dibujados (viewBox 100x100) ---------- */
const T = 'stroke="#174C38" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"';
const g = (contenido) => `<g ${T}>${contenido}</g>`;
const STICKERS = {
  cafe: g(`<path fill="#F4D98B" d="M22 40H70V66Q68 86 46 86Q24 86 22 66Z"/><path fill="none" d="M70 48Q90 46 87 60Q84 72 68 70"/><ellipse cx="46" cy="40" rx="24" ry="7" fill="#8a5a3b"/><path fill="none" d="M36 28Q30 20 37 12M50 28Q44 20 51 12M64 28Q58 20 65 12"/><path fill="#e5736b" d="M46 73Q33 64 35 57Q40 51 46 58Q52 51 57 57Q59 64 46 73Z"/>`),
  alfajor: g(`<path fill="#6b3f27" d="M12 62Q12 84 50 84Q88 84 88 62V54H12Z"/><path fill="#d59a55" d="M10 56Q50 72 90 56V48Q50 62 10 48Z"/><path fill="#7a4a2e" d="M12 48Q12 24 50 24Q88 24 88 48Q50 66 12 48Z"/><path fill="none" stroke="#F4D98B" d="M30 38L40 46L50 36L60 46L70 36"/>`),
  cine: g(`<path fill="#174C38" d="M14 42H86V84H14Z"/><path fill="#FBFBF4" d="M12 27L83 12L87 28L16 43Z"/><path fill="#174C38" d="M28 24L40 38M48 20L60 34M68 16L80 29"/><path fill="#F4D98B" d="M40 52L64 63L40 74Z"/>`),
  palomitas: g(`<path fill="#FBFBF4" d="M24 40H76L68 90H32Z"/><path fill="#e5736b" d="M35 40H45L46 90H39ZM56 40H66L61 90H54Z"/><g fill="#F4D98B"><circle cx="30" cy="36" r="10"/><circle cx="46" cy="27" r="12"/><circle cx="63" cy="30" r="11"/><circle cx="73" cy="39" r="8"/><circle cx="52" cy="40" r="9"/></g>`),
  tijeras: g(`<path fill="#A8C6A0" d="M30 14L60 62L52 68ZM70 14L40 62L48 68Z"/><g fill="none" stroke="#e5736b" stroke-width="8"><circle cx="30" cy="76" r="11"/><circle cx="70" cy="76" r="11"/></g><circle cx="50" cy="52" r="3" fill="#174C38"/>`),
  pintura: g(`<path fill="#E9E9D5" d="M50 14Q90 14 90 48Q90 68 70 64Q56 62 58 74Q60 88 44 86Q10 82 10 50Q12 16 50 14Z"/><circle cx="32" cy="38" r="8" fill="#e5736b"/><circle cx="54" cy="30" r="8" fill="#F4D98B"/><circle cx="73" cy="42" r="8" fill="#7fb3d5"/><circle cx="29" cy="62" r="8" fill="#4F795D"/>`),
  olla: g(`<path fill="#4F795D" d="M20 48H80V74Q78 86 66 86H34Q22 86 20 74Z"/><path fill="none" d="M20 55H8M80 55H92"/><path fill="#A8C6A0" d="M16 48Q20 32 50 32Q80 32 84 48Z"/><circle cx="50" cy="28" r="6" fill="#F4D98B"/><path fill="none" d="M30 22Q24 16 30 9M70 22Q64 16 70 9"/><path fill="none" stroke="#FBFBF4" d="M38 66Q50 76 62 66"/>`),
  poke: g(`<path fill="#7fb3d5" d="M10 50H90Q86 86 50 86Q14 86 10 50Z"/><path fill="#FBFBF4" d="M14 50Q22 28 50 28Q78 28 86 50Z"/><path fill="#f29b73" d="M24 38L40 32L44 46L28 50Z"/><path fill="#8bbf6a" d="M46 30Q66 24 68 42Q54 50 46 30Z"/><circle cx="74" cy="43" r="7" fill="#F4D98B"/><path fill="none" d="M62 28L88 6M70 32L94 14"/>`),
  regalo: g(`<path fill="#A8C6A0" d="M18 46H82V88H18Z"/><path fill="#4F795D" d="M12 32H88V48H12Z"/><path fill="#F4D98B" d="M44 32H56V88H44Z"/><path fill="#F4D98B" d="M50 31Q26 4 24 22Q26 34 50 31ZM50 31Q74 4 76 22Q74 34 50 31Z"/>`),
  mariquita: g(`<circle cx="50" cy="26" r="15" fill="#2b2b2b"/><path fill="none" d="M42 14L34 4M58 14L66 4"/><ellipse cx="50" cy="58" rx="34" ry="31" fill="#e0493f"/><path fill="none" d="M50 28V89"/><g fill="#2b2b2b" stroke="none"><circle cx="32" cy="48" r="6"/><circle cx="68" cy="48" r="6"/><circle cx="30" cy="70" r="5"/><circle cx="70" cy="70" r="5"/></g><g fill="#fff" stroke="none"><circle cx="44" cy="23" r="3.5"/><circle cx="56" cy="23" r="3.5"/></g>`),
  pibble: g(`<path fill="#9aa3ad" d="M24 30Q6 8 12 40Q14 48 22 48ZM76 30Q94 8 88 40Q86 48 78 48Z"/><path fill="#9aa3ad" d="M50 18Q84 18 84 54Q86 90 50 90Q14 90 16 54Q16 18 50 18Z"/><path fill="#FBFBF4" d="M50 20Q57 40 54 52Q76 60 70 76Q62 90 50 88Q38 90 30 76Q24 60 46 52Q43 40 50 20Z"/><g fill="#2b2b2b" stroke="none"><circle cx="34" cy="47" r="4.5"/><circle cx="66" cy="47" r="4.5"/><ellipse cx="50" cy="61" rx="9" ry="6"/></g><path fill="#f08c9b" d="M43 74Q50 94 57 74Z"/><path fill="none" d="M34 70Q42 78 50 72Q58 78 66 70M50 66V72"/>`),
  ojitos: g(`<circle cx="30" cy="50" r="24" fill="#fff"/><circle cx="71" cy="50" r="22" fill="#fff"/><circle class="pupila" cx="36" cy="58" r="11" fill="#2b2b2b"/><circle class="pupila" cx="65" cy="45" r="10" fill="#2b2b2b"/>`),
  nota: g(`<path fill="#F4D98B" d="M38 70V22L82 12V60"/><ellipse cx="28" cy="72" rx="14" ry="11" fill="#e5736b"/><ellipse cx="72" cy="62" rx="14" ry="11" fill="#e5736b"/><path fill="none" d="M38 36L82 26"/>`),
  corazon: g(`<path fill="#e5736b" d="M50 86C20 66 10 50 12 34C15 14 40 12 50 30C60 12 85 14 88 34C90 50 80 66 50 86Z"/><path fill="none" stroke="#fff" d="M24 32Q27 24 35 24"/>`),
  estrella: g(`<path fill="#F4D98B" d="M50 10L61 37L90 39L68 58L75 87L50 71L25 87L32 58L10 39L39 37Z"/><g fill="#174C38" stroke="none"><circle cx="42" cy="50" r="3"/><circle cx="58" cy="50" r="3"/></g><path fill="none" d="M43 59Q50 66 57 59"/>`),
  flor: g(`<g fill="#f3b6c4"><circle cx="50" cy="25" r="17"/><circle cx="74" cy="43" r="17"/><circle cx="65" cy="71" r="17"/><circle cx="35" cy="71" r="17"/><circle cx="26" cy="43" r="17"/></g><circle cx="50" cy="50" r="15" fill="#F4D98B"/>`),
  carta: g(`<path fill="#FBFBF4" d="M10 26H90V76H10Z"/><path fill="none" d="M10 26L50 56L90 26"/><circle cx="50" cy="56" r="9" fill="#e5736b"/>`),
  arbol: g(`<path fill="#8a5a3b" d="M43 76H57V90H43Z"/><path fill="#4F795D" d="M50 8L70 34H61L78 56H68L86 78H14L32 56H22L39 34H30Z"/><g fill="#F4D98B"><circle cx="50" cy="30" r="4"/><circle cx="40" cy="52" r="4"/><circle cx="62" cy="66" r="4"/></g>`),
};
const svgSticker = (nombre) => `<svg viewBox="0 0 100 100"><g filter="url(#crayon)">${STICKERS[nombre] || STICKERS.estrella}</g></svg>`;

/* los dos gatitos de crochet: el blanco le da un besito al negro al abrir la tarjeta (viewBox 170x130).
   Sin atributos fill/stroke a propósito: los pinta premio.css (.llaveros). */
const svgLlaveros = () => `<svg viewBox="0 0 170 130">
  <g class="mitad mA">
    <circle class="argolla" cx="52" cy="14" r="6"/>
    <ellipse class="neg" cx="27" cy="90" rx="7" ry="11" transform="rotate(20 27 90)"/><ellipse class="neg" cx="77" cy="90" rx="7" ry="11" transform="rotate(-20 77 90)"/>
    <path class="neg" d="M32 78Q30 112 40 120H64Q74 112 72 78Z"/><path class="cruz" d="M49 100l6 6M55 100l-6 6"/>
    <path class="neg" d="M24 44L29 17L47 31ZM80 44L75 17L57 31Z"/>
    <ellipse class="bla" cx="52" cy="52" rx="30" ry="28"/><ellipse class="neg" cx="52" cy="57" rx="21" ry="17"/>
    <path class="puntada" d="M40 57h8M57 57h8"/>
  </g>
  <g class="mitad mB">
    <circle class="argolla" cx="120" cy="14" r="6"/>
    <ellipse class="bla" cx="97" cy="90" rx="7" ry="11" transform="rotate(20 97 90)"/><ellipse class="bla" cx="143" cy="90" rx="7" ry="11" transform="rotate(-20 143 90)"/>
    <path class="bla" d="M101 78Q99 112 109 120H133Q143 112 141 78Z"/><path class="cruz" d="M117 100l6 6M123 100l-6 6"/>
    <path class="bla" d="M92 44L97 17L115 31ZM148 44L143 17L125 31Z"/>
    <ellipse class="neg" cx="120" cy="52" rx="30" ry="28"/><ellipse class="bla" cx="120" cy="57" rx="21" ry="17"/>
    <path class="bigote" d="M106 55l-3 1M106 61l-3 -1M134 55l3 1M134 61l3 -1"/><path class="puntada negra" d="M109 56v5M131 56v5"/>
  </g>
  <path class="beso" d="M86 44C78 36 76 28 82 26C85 25 86 28 86 30C86 28 88 25 91 26C97 28 94 36 86 44Z"/>
</svg>`;

/* ---------- memoria (el modo ?prueba guarda aparte) ---------- */
const clave = (k) => (PRUEBA ? "prueba-" : "") + k;
function leer(k, porDefecto) {
  try { return JSON.parse(localStorage.getItem(clave(k))) ?? porDefecto; }
  catch { return porDefecto; }
}
function guardar(k, valor) {
  try { localStorage.setItem(clave(k), JSON.stringify(valor)); } catch {}
}

/* ---------- escenario ---------- */
const dialogo = document.querySelector("#regalo");
const centro = document.querySelector("#centro");
const capa = document.querySelector("#capa");
const CALMA = matchMedia("(prefers-reduced-motion: reduce)").matches;
let turno = 0; // invalida lo pendiente si se cierra antes de tiempo

function prepararEscenario() {
  turno++;
  centro.innerHTML = "";
  capa.innerHTML = "";
  if (!dialogo.open) dialogo.showModal();
}
dialogo.querySelector("#cerrar").addEventListener("click", () => dialogo.close());
dialogo.addEventListener("close", () => { if (dialogo.open) return; turno++; centro.innerHTML = ""; capa.innerHTML = ""; });

function luego(ms, fn) {
  const mio = turno;
  setTimeout(() => { if (mio === turno) fn(); }, CALMA ? 0 : ms);
}
const azar = (a, b) => a + Math.random() * (b - a);

// garabatos dibujados que saltan desde el centro
function garabatos(cuantos) {
  if (CALMA) return;
  for (let i = 0; i < cuantos; i++) {
    const p = document.createElement("i");
    p.className = "garabato";
    p.innerHTML = svgGarabato(i);
    p.style.width = azar(22, 42) + "px";
    capa.appendChild(p);
    const a = (i / cuantos) * Math.PI * 2 + azar(-0.3, 0.3), d = azar(140, Math.max(innerWidth, innerHeight) * 0.48);
    const x = Math.cos(a) * d, y = Math.sin(a) * d;
    p.animate(
      [{ transform: "translate(-50%,-50%) scale(.2)", opacity: 1 },
       { transform: `translate(${x}px, ${y}px) rotate(${azar(-90, 90)}deg)`, opacity: 1, offset: 0.5 },
       { transform: `translate(${x * 1.08}px, ${y + 70}px) rotate(${azar(-140, 140)}deg)`, opacity: 0 }],
      { duration: azar(1300, 2100), easing: "cubic-bezier(.2,.7,.4,1)", fill: "forwards" }
    ).onfinish = () => p.remove();
  }
}

// un sticker que sale disparado desde el centro y luego se puede arrastrar
function lanzarSticker(nombre, x, y, retraso = 0) {
  const s = document.createElement("button");
  s.type = "button";
  s.className = "sticker";
  s.setAttribute("aria-label", "sticker de " + nombre);
  if (/^data:image|\.(png|jpe?g|webp|gif)$/i.test(nombre)) s.appendChild(Object.assign(new Image(), { src: nombre, alt: "", draggable: false }));
  else s.innerHTML = svgSticker(nombre);
  const giro = azar(-22, 22);
  const lado = innerWidth < 600 ? 64 : 92;
  x = Math.min(Math.max(x, lado / 2 + 4), innerWidth - lado / 2 - 4);
  y = Math.min(Math.max(y, lado / 2 + 4), innerHeight - lado / 2 - 4);
  Object.assign(s.style, { left: x - lado / 2 + "px", top: y - lado / 2 + "px", width: lado + "px", height: lado + "px", rotate: giro + "deg" });
  capa.appendChild(s);
  if (!CALMA) {
    s.animate(
      [{ translate: `${innerWidth / 2 - x}px ${innerHeight / 2 - y}px`, scale: 0.1, rotate: "-300deg" },
       { translate: "0px 0px", scale: 1, rotate: giro + "deg" }],
      { duration: 800, delay: retraso, easing: "cubic-bezier(.2,1.4,.4,1)", fill: "backwards" }
    );
  }
  hacerArrastrable(s);
}

function hacerArrastrable(s) {
  let origen = null;
  s.addEventListener("pointerdown", (e) => {
    origen = { x: e.clientX - parseFloat(s.style.left), y: e.clientY - parseFloat(s.style.top), px: e.clientX, py: e.clientY, movido: false };
    capa.appendChild(s); // lo trae al frente
    s.setPointerCapture(e.pointerId);
  });
  s.addEventListener("pointermove", (e) => {
    if (!origen) return;
    if (Math.hypot(e.clientX - origen.px, e.clientY - origen.py) > 5) origen.movido = true;
    s.style.left = e.clientX - origen.x + "px";
    s.style.top = e.clientY - origen.y + "px";
  });
  s.addEventListener("pointerup", () => { if (origen && !origen.movido) saltar(s); origen = null; });
  s.addEventListener("pointercancel", () => (origen = null));
  s.addEventListener("click", (e) => { if (!e.detail) saltar(s); }); // teclado
}
const saltar = (el) => el.animate([{ scale: 1 }, { scale: 1.4, rotate: "20deg" }, { scale: 0.85, rotate: "-15deg" }, { scale: 1 }], { duration: 500 });

// reparte los stickers alrededor de la tarjeta
function explotar(nombres, total) {
  const ancho = innerWidth, alto = innerHeight;
  const estrecho = ancho < 700;
  for (let i = 0; i < total; i++) {
    let x, y;
    if (estrecho) { // en el móvil van arriba y abajo
      const mitad = Math.ceil(total / 2);
      x = ((i % mitad) + 0.5) * (ancho / mitad);
      y = i < mitad ? azar(80, 120) : alto - azar(50, 90);
    } else {
      const a = (i / total) * Math.PI * 2 + 0.35;
      x = ancho / 2 + Math.cos(a) * Math.min(ancho / 2 - 70, azar(300, 380));
      y = alto / 2 + Math.sin(a) * (alto / 2 - azar(70, 110));
    }
    lanzarSticker(nombres[i % nombres.length], x, y, i * 60);
  }
  garabatos(18);
}

/* ---------- 1. la cajita cerrada: tres toques para romperla ---------- */
function cajita(forma, dia, alTerminar) {
  const caja = document.createElement("button");
  caja.type = "button";
  caja.className = "cajita";
  caja.innerHTML = svgForma(forma) + `<span class="num">${dia}</span>`;
  const pista = document.createElement("p");
  pista.className = "pista";
  pista.textContent = "¡toca la cajita 3 veces!";
  centro.append(caja, pista);
  caja.focus();

  let toques = 0;
  caja.addEventListener("click", () => {
    if (toques >= 3) return;
    toques++;
    caja.style.scale = 1 + toques * 0.12;
    if (!CALMA) {
      const f = 6 + toques * 6;
      caja.animate([{ rotate: "0deg" }, { rotate: -f + "deg" }, { rotate: f + "deg" }, { rotate: -f / 2 + "deg" }, { rotate: "0deg" }], { duration: 420 });
    }
    garabatos(toques * 4);
    pista.textContent = ["", "otra vez...", "¡una más!", "¡sííí!"][toques];
    if (toques === 3) {
      if (!CALMA) caja.animate([{ scale: 1.36, opacity: 1 }, { scale: 3.2, opacity: 0, rotate: "40deg" }], { duration: 450, fill: "forwards" });
      luego(420, alTerminar);
    }
  });
}

/* ---------- 2. los premios ---------- */
function crear(etiqueta, clase, texto, padre) {
  const el = document.createElement(etiqueta);
  if (clase) el.className = clase;
  if (texto) el.textContent = texto;
  if (etiqueta === "button") el.type = "button";
  padre?.appendChild(el);
  return el;
}

function foto(ruta, padre) {
  if (!ruta) return;
  const img = crear("img", "foto", "", padre);
  img.alt = "";
  img.onerror = () => img.remove();
  img.src = ruta;
}

// una cartita que sale volando de la pantalla
function volarSobre() {
  garabatos(14);
  if (CALMA) return;
  const s = crear("i", "garabato", "", capa);
  s.innerHTML = svgSticker("carta");
  s.style.width = "110px";
  s.animate(
    [{ transform: "translate(-50%,-50%) scale(.3)" },
     { transform: "translate(-50%,-90%) scale(1.3) rotate(-12deg)", offset: 0.35 },
     { transform: `translate(${innerWidth / 2}px, ${-innerHeight / 2 - 120}px) scale(.4) rotate(25deg)` }],
    { duration: 1400, easing: "ease-in", fill: "forwards" }
  ).onfinish = () => s.remove();
}

function tarjetaVale(dia, regalo) {
  const esVale = regalo.tipo === "vale";
  const t = crear("article", "premio " + (esVale ? "vale" : "tarjetaRegalo"), "", centro);
  enmarcar(t, 370, 480, { pulso: 3, grosor: 3 });
  crear("span", "cinta", "", t);
  crear("p", "sello-tipo", esVale ? "vale por..." : "un regalito", t);
  const dibujo = crear("div", "dibujo", "", t);
  if (regalo.stickers[0] === "llaveros") {
    dibujo.classList.add("llaveros");
    dibujo.innerHTML = svgLlaveros();
    dibujo.title = "toca para separarlos y juntarlos otra vez";
    dibujo.addEventListener("click", () => { // se vuelven a separar y a unir
      dibujo.classList.remove("llaveros");
      void dibujo.offsetWidth;
      dibujo.classList.add("llaveros");
    });
  } else dibujo.innerHTML = svgSticker(regalo.stickers[0]);
  crear("h2", "", regalo.titulo, t);
  crear("p", "", regalo.mensaje, t);
  foto(regalo.imagen, t);
  if (regalo.enlace) {
    const a = crear("a", "boton enviar", regalo.textoEnlace || "abrir →", t);
    a.href = regalo.enlace;
    a.target = "_blank";
    a.rel = "noopener";
  }
  crear("p", "folio", `día ${dia}  ~  para ${CONFIG.nombre}`, t);
  if (!esVale) return;

  const zona = crear("div", "zonaCanje", "", t);
  const pintarCanje = (recien) => {
    zona.innerHTML = "";
    const cuando = leer("canjes", {})[dia];
    t.classList.toggle("canjeado", !!cuando);
    if (!cuando) {
      crear("button", "boton", "canjear vale →", zona).addEventListener("click", () => {
        guardar("canjes", { ...leer("canjes", {}), [dia]: new Date().toLocaleDateString("es", { day: "numeric", month: "long" }) });
        pintarCanje(true);
        garabatos(16);
      });
      return;
    }
    crear("div", "estampa" + (recien ? " golpe" : ""), "¡canjeado!", zona);
    const enviar = crear("a", "boton enviar", "enviar mi vale 💌", zona);
    const texto = `CANJE DE VALE WUUUU
"${regalo.titulo} (día ${dia})" ${regalo.emoji || "🎁"}`;
    enviar.href = `https://api.whatsapp.com/send?phone=${CONFIG.whatsapp}&text=${encodeURIComponent(texto)}`;
    enviar.target = "_blank";
    enviar.rel = "noopener";
    enviar.addEventListener("click", () => {
      volarSobre();
      enviar.textContent = "¡va en camino! (enviar otra vez)";
    });
    crear("p", "folio", "canjeado el " + cuando, zona);
    crear("button", "enlace", "deshacer", zona).addEventListener("click", () => {
      const canjes = leer("canjes", {});
      delete canjes[dia];
      guardar("canjes", canjes);
      pintarCanje(false);
    });
  };
  pintarCanje(false);
}

function bolsita(dia, regalo) {
  const t = crear("article", "premio", "", centro);
  enmarcar(t, 370, 440, { pulso: 3, grosor: 3 });
  crear("h2", "", regalo.titulo, t);
  const bolsa = crear("button", "bolsa", "", t);
  bolsa.setAttribute("aria-label", "sacar un sticker");
  bolsa.innerHTML = `<svg viewBox="0 0 120 130"><g ${T} filter="url(#crayon)"><path fill="url(#lapizVerde)" d="M18 30H102L112 124H8Z"/><path fill="url(#lapizAmarillo)" d="M18 12L30 18L42 12L54 18L66 12L78 18L90 12L102 18V34H18Z"/></g></svg>` +
    `<span>${["mariquita", "ojitos", "pibble"].map((n, i) => /\.(png|jpe?g|webp|gif)$|^data:image/i.test(regalo.stickers[i] || "") ? `<img src="${regalo.stickers[i]}" alt="">` : svgSticker(n)).join("")}</span>`;
  crear("p", "", regalo.mensaje, t);
  const cuenta = crear("p", "folio", "", t);
  crear("p", "folio", "la real te la doy en persona xd, esta es solo la digital", t);
  let n = 0;
  bolsa.addEventListener("click", () => {
    saltar(bolsa);
    const nombre = regalo.stickers[n % regalo.stickers.length];
    lanzarSticker(nombre, azar(40, innerWidth - 40), azar(70, innerHeight - 60));
    garabatos(5);
    cuenta.textContent = `ya sacaste ${++n} sticker${n === 1 ? "" : "s"} más`;
    if (capa.querySelectorAll(".sticker").length > 40) capa.querySelector(".sticker").remove();
  });
}

function carta(regalo) {
  const sobre = crear("button", "sobre", "", centro);
  sobre.setAttribute("aria-label", "abrir la cartita");
  sobre.innerHTML = `<svg viewBox="0 0 300 200"><g ${T} filter="url(#crayon)"><path fill="#FBFBF4" d="M6 20H294V194H6Z"/><path fill="none" d="M6 194L120 104M294 194L180 104"/><path class="solapa" fill="url(#lapizVerde)" d="M6 20L150 128L294 20Z"/></g></svg><span class="lacre">${svgSticker("corazon")}</span>`;
  const pista = crear("p", "pista", "toca el sobre para abrirlo", centro);
  sobre.focus();
  sobre.addEventListener("click", () => {
    sobre.classList.add("abriendo");
    sobre.disabled = true;
    luego(800, () => {
      sobre.remove();
      pista.remove();
      const t = crear("article", "premio papelCarta", "", centro);
      enmarcar(t, 440, 480, { pulso: 3, grosor: 3 });
      crear("h2", "", regalo.titulo, t);
      foto(regalo.imagen, t);
      const texto = crear("div", "texto", "", t);
      regalo.mensaje.split("\n").forEach((linea, i) => {
        const p = crear("p", "", linea || " ", texto);
        p.style.animationDelay = 0.3 + i * 0.35 + "s";
      });
      garabatos(22);
    });
  });
}

function revelar(dia, regalo) {
  centro.innerHTML = "";
  if (regalo.tipo === "stickers" && MIS_STICKERS.length) regalo = { ...regalo, stickers: MIS_STICKERS };
  if (regalo.tipo === "carta") return carta(regalo);
  if (regalo.tipo === "stickers") bolsita(dia, regalo);
  else tarjetaVale(dia, regalo);
  // los stickers son solo para la bolsita
  if (regalo.tipo === "stickers") explotar(regalo.stickers, 12);
  else garabatos(22);
}

function mostrarDia(v, yaAbierta, alRevelar) {
  prepararEscenario();
  const regalo = DIAS[v.dia - 1];
  const fin = () => { revelar(v.dia, regalo); alRevelar(); };
  if (yaAbierta) fin();
  else cajita(v.forma, v.dia, fin);
}

/* ---------- 3. casilleros con fotos ---------- */
function buscarFoto(id, listo) {
  if (window.descifrar) return listo(FOTOS[id] || null);
  const tipos = ["jpg", "jpeg", "png", "webp", "JPG"];
  const probar = (i) => {
    if (i >= tipos.length) return listo(null);
    const img = new Image();
    img.onload = () => listo(img.src);
    img.onerror = () => probar(i + 1);
    img.src = `fotos/${id}.${tipos[i]}`;
  };
  probar(0);
}

function mostrarExtra(id, simbolo) {
  prepararEscenario();
  const t = crear("article", "premio polaroid", "", centro);
  enmarcar(t, 350, 400, { pulso: 2.5 });
  crear("span", "cinta", "", t);
  const hueco = crear("div", "hueco", "…", t);
  crear("h2", "", simbolo, t);
  if (EXTRAS[id].texto) crear("p", "", EXTRAS[id].texto, t);
  const mio = turno;
  buscarFoto(id, (ruta) => {
    if (mio !== turno) return;
    if (!ruta) { hueco.textContent = `aquí va tu foto:\nfotos/${id}.jpg`; return; }
    hueco.textContent = "";
    foto(ruta, hueco);
  });
  garabatos(14);
}
