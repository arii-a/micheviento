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

const ALTO = 360, PICO = 130;
const CARAS = {
  frente:    { w: 300, h: ALTO + PICO, t: "translateZ(110px)" },
  derecha:   { w: 220, h: ALTO,        t: "rotateY(90deg) translateZ(150px)" },
  atras:     { w: 300, h: ALTO + PICO, t: "rotateY(180deg) translateZ(110px)" },
  izquierda: { w: 220, h: ALTO,        t: "rotateY(-90deg) translateZ(150px)" },
};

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

/* ---------- casita ---------- */
const casa = $("#casa");

function crearCara(nombre) {
  const { w, h, t } = CARAS[nombre];
  const cara = document.createElement("div");
  cara.className = "cara " + nombre;
  Object.assign(cara.style, { width: w + "px", height: h + "px", left: -w / 2 + "px", top: -h + "px", transform: t });
  const gablete = h > ALTO;
  const contorno = gablete ? `M2 ${PICO + 2}L150 3L298 ${PICO + 2}L297 ${h - 2}L3 ${h - 3}Z` : `M2 2L${w - 2} 3L${w - 3} ${h - 2}L3 ${h - 3}Z`;
  // ventanitas pintadas, solo de adorno
  const vidrio = (x, y, r) => `<g fill="url(#lapizAmarillo)"><circle cx="${x}" cy="${y}" r="${r}"/><path fill="none" d="M${x - r} ${y + 1}Q${x} ${y - 3} ${x + r} ${y}M${x + 1} ${y - r}Q${x - 3} ${y} ${x} ${y + r}"/></g>`;
  const marco = (x, y) => `<g fill="url(#lapizVerde)"><path d="M${x} ${y + 90}V${y + 30}Q${x + 30} ${y - 12} ${x + 60} ${y + 30}V${y + 90}Z"/><path fill="none" d="M${x + 30} ${y + 10}V${y + 90}M${x} ${y + 55}H${x + 60}"/></g>`;
  const deco =
    nombre === "frente" ? vidrio(150, 88, 30) :
    nombre === "atras" ? vidrio(150, 88, 30) + marco(45, 200) + marco(195, 200) :
    marco(80, 110);
  const segunda = gablete ? `M5 ${PICO + 6}Q70 66 151 7Q232 70 295 ${PICO}L294 ${h - 6}Q150 ${h - 1} 7 ${h - 5}Z` : `M6 5Q${w / 2} 1 ${w - 5} 6L${w - 6} ${h - 5}Q${w / 2} ${h - 1} 5 ${h - 6}Z`;
  const alero = gablete ? `M2 ${PICO + 2}L150 3L298 ${PICO + 2}` : `M2 2H${w - 2}`;
  const volumen =
    `<defs><linearGradient id="v-${nombre}"><stop offset="0" stop-color="#174C38" stop-opacity=".2"/><stop offset=".18" stop-color="#174C38" stop-opacity="0"/><stop offset=".8" stop-color="#174C38" stop-opacity="0"/><stop offset="1" stop-color="#174C38" stop-opacity=".22"/></linearGradient>
     <clipPath id="c-${nombre}"><path d="${contorno}"/></clipPath></defs>
     <path d="${contorno}" fill="url(#v-${nombre})"/>
     <g clip-path="url(#c-${nombre})" fill="none" stroke="#174C38" stroke-linejoin="round"><path d="${alero}" stroke-width="44" opacity=".1"/><path d="${alero}" stroke-width="22" opacity=".14"/></g>`;
  cara.innerHTML =
    `<svg class="muro" viewBox="0 0 ${w} ${h}">
       <path d="${contorno}" fill="${w > 250 ? "#FBFBF4" : "#F1F2E4"}"/>
       ${volumen}
       <g filter="url(#crayon)" stroke="#174C38" stroke-width="4" stroke-linejoin="round" stroke-linecap="round">
         <path d="${contorno}" fill="none"/><path d="${segunda}" fill="none" stroke-width="1.5"/>${deco}
       </g></svg>`;
  return cara;
}

function crearBloque(clase, estilo, padre = casa) {
  const el = document.createElement("div");
  el.className = clase;
  Object.assign(el.style, estilo);
  padre.appendChild(el);
  return el;
}

const px = ([x, y, w, h]) => ({ left: x + "px", top: y + "px", width: w + "px", height: h + "px" });

