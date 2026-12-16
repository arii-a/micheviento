const $ = (s) => document.querySelector(s);
const PRUEBA = CONFIG.revisar || (!window.descifrar && new URLSearchParams(location.search).has("prueba"));

/* ---------- formas de las ventanitas (viewBox 100x100) ---------- */
const FORMAS = {
  corazon:    "M50 94C20 72 3 55 3 32C3 15 15 5 29 5C39 5 46 11 50 19C54 11 61 5 71 5C85 5 97 15 97 32C97 55 80 72 50 94Z",
  estrella:   "M50 2L63 33L98 37L72 61L80 96L50 78L20 96L28 61L2 37L37 33Z",
  cuadrado:   "M6 8Q50 3 94 6Q97 50 95 94Q50 97 5 95Q3 50 6 8Z",
  rectangulo: "M4 4Q50 1 96 3Q98 50 97 97Q50 99 3 96Q2 50 4 4Z",
  circulo:    "M50 3C77 3 97 24 97 50C97 77 76 97 50 97C23 97 3 76 3 50C3 23 24 3 50 3Z",
  arco:       "M5 97V45C5 18 25 3 50 3C75 3 95 18 95 45V97Z",
  hexagono:   "M27 5H73L98 50L73 95H27L2 50Z",
  arbol:      "M50 2L78 34H66L88 62H73L97 86H59V99H41V86H3L27 62H12L34 34H22Z",
  nube:       "M24 90C9 90 2 79 2 68C2 56 11 48 21 48C20 27 33 12 51 12C66 12 77 22 79 38C90 38 98 49 98 63C98 79 88 90 74 90Z",
  campana:    "M50 3C58 3 60 9 59 13C75 18 80 34 80 52C80 68 86 74 95 80V86H63C62 94 57 98 50 98C43 98 38 94 37 86H5V80C14 74 20 68 20 52C20 34 25 18 41 13C40 9 42 3 50 3Z",
};

// Interior de la casita: cada casillero es [x, y, ancho, alto] dentro de su panel.
const VENTANAS = [
  { dia: 1,  panel: "centro",    forma: "corazon",    caja: [8, 222, 120, 130],  fondo: "#174C38", ny: 43 },
  { dia: 2,  panel: "centro",    forma: "circulo",    caja: [198, 8, 94, 94],    fondo: "#4F795D", ny: 50 },
  { dia: 3,  panel: "izquierda", forma: "campana",    caja: [8, 152, 86, 112],   fondo: "#E9E9D5", ny: 52 },
  { dia: 4,  panel: "derecha",   forma: "arco",       caja: [8, 8, 134, 162],    fondo: "#4F795D", ny: 55 },
  { dia: 5,  panel: "izquierda", forma: "nube",       caja: [8, 8, 134, 100],    fondo: "#174C38", ny: 60 },
  { dia: 6,  panel: "centro",    forma: "arbol",      caja: [134, 222, 94, 130], fondo: "#E9E9D5", ny: 62 },
  { dia: 7,  panel: "centro",    forma: "rectangulo", caja: [8, 146, 284, 70],   fondo: "#4F795D", ny: 50 },
  { dia: 8,  panel: "izquierda", forma: "cuadrado",   caja: [8, 270, 82, 82],    fondo: "#4F795D", ny: 50 },
  { dia: 9,  panel: "derecha",   forma: "hexagono",   caja: [8, 216, 134, 136],  fondo: "#174C38", ny: 50 },
  { dia: 10, panel: "centro",  forma: "estrella",   caja: [8, 8, 184, 132],    fondo: "#174C38", ny: 56 },
];

// Casilleros con palabra que muestran fotos: [id, panel, caja, fondo, texto, vertical]
const ADORNOS = [
  ["paz",      "centro",    [198, 108, 94, 32],  "#F4D98B", "paz"],
  ["amor",     "centro",    [234, 222, 58, 130], "#F4D98B", "amor", true],
  ["felicidad",    "izquierda", [8, 114, 134, 32],   "#F4D98B", "felicidad"],
  ["destello", "izquierda", [100, 152, 42, 112], "#A8C6A0", "✦"],
  ["lucero",   "izquierda", [96, 270, 46, 82],   "#174C38", "☆"],
  ["brilla",   "derecha",   [8, 176, 134, 34],   "#F4D98B", "brilla"],
];

const svgForma = (forma) =>
  `<svg viewBox="0 0 100 100" preserveAspectRatio="none" filter="url(#mano)">
     <path class="forma" d="${FORMAS[forma]}"/>
     <path class="marco" d="${FORMAS[forma]}" transform="translate(9 9) scale(.82)"/>
   </svg>`;