// puerta con dos lados: afuera (adorno) y adentro (casilleros)
function crearPuerta(lado) {
  const izq = lado === "izquierda";
  const puerta = crearBloque("puertaCasa " + lado, {});
  const afuera = crearBloque("hoja afuera", {}, puerta);
  const x = izq ? 150 : 0; // borde donde se juntan las dos puertas
  const r = azarFijo(izq ? 5 : 8);
  let corona = "";
  for (let i = 0; i < 15; i++) {
    const a = (izq ? 90 : -90) + i * 180 / 14, rad = a * Math.PI / 180;
    const cx = x + Math.cos(rad) * 60 + r() * 3, cy = 130 + Math.sin(rad) * 60 + r() * 3;
    for (const [d, tono] of [[-9, "url(#lapizVerde)"], [9, "#FBFBF4"]]) {
      corona += `<path fill="${tono}" transform="translate(${cx} ${cy}) rotate(${a + 90 + d * 3.5 + r() * 12}) translate(0 ${d * 0.6})" d="M-13 0Q0 ${-9 + r()} 14 0Q0 ${9 + r()} -13 0ZM-9 0H8"/>`;
    }
    if (i % 3 === 1) corona += `<circle cx="${cx + r() * 4}" cy="${cy + r() * 4}" r="5" fill="url(#lapizAmarillo)"/>`;
  }
  afuera.innerHTML =
    `<svg viewBox="0 0 150 360">
       <path fill="#FBFBF4" d="M0 0H150V360H0Z"/>
       <g filter="url(#crayon)" stroke="#174C38" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">
         <path fill="none" stroke-width="4" d="${trazoRect(150, 360, azarFijo(izq ? 3 : 4), 2.5)}"/>
         <path fill="none" stroke="#6F9676" d="${izq ? "M15 17Q80 12 137 16Q133 160 136 299Q70 303 14 298Q18 150 15 17Z" : "M13 16Q70 20 135 15Q139 150 134 300Q80 296 14 301Q10 160 13 16Z"}"/>
         ${corona}
         <circle cx="${izq ? 134 : 16}" cy="236" r="8" fill="url(#lapizAmarillo)"/>
       </g></svg>`;
  return { puerta, adentro: crearBloque("hoja adentro interior", {}, puerta) };
}

// cada parte se hace con muchas capas apiladas para que tenga grosor de verdad
function crearLazo(z) {
  const lazo = document.createElement("div");
  lazo.className = "lazo";
  lazo.style.transform = `translate3d(0px, -508px, ${z}px)`;
  const parte = (formas, giro, grosor, adelante = 0) => {
    const g = crearBloque("lazoParte", { transform: `translateZ(${adelante}px) rotateY(${giro}deg)` }, lazo);
    for (let k = -grosor; k <= grosor; k += 1.5) {
      const tapa = Math.abs(k) > grosor - 1.5;
      const escala = 1 - 0.13 * (k / grosor) ** 2; // bordes redondeados
      g.insertAdjacentHTML("beforeend",
        `<svg viewBox="-62 -40 124 80" style="transform: translateZ(${k}px) scale(${escala})"><path d="${formas}" fill="${tapa ? "url(#lapizAmarillo)" : "#D9AE45"}" ${tapa ? 'stroke="#174C38" stroke-width="3" stroke-linejoin="round"' : ""}/></svg>`);
    }
  };
  parte("M0 0C-20 -32 -52 -30 -46 -8C-40 11 -13 6 0 0Z", -38, 9);
  parte("M0 0C20 -32 52 -30 46 -8C40 11 13 6 0 0Z", 38, 9);
  parte("M-2 1L-24 32L-12 28L-5 35L4 3Z", -20, 4, 4);
  parte("M2 1L24 30L12 28L7 34L-4 3Z", 20, 4, 4);
  parte("M0 -9C12 -9 12 9 0 9C-12 9 -12 -9 0 -9Z", 0, 13);
  return lazo;
}