/* ---------- fondo de dibujitos ---------- */
function crearFondo() {
  const c = "#9DBD96";
  const trazo = `fill="none" stroke="${c}" stroke-width="2" stroke-linecap="round"`;
  const dibujos = [
    // pino relleno
    `<path fill="${c}" d="M0-32L14-10H7L19 8H10L23 25H3V34H-3V25H-23L-10 8H-19L-7-10H-14Z"/>`,
    // estrella
    `<path fill="${c}" d="M0-22L7-7L23-5L11 6L14 22L0 14L-14 22L-11 6L-23-5L-7-7Z"/>`,
    // pino de líneas
    `<path ${trazo} d="M0-34V34M0-26L-8-17M0-26L8-17M0-13L-13-1M0-13L13-1M0 2L-17 16M0 2L17 16"/>`,
    // ramita con bayas
    `<path ${trazo} d="M0 34Q-2 5 4-26M0 12Q-14 6-18-10M1-2Q14-6 18-20"/><g fill="${c}"><circle cx="4" cy="-28" r="4"/><circle cx="-18" cy="-12" r="4"/><circle cx="18" cy="-22" r="4"/><circle cx="-8" cy="3" r="3"/><circle cx="12" cy="-8" r="3"/></g>`,
    // ramita con hojas
    `<path ${trazo} d="M-30 18Q0 8 30-18"/><g fill="${c}"><path d="M-16 13Q-20-4-6-6Q-4 7-16 13Z"/><path d="M-4 8Q8 22 18 10Q8 0-4 8Z"/><path d="M12-4Q6-20 20-23Q23-10 12-4Z"/></g>`,
    // rama de abeto
    `<path ${trazo} d="M-28 28Q0 6 26-28M-18 19L-24 3M-18 19L-2 23M-6 8L-14-9M-6 8L12 11M6-5L0-22M6-5L23-4M16-17L13-30M16-17L29-18"/>`,
  ];
  const orden = [0,3,1,5, 4,2,0,1, 1,5,3,4, 2,0,4,3];
  const giros = [0,25,-15,10, -30,5,12,-20, 18,-8,35,-25, -5,15,-35,8];
  let partes = "";
  orden.forEach((d, i) => {
    const col = i % 4, fila = Math.floor(i / 4);
    const x = col * 100 + (fila % 2 ? 68 : 32) + (i % 3) * 4 - 4;
    const y = fila * 100 + 48 + (col % 2 ? 7 : -7);
    partes += `<g transform="translate(${x} ${y}) rotate(${giros[i]}) scale(1.05)">${dibujos[d]}</g>`;
  });
  const crayon = `<filter id="c" x="0" y="0" width="400" height="400" filterUnits="userSpaceOnUse"><feTurbulence type="fractalNoise" baseFrequency=".06" seed="3" result="o"/><feDisplacementMap in="SourceGraphic" in2="o" scale="4" result="t"/><feTurbulence type="fractalNoise" baseFrequency=".7" numOctaves="2" result="r"/><feColorMatrix in="r" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 -3.8 3" result="g"/><feComposite in="t" in2="g" operator="in"/></filter>`;
  // vetas de papel
  const papel = `<filter id="p" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".09 .004" numOctaves="3" stitchTiles="stitch"/><feColorMatrix values="0 0 0 0 .35 0 0 0 0 .45 0 0 0 0 .3 0 0 0 .5 -.17"/></filter>`;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="400" height="400">${crayon}${papel}<rect width="400" height="400" filter="url(#p)"/><g filter="url(#c)" opacity=".6">${partes}</g></svg>`;
  document.body.style.backgroundImage = `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
}

/* ---------- fechas y memoria ---------- */
function fechaDe(dia) {
  const [a, m, d] = CONFIG.primerDia.split("-").map(Number);
  return new Date(a, m - 1, d + dia - 1);
}
const disponible = (dia) => PRUEBA || new Date() >= fechaDe(dia);
const textoFecha = (f) => f.toLocaleDateString("es", { day: "numeric", month: "long" });

const abiertas = new Set(leer("abiertas", []));
const extrasVistos = new Set(leer("extrasVistos", []));

/* ---------- casita (el dibujo 3D está en casa3d.js) ---------- */
let casa3d = null, casaAbierta = false;

function crearCasa() {
  if (!window.THREE) {
    $("#estado").textContent = "no cargó la casita, revisa tu internet y recarga";
    return;
  }
  casa3d = crearCasa3D({
    escena: $("#escena"), ventanas: VENTANAS, adornos: ADORNOS, formas: FORMAS,
    alTocar({ puerta, dia, extra }) {
      if (puerta) return abrirCasa(true);
      if (dia) return abrir(VENTANAS.find((v) => v.dia === dia));
      const [id, , , , texto] = ADORNOS.find((a) => a[0] === extra);
      abrirExtra(id, texto);
    },
  });
}