function crearCasa() {
  const caras = {};
  for (const nombre in CARAS) casa.appendChild(caras[nombre] = crearCara(nombre));

  const paneles = { centro: crearBloque("interior centro", {}, caras.frente) };
  for (const lado of ["izquierda", "derecha"]) {
    const { puerta, adentro } = crearPuerta(lado);
    paneles[lado] = adentro;
    puerta.querySelector(".afuera").addEventListener("click", () => abrirCasa(true));
  }

  const angTecho = Math.atan(PICO / 150) * 180 / Math.PI;
  for (const a of [angTecho, 180 - angTecho]) {
    const derecha = a < 90, adentro = derecha ? -1 : 1;
    const giro = `translateY(${-(ALTO + PICO) - 4}px) rotateZ(${a}deg) rotateX(90deg)`;
    for (let g = 10; g > 0; g -= 2) crearBloque("techo canto", { transform: `${giro} translateZ(${adentro * g}px)` });
    const teja = crearBloque("techo " + (derecha ? "der" : "izq"), { transform: giro });
    teja.innerHTML = `<svg class="tejas" viewBox="0 0 214 290"><path fill="#7FA583" d="M3 4L211 3L210 287L4 286Z"/><g filter="url(#crayon)" fill="none" stroke="#174C38" stroke-linecap="round" stroke-linejoin="round"><path stroke-width="4" d="${trazoRect(214, 290, azarFijo(a | 0), 2.5)}"/><path stroke="#2F6248" stroke-width="2.4" d="${Array.from({ length: 8 }, (_, f) => `M${22 + f * 25} 8` + "q14 12 0 23".repeat(12)).join("")}"/></g></svg><div class="liston"></div>`;
  }

  // chimenea
  for (const [giro, z] of [[0, 20], [90, 20], [180, 20], [-90, 20]])
    crearBloque("chimenea", { transform: `translate3d(78px, -478px, -45px) rotateY(${giro}deg) translateZ(${z}px)` }).dataset.giro = giro;
  crearBloque("chimenea boca", { transform: "translate3d(78px, -478px, -45px) rotateX(90deg)" });

  casa.prepend(Object.assign(document.createElement("div"), { className: "sombra" }));

  // base
  const plano = { left: "-168px", top: "-132px", width: "336px", height: "264px" };
  crearBloque("base", { ...plano, transform: "rotateX(90deg)" });
  for (const [ancho, giro, z] of [[336, 0, 132], [264, 90, 168], [336, 180, 132], [264, -90, 168]]) {
    crearBloque("base", { left: -ancho / 2 + "px", top: "0", width: ancho + "px", height: "26px",
      transform: `rotateY(${giro}deg) translateZ(${z}px)`, backfaceVisibility: "hidden" });
  }

  casa.querySelectorAll(".base").forEach((b) =>
    enmarcar(b, parseInt(b.style.width), parseInt(b.style.height), { fondo: "#C9D9BD" }));

  // moño con volumen en cada punta del tejado
  for (const z of [142, -142]) casa.appendChild(crearLazo(z));

  for (const [id, panel, caja, fondo, texto, vertical] of ADORNOS) {
    const b = crear("button", "casillero adorno" + (vertical ? " vertical" : ""), texto, paneles[panel]);
    Object.assign(b.style, px(caja), { backgroundColor: fondo });
    if (fondo === "#174C38") b.style.color = "#F4D98B";
    b.dataset.extra = id;
    b.setAttribute("aria-label", "foto " + id);
    b.addEventListener("click", () => abrirExtra(b, id, texto));
  }

  for (const v of [...VENTANAS].sort((a, b) => a.dia - b.dia)) {
    const celda = crearBloque("casillero", { ...px(v.caja), background: v.fondo }, paneles[v.panel]);
    const b = document.createElement("button");
    b.type = "button";
    b.className = "ventana";
    b.dataset.dia = v.dia;
    b.innerHTML = svgForma(v.forma) + `<span class="num" style="top:${v.ny}%">${v.dia}</span>`;
    b.addEventListener("click", () => abrir(v, b));
    celda.appendChild(b);
  }
}