function pintar() {
  if (!casa3d) return;
  // se ilumina la que toca: la primera disponible sin abrir
  const toca = VENTANAS.map((v) => v.dia).filter((d) => disponible(d) && !abiertas.has(d)).sort((a, b) => a - b)[0];
  for (const { dia } of VENTANAS)
    casa3d.ventana(dia, !disponible(dia) ? "cerrada" : abiertas.has(dia) ? "abierta" : "lista", dia === toca);
  for (const [id] of ADORNOS) {
    const { desdeDia } = EXTRAS[id];
    const libre = !desdeDia || disponible(desdeDia);
    casa3d.adorno(id, !libre, libre && !extrasVistos.has(id)); // brilla hasta que la abre
  }
  const listas = VENTANAS.filter((v) => disponible(v.dia) && !abiertas.has(v.dia)).length;
  $("#estado").textContent =
    !casaAbierta ? "toca las puertas para abrirla" :
    !disponible(1) ? `la primera se abre el ${textoFecha(fechaDe(1))}` :
    listas === 1 ? "tienes 1 ventanita por abrir" :
    listas ? `tienes ${listas} ventanitas por abrir` :
    abiertas.size >= VENTANAS.length ? "¡feliz navidad!" : "vuelve mañana";
}

let relojAviso;
function avisar(texto) {
  const a = $("#aviso");
  a.textContent = texto;
  a.classList.add("ver");
  clearTimeout(relojAviso);
  relojAviso = setTimeout(() => a.classList.remove("ver"), 2400);
}

function negar(clave, dia) {
  casa3d.temblar(clave);
  avisar(`todavía no... se abre el ${textoFecha(fechaDe(dia))}`);
}

function abrir(v) {
  if (!disponible(v.dia)) return negar(v.dia, v.dia);
  mostrarDia(v, abiertas.has(v.dia), () => {
    abiertas.add(v.dia);
    guardar("abiertas", [...abiertas]);
    pintar();
  });
}

function abrirExtra(id, texto) {
  const { desdeDia } = EXTRAS[id];
  if (desdeDia && !disponible(desdeDia)) return negar(id, desdeDia);
  mostrarExtra(id, texto);
  extrasVistos.add(id);
  guardar("extrasVistos", [...extrasVistos]);
  pintar();
}

/* ---------- giro y apertura ---------- */
function abrirCasa(abierta) {
  casaAbierta = abierta;
  $("#calendario").classList.toggle("abierto", abierta);
  $("#abrirCasa").textContent = abierta ? "cerrar la casita" : "abrir la casita →";
  casa3d?.abrir(abierta);
  pintar();
}
$("#abrirCasa").addEventListener("click", () => abrirCasa(!casaAbierta));
$("#izq").addEventListener("click", () => casa3d?.girar(1));
$("#der").addEventListener("click", () => casa3d?.girar(-1));

function estrellitas() {
  for (let i = 0; i < 10; i++) {
    const s = document.createElement("span");
    s.className = "copo";
    s.innerHTML = svgGarabato(i % 3 ? 0 : 3);
    Object.assign(s.style, { left: (i * 10.3 + 3) % 95 + "%", width: 18 + (i % 4) * 5 + "px",
      animationDuration: 18 + (i % 5) * 4 + "s", animationDelay: -i * 3.1 + "s" });
    document.body.appendChild(s);
  }
}

/* ---------- palabra secreta ---------- */
function entrar() {
  $("#puerta").hidden = true;
  $("#calendario").hidden = false;
  abrirCasa(false);
}

$("#formClave").addEventListener("submit", async (e) => {
  e.preventDefault();
  const palabra = $("#clave").value.trim();
  const correcta = window.descifrar
    ? await descifrar(palabra)
    : palabra.toLowerCase() === CONFIG.palabraSecreta.toLowerCase();
  if (correcta) {
    try { sessionStorage.setItem("dentro", "1"); } catch {}
    entrar();
  } else {
    const t = $("#formClave");
    t.classList.remove("temblar");
    void t.offsetWidth;
    t.classList.add("temblar");
    $("#error").textContent = "mmm, esa no es. prueba otra vez";
    $("#clave").select();
  }
});

document.querySelectorAll(".nombre").forEach((n) => (n.textContent = CONFIG.nombre));
crearFondo();
estrellitas();
enmarcar($("#formClave"), 440, 390);
enmarcar($(".campo"), 360, 54, { fondo: "#F1F2E4" });
crearCasa();
try { if (!window.descifrar && sessionStorage.getItem("dentro")) entrar(); } catch {}