function pintar() {
  for (const b of document.querySelectorAll(".ventana")) {
    const dia = +b.dataset.dia;
    const estado = !disponible(dia) ? "cerrada" : abiertas.has(dia) ? "abierta" : "lista";
    b.classList.remove("cerrada", "abierta", "lista");
    b.classList.add(estado);
    b.setAttribute("aria-label", `ventanita ${dia}, ${estado}`);
  }
  // se ilumina la que toca: la primera disponible sin abrir
  const toca = VENTANAS.map((v) => v.dia).filter((d) => disponible(d) && !abiertas.has(d)).sort((a, b) => a - b)[0];
  for (const b of document.querySelectorAll(".ventana")) b.classList.toggle("toca", +b.dataset.dia === toca);
  for (const b of document.querySelectorAll("button.adorno")) {
    const { desdeDia } = EXTRAS[b.dataset.extra];
    const libre = !desdeDia || disponible(desdeDia);
    b.classList.toggle("cerrada", !libre);
    b.classList.toggle("toca", libre && !extrasVistos.has(b.dataset.extra)); // brilla hasta que la abre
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

function negar(boton, dia) {
  boton.classList.remove("temblar");
  void boton.offsetWidth;
  boton.classList.add("temblar");
  avisar(`todavía no... se abre el ${textoFecha(fechaDe(dia))}`);
}

function abrir(v, boton) {
  if (!disponible(v.dia)) return negar(boton, v.dia);
  mostrarDia(v, abiertas.has(v.dia), () => {
    abiertas.add(v.dia);
    guardar("abiertas", [...abiertas]);
    pintar();
  });
}

function abrirExtra(boton, id, texto) {
  const { desdeDia } = EXTRAS[id];
  if (desdeDia && !disponible(desdeDia)) return negar(boton, desdeDia);
  mostrarExtra(id, texto);
  extrasVistos.add(id);
  guardar("extrasVistos", [...extrasVistos]);
  pintar();
}

/* ---------- giro y apertura ---------- */
let angulo = -28, casaAbierta = false;
// la luz viene de la izquierda: cada lado se oscurece según hacia dónde mira
function iluminar(giro) {
  const luz = (cara, min = 0.74) => min + (1.02 - min) * Math.max(0, Math.cos((cara + giro + 30) * Math.PI / 180));
  const poner = (sel, v) => casa.querySelectorAll(sel).forEach((e) => (e.style.filter = `brightness(${v.toFixed(2)})`));
  for (const [nombre, a] of [["frente", 0], ["derecha", 90], ["atras", 180], ["izquierda", -90]]) poner(".cara." + nombre, luz(a));
  poner(".hoja.afuera", luz(0));
  poner(".techo.der", luz(90, 0.78));
  poner(".techo.izq", luz(-90, 0.9) + 0.06);
  casa.querySelectorAll(".chimenea[data-giro]").forEach((e) => (e.style.filter = `brightness(${luz(+e.dataset.giro, 0.65).toFixed(2)})`));
}
function girar() {
  const giro = casaAbierta ? Math.round(angulo / 360) * 360 : angulo;
  casa.style.transform = casaAbierta
    ? `translateZ(-110px) rotateX(0deg) rotateY(${giro}deg)`
    : `translateZ(-130px) rotateX(-11deg) rotateY(${giro}deg)`;
  iluminar(giro);
}

function abrirCasa(abierta) {
  casaAbierta = abierta;
  if (!abierta) angulo = Math.round(angulo / 360) * 360 - 28;
  $("#calendario").classList.toggle("abierto", abierta);
  document.querySelectorAll(".interior").forEach((p) => (p.inert = !abierta));
  $("#abrirCasa").textContent = abierta ? "cerrar la casita" : "abrir la casita →";
  ajustarTamano();
  girar();
  pintar();
}
$("#abrirCasa").addEventListener("click", () => abrirCasa(!casaAbierta));

let inicio = null, arrastro = false;
const escena = $("#escena");
escena.addEventListener("pointerdown", (e) => { arrastro = false; if (!casaAbierta) inicio = { x: e.clientX, angulo }; });
window.addEventListener("pointermove", (e) => {
  if (!inicio) return;
  const dx = e.clientX - inicio.x;
  if (Math.abs(dx) > 6) arrastro = true;
  if (!arrastro) return;
  casa.classList.add("arrastrando");
  angulo = inicio.angulo + dx * 0.5;
  girar();
});
for (const fin of ["pointerup", "pointercancel"]) {
  window.addEventListener(fin, () => { inicio = null; casa.classList.remove("arrastrando"); });
}
// si se estaba arrastrando, el clic no abre nada
escena.addEventListener("click", (e) => { if (arrastro && e.detail) e.stopPropagation(); arrastro = false; }, true);

// los botones van de pared en pared
$("#izq").addEventListener("click", () => { angulo = (Math.ceil(angulo / 90) + 1) * 90 - 20; girar(); });
$("#der").addEventListener("click", () => { angulo = (Math.floor((angulo + 20) / 90) - 1) * 90 - 20; girar(); });

function ajustarTamano() {
  const ancho = casaAbierta ? 620 : 420;
  const z = Math.min(1.2, (document.documentElement.clientWidth - 6) / ancho, Math.max(window.innerHeight - 290, 330) / 590);
  document.documentElement.style.setProperty("--zoom", z.toFixed(3));
  $("#escala").style.width = ancho + "px";
}
window.addEventListener("resize", ajustarTamano);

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
