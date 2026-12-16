/* La casita, en 3D de verdad (Three.js). Medidas: piso en y=0, frente en z=+110. */
function crearCasa3D({ escena, ventanas, adornos, formas, alTocar, alGirar }) {
  const T = THREE, ALTO = 360, PICO = 130, F = 110;
  const C = { bosque: 0x174c38, musgo: 0x4f795d, salvia: 0xa8c6a0, crema: 0xe9e9d5, amarillo: 0xf4d98b, papel: 0xfbfbf4, teja: 0x6f9a76 };

  const render = new T.WebGLRenderer({ antialias: true, alpha: true });
  render.setPixelRatio(Math.min(devicePixelRatio || 1, 2));
  render.shadowMap.enabled = true;
  render.shadowMap.type = T.PCFSoftShadowMap;
  escena.appendChild(render.domElement);

  const mundo = new T.Scene();
  const camara = new T.PerspectiveCamera(28, 1, 50, 8000);
  mundo.add(new T.HemisphereLight(0xffffff, 0xaec2aa, 0.82));
  const sol = new T.DirectionalLight(0xfff4dc, 0.42);
  sol.position.set(-380, 800, 620);
  sol.castShadow = true;
  sol.shadow.mapSize.set(1024, 1024);
  Object.assign(sol.shadow.camera, { left: -520, right: 520, top: 620, bottom: -420, near: 100, far: 2200 });
  sol.shadow.bias = -0.0008;
  sol.shadow.normalBias = 1.5;
  mundo.add(sol);

  const suelo = new T.Mesh(new T.PlaneGeometry(2000, 2000), new T.ShadowMaterial({ opacity: 0.2 }));
  suelo.rotation.x = -Math.PI / 2;
  suelo.position.y = -27;
  suelo.receiveShadow = true;
  mundo.add(suelo);

  const casa = new T.Group();
  mundo.add(casa);

  /* ---------- piezas ---------- */
  const mat = (color, extra = {}) => new T.MeshLambertMaterial({ color, ...extra });
  const linea = new T.LineBasicMaterial({ color: C.bosque });
  function malla(geo, material, padre, [x, y, z] = [0, 0, 0], contorno = false) {
    const m = new T.Mesh(geo, material);
    m.position.set(x, y, z);
    m.castShadow = m.receiveShadow = true;
    if (contorno) m.add(new T.LineSegments(new T.EdgesGeometry(geo, 25), linea));
    padre.add(m);
    return m;
  }
  const caja = (w, h, d, color, padre, pos, contorno = true) =>
    malla(new T.BoxGeometry(w, h, d), mat(color), padre, pos, contorno);

  // texturas dibujadas en un canvas
  function lienzo(w, h, pintar, escala = 2) {
    const c = document.createElement("canvas");
    c.width = w * escala;
    c.height = h * escala;
    const g = c.getContext("2d");
    g.scale(escala, escala);
    pintar(g, w, h);
    const t = new T.CanvasTexture(c);
    t.anisotropy = 4;
    return t;
  }
  function texto(txt, w, h, { tam = 24, color = "#174C38", vertical = false } = {}) {
    const t = lienzo(w, h, (g) => {
      g.fillStyle = color;
      g.font = `700 ${tam}px Gaegu, cursive`;
      g.textAlign = "center";
      g.textBaseline = "middle";
      const letras = vertical ? [...txt] : [[...txt].join("  ")];
      letras.forEach((l, i) => g.fillText(l, w / 2, h / 2 + (i - (letras.length - 1) / 2) * tam * 0.95));
    }, 3);
    const m = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ map: t, transparent: true }));
    m.userData.pintar = true;
    return m;
  }

  // los mismos trazos SVG (M C L Q H V Z) convertidos en figura
  function figura(d, sx, sy) {
    const s = new T.Shape();
    const X = (x) => (x - 50) * sx, Y = (y) => (50 - y) * sy;
    let x = 0, y = 0;
    for (const [, cmd, resto] of d.matchAll(/([MCLQHVZ])([^MCLQHVZ]*)/g)) {
      const n = (resto.match(/-?[\d.]+/g) || []).map(Number);
      if (cmd === "Z") s.closePath();
      else if (cmd === "H") s.lineTo(X((x = n[0])), Y(y));
      else if (cmd === "V") s.lineTo(X(x), Y((y = n[0])));
      else if (cmd === "C") for (let i = 0; i < n.length; i += 6) { s.bezierCurveTo(X(n[i]), Y(n[i + 1]), X(n[i + 2]), Y(n[i + 3]), X((x = n[i + 4])), Y((y = n[i + 5]))); }
      else if (cmd === "Q") for (let i = 0; i < n.length; i += 4) { s.quadraticCurveTo(X(n[i]), Y(n[i + 1]), X((x = n[i + 2])), Y((y = n[i + 3]))); }
      else for (let i = 0; i < n.length; i += 2) { x = n[i]; y = n[i + 1]; if (cmd === "M") s.moveTo(X(x), Y(y)); else s.lineTo(X(x), Y(y)); }
    }
    return s;
  }
  const relieve = (shape, depth, bisel = 2) =>
    new T.ExtrudeGeometry(shape, { depth, bevelEnabled: bisel > 0, bevelSize: bisel, bevelThickness: bisel, bevelSegments: 2, curveSegments: 16 });

  /* ---------- paredes ---------- */
  caja(300, ALTO, 10, C.papel, casa, [0, ALTO / 2, -F + 5]);
  for (const x of [-145, 145]) caja(10, ALTO, 2 * F - 10, C.papel, casa, [x, ALTO / 2, 5]);
  caja(280, 8, 200, C.salvia, casa, [0, 4, 0], false);
  caja(300, 8, 2 * F, C.papel, casa, [0, ALTO - 4, 0]);

  // triángulos de arriba
  const tri = new T.Shape();
  tri.moveTo(-150, 0); tri.lineTo(150, 0); tri.lineTo(0, PICO); tri.closePath();
  for (const z of [F - 10, -F]) malla(relieve(tri, 10, 0), mat(C.papel), casa, [0, ALTO, z], true);

  // ventanas
  function ventanaRedonda(padre, z, giro) {
    const g = new T.Group();
    g.position.set(0, ALTO + 45, z);
    g.rotation.y = giro;
    padre.add(g);
    malla(new T.CircleGeometry(27, 32), mat(C.amarillo, { emissive: 0x3a2c08 }), g, [0, 0, 1]);
    malla(new T.TorusGeometry(29, 4.5, 10, 36), mat(C.bosque), g, [0, 0, 3]);
    caja(56, 4, 4, C.bosque, g, [0, 0, 3], false);
    caja(4, 56, 4, C.bosque, g, [0, 0, 3], false);
  }
  ventanaRedonda(casa, F, 0);
  ventanaRedonda(casa, -F, Math.PI);

  function ventanaArco(x, y, z, giro) {
    const g = new T.Group();
    g.position.set(x, y, z);
    g.rotation.y = giro;
    casa.add(g);
    const arco = (a, h) => figura(formas.arco, a, h);
    malla(relieve(arco(0.72, 0.98), 5), mat(C.bosque), g);
    malla(new T.ShapeGeometry(arco(0.56, 0.82)), mat(C.amarillo, { emissive: 0x3a2c08 }), g, [0, 0, 7.5]);
    caja(5, 76, 3, C.bosque, g, [0, 0, 8], false);
    caja(52, 5, 3, C.bosque, g, [0, -4, 8], false);
    caja(84, 9, 16, C.salvia, g, [0, -54, 7]);
  }
  ventanaArco(150, 200, 0, Math.PI / 2);
  ventanaArco(-150, 200, 0, -Math.PI / 2);
  ventanaArco(-68, 190, -F, Math.PI);
  ventanaArco(68, 190, -F, Math.PI);

  /* ---------- tejado ---------- */
  const largo = Math.hypot(150, PICO) + 30, ang = Math.atan2(PICO, 150), fondo = 2 * F + 56;
  const tejas = lienzo(214, 280, (g, w, h) => {
    g.fillStyle = "#6F9A76"; g.fillRect(0, 0, w, h);
    g.strokeStyle = "#2F6248"; g.lineWidth = 2.6; g.lineCap = "round";
    for (let col = 0, x = 26; x < w; x += 27, col++)
      for (let y = col % 2 ? -12 : 0; y < h; y += 24) { g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + 15, y + 12, x, y + 24); g.stroke(); }
  });
  const tejaIzq = tejas.clone();
  tejaIzq.needsUpdate = true;
  tejaIzq.center.set(0.5, 0.5);
  tejaIzq.rotation = Math.PI;
  for (const lado of [1, -1]) {
    const geo = new T.BoxGeometry(largo, 14, fondo);
    const canto = mat(C.bosque);
    const m = malla(geo, [canto, canto, mat(0xffffff, { map: lado > 0 ? tejas : tejaIzq }), canto, canto, canto], casa);
    m.add(new T.LineSegments(new T.EdgesGeometry(geo), linea));
    const medio = largo / 2 - 3;
    m.position.set(lado * (Math.cos(ang) * medio + Math.sin(ang) * 6), ALTO + PICO - Math.sin(ang) * medio + Math.cos(ang) * 6, 0);
    m.rotation.z = -lado * ang;
  }
  malla(new T.CylinderGeometry(9, 9, fondo + 4, 16), mat(C.bosque), casa, [0, ALTO + PICO + 9, 0]).rotation.x = Math.PI / 2;

  // chimenea
  caja(40, 92, 40, C.amarillo, casa, [82, 452, -45]);
  for (const y of [446, 464, 482]) caja(41.5, 2.5, 41.5, 0xcda84f, casa, [82, y, -45], false);
  caja(52, 12, 52, C.bosque, casa, [82, 503, -45]);

  // moño de cinta en el frente del tejado
  const lazo = new T.Group();
  lazo.position.set(0, ALTO + PICO + 8, fondo / 2 + 8);
  casa.add(lazo);
  const oro = mat(C.amarillo, { emissive: 0x2a2005 });
  for (const s of [1, -1]) {
    const hoja = new T.Shape();
    hoja.moveTo(0, 0); hoja.bezierCurveTo(s * 18, 34, s * 62, 32, s * 58, 4); hoja.bezierCurveTo(s * 54, -22, s * 18, -12, 0, 0);
    const hueco = new T.Path();
    hueco.moveTo(s * 14, 2); hueco.bezierCurveTo(s * 25, 19, s * 45, 19, s * 44, 5); hueco.bezierCurveTo(s * 43, -7, s * 25, -5, s * 14, 2);
    hoja.holes.push(hueco);
    malla(relieve(hoja, 13, 3), oro, lazo, [0, 0, -6]).rotation.y = s * 0.28;
    const cola = new T.Shape();
    cola.moveTo(0, 0); cola.lineTo(s * 14, 0); cola.lineTo(s * 37, -42); cola.lineTo(s * 24, -37); cola.lineTo(s * 17, -49); cola.closePath();
    malla(relieve(cola, 4, 1.5), oro, lazo, [0, -4, 0]);
  }
  malla(new T.SphereGeometry(12, 24, 18), oro, lazo, [0, 1, 4]).scale.set(1, 1.1, 0.9);

  // base
  caja(344, 26, 266, 0xc9d9bd, casa, [0, -13, 0]);

  /* ---------- casilleros ---------- */
  const tocables = [], vents = {}, ados = {};
  const marca = (obj, info) => obj.traverse((o) => (o.userData.toca = info));

  // un compartimento con borde en relieve; (x,y) se miden desde arriba a la izquierda del panel
  function hueco(panel, [x, y, w, h], color) {
    const g = new T.Group();
    g.position.set(x + w / 2, ALTO - y - h / 2, 0);
    panel.add(g);
    caja(w, h, 4, color, g, [0, 0, 2], false);
    for (const [bw, bh, bx, by] of [[w, 4, 0, h / 2 - 2], [w, 4, 0, 2 - h / 2], [4, h - 8, w / 2 - 2, 0], [4, h - 8, 2 - w / 2, 0]])
      caja(bw, bh, 12, C.bosque, g, [bx, by, 6], false);
    return g;
  }

  // los paneles miran al frente; su origen es la esquina de abajo a la izquierda
  const centro = new T.Group();
  centro.position.set(-140, 0, F - 14);
  centro.scale.x = 280 / 300;
  casa.add(centro);
  caja(300, ALTO - 14, 4, C.salvia, centro, [150, ALTO / 2, -2], false);

  /* ---------- puertas ---------- */
  const puertas = {};
  for (const [nombre, s] of [["izquierda", -1], ["derecha", 1]]) {
    const bisagra = new T.Group();
    bisagra.position.set(s * 150, 0, F + 6);
    casa.add(bisagra);
    puertas[nombre] = { grupo: bisagra, s };
    marca(caja(149, ALTO - 4, 10, C.papel, bisagra, [-s * 74.5, ALTO / 2, 0]), { puerta: true });
    // moldura y perilla
    for (const [bw, bh, bx, by] of [[118, 6, 74.5, 334], [118, 6, 74.5, 44], [6, 296, 18, 189], [6, 296, 131, 189]])
      marca(caja(bw, bh, 5, C.salvia, bisagra, [-s * bx, by, 6], false), { puerta: true });
    marca(malla(new T.SphereGeometry(8, 20, 14), oro, bisagra, [-s * 132, 165, 12]), { puerta: true });
    // cara de adentro
    const panel = new T.Group();
    panel.position.set(s < 0 ? 150 : 0, 0, -6);
    panel.rotation.y = Math.PI;
    bisagra.add(panel);
    caja(146, ALTO - 8, 3, C.salvia, panel, [75, ALTO / 2, -0.5], false);
    puertas[nombre].panel = panel;
  }
  // media corona en cada puerta
  const hojita = new T.SphereGeometry(10, 10, 8);
  for (let i = 0; i < 44; i++) {
    const a = (i / 44) * Math.PI * 2, lado = Math.cos(a) < 0 ? "izquierda" : "derecha", s = puertas[lado].s;
    const r = 56 + (i % 2 ? 7 : -7);
    const m = malla(hojita, mat(i % 3 === 0 ? C.musgo : i % 3 === 1 ? C.bosque : 0x6f9676), puertas[lado].grupo,
      [Math.cos(a) * r - s * 150, 232 + Math.sin(a) * r, 11 + (i % 3)]);
    m.scale.set(1.5, 0.65, 0.5);
    m.rotation.z = a + Math.PI / 2 + (i % 2 ? 0.5 : -0.5);
    marca(m, { puerta: true });
    if (i % 6 === 2) marca(malla(new T.SphereGeometry(5.5, 12, 10), oro, puertas[lado].grupo, [m.position.x, m.position.y, 18]), { puerta: true });
  }

  const paneles = { centro, izquierda: puertas.izquierda.panel, derecha: puertas.derecha.panel };

  for (const v of ventanas) {
    const [, , w, h] = v.caja;
    const g = hueco(paneles[v.panel], v.caja, v.fondo);
    const sx = (w - 14) / 100, sy = (h - 14) / 100;
    const pieza = new T.Group();
    pieza.position.z = 5;
    g.add(pieza);
    const borde = malla(relieve(figura(formas[v.forma], sx, sy), 6, 3), mat(C.bosque), pieza);
    const cara = malla(relieve(figura(formas[v.forma], sx * 0.93, sy * 0.93), 4, 1), mat(C.salvia), pieza, [0, 0, 7]);
    const puntos = figura(formas[v.forma], sx * 0.8, sy * 0.8).getSpacedPoints(120).map((p) => new T.Vector3(p.x, p.y, 0));
    const costura = new T.Line(new T.BufferGeometry().setFromPoints(puntos), new T.LineDashedMaterial({ color: C.papel, dashSize: 4, gapSize: 3 }));
    costura.computeLineDistances();
    costura.position.z = 12.6;
    pieza.add(costura);
    const nums = ["#174C38", "#F4D98B"].map((color) => {
      const n = texto(String(v.dia), 56, 38, { tam: 30, color });
      n.position.set(0, (50 - v.ny) * sy, 13.2);
      pieza.add(n);
      return n;
    });
    marca(g, { dia: v.dia });
    tocables.push(g);
    vents[v.dia] = { g, x: g.position.x, pieza, borde, cara, nums, estado: "cerrada", toca: false };
  }

  for (const [id, panel, medida, fondo, palabra, vertical] of adornos) {
    const [, , w, h] = medida;
    const g = hueco(paneles[panel], medida, fondo);
    const tapa = caja(w - 8, h - 8, 4, fondo, g, [0, 0, 6], false);
    const t = texto(palabra, w, h, { tam: 23, vertical, color: fondo === "#174C38" ? "#F4D98B" : "#174C38" });
    t.position.z = 8.6;
    g.add(t);
    marca(g, { extra: id });
    tocables.push(g);
    ados[id] = { g, x: g.position.x, tapa, color: new T.Color(fondo), toca: false };
  }

  /* ---------- cámara, giro y apertura ---------- */
  const quieto = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const est = { giro: -0.5, meta: -0.5, apertura: 0, abierta: false };
  const temblores = new Map();
  let pendiente = false, previo = 0;

  function encuadrar() {
    const a = est.apertura;
    const ancho = 440 + (540 - 440) * a, alto = 610 - 140 * a, medio = 250 - 55 * a;
    const tan = Math.tan((camara.fov * Math.PI) / 360);
    const dist = Math.max(alto / 2 / tan, ancho / 2 / (tan * camara.aspect)) + F;
    const inclinado = 0.2 * (1 - a) + 0.02 * a;
    camara.position.set(0, medio + Math.sin(inclinado) * dist, Math.cos(inclinado) * dist);
    camara.lookAt(0, medio, 0);
  }

  function cuadro(ahora) {
    pendiente = false;
    const dt = Math.min((ahora - previo) / 1000 || 0.016, 0.05);
    previo = ahora;
    let sigue = false;
    const acercar = (v, meta, rapidez) => {
      const n = quieto ? meta : v + (meta - v) * (1 - Math.exp(-rapidez * dt));
      if (Math.abs(meta - n) < 0.001) return meta;
      sigue = true;
      return n;
    };
    est.giro = acercar(est.giro, est.meta, 9);
    est.apertura = acercar(est.apertura, est.abierta ? 1 : 0, 4);
    casa.rotation.y = est.giro;
    for (const { grupo, s } of Object.values(puertas)) grupo.rotation.y = s * Math.PI * est.apertura;

    const pulso = quieto ? 0.5 : (Math.sin(ahora / 230) + 1) / 2;
    for (const o of [...Object.values(vents), ...Object.values(ados)]) {
      const brilla = o.toca && est.abierta;
      if (o.pieza) {
        o.pieza.scale.setScalar(brilla ? 1 + 0.07 * pulso : 1);
        o.cara.material.emissive.setRGB(...(brilla ? [0.3 * pulso, 0.22 * pulso, 0] : [0, 0, 0]));
      } else {
        o.g.scale.setScalar(brilla ? 1 + 0.05 * pulso : 1);
        o.tapa.material.emissive.setRGB(...(brilla ? [0.32 * pulso, 0.24 * pulso, 0] : [0, 0, 0]));
      }
      if (brilla && !quieto) sigue = true;
    }
    for (const [o, desde] of temblores) {
      const t = (ahora - desde) / 400;
      o.g.position.x = o.x + (t < 1 ? Math.sin(t * Math.PI * 6) * 7 * (1 - t) : 0);
      if (t < 1) sigue = true; else temblores.delete(o);
    }
    encuadrar();
    render.render(mundo, camara);
    if (sigue) pedir();
  }
  function pedir() {
    if (!pendiente) { pendiente = true; requestAnimationFrame(cuadro); }
  }

  function medir() {
    const w = escena.clientWidth, h = escena.clientHeight;
    if (!w || !h) return;
    render.setSize(w, h);
    camara.aspect = w / h;
    camara.updateProjectionMatrix();
    pedir();
  }
  new ResizeObserver(medir).observe(escena);

  /* ---------- dedo y ratón ---------- */
  const rayo = new T.Raycaster(), punto = new T.Vector2();
  function debajo(e) {
    const r = render.domElement.getBoundingClientRect();
    punto.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
    mundo.updateMatrixWorld();
    rayo.setFromCamera(punto, camara);
    const golpe = rayo.intersectObject(casa, true).find((i) => i.object.isMesh);
    return golpe?.object.userData.toca;
  }
  let inicio = null;
  escena.addEventListener("pointerdown", (e) => { inicio = { x: e.clientX, y: e.clientY, giro: est.meta, arrastro: false }; });
  addEventListener("pointermove", (e) => {
    if (!inicio) return;
    const dx = e.clientX - inicio.x;
    if (Math.hypot(dx, e.clientY - inicio.y) > 8) inicio.arrastro = true;
    if (!inicio.arrastro || est.abierta) return;
    est.meta = est.giro = inicio.giro + dx * 0.0095;
    pedir();
  });
  addEventListener("pointerup", (e) => {
    if (inicio && !inicio.arrastro) {
      const info = debajo(e);
      // con las puertas cerradas, los casilleros de adentro no se tocan
      if (info && (info.puerta ? !est.abierta : est.abierta)) alTocar(info);
    }
    inicio = null;
  });
  addEventListener("pointercancel", () => (inicio = null));

  // los números y palabras se vuelven a dibujar cuando carga la letra
  document.fonts?.load("700 30px Gaegu").then(() => {
    casa.traverse((o) => {
      const t = o.userData.pintar && o.material.map;
      if (t) t.needsUpdate = true;
    });
    pedir();
  });

  medir();

  const PASO = Math.PI / 2, SESGO = 0.45;
  return {
    abrir(si) {
      est.abierta = si;
      const vuelta = Math.round(est.meta / (2 * Math.PI)) * 2 * Math.PI;
      est.meta = si ? vuelta : vuelta - 0.5;
      medir();
      pedir();
    },
    // flechas: de pared en pared, siempre en diagonal
    girar(sentido) {
      est.meta = (Math.round((est.meta + SESGO) / PASO) + sentido) * PASO - SESGO;
      pedir();
    },
    ventana(dia, estado, toca) {
      const o = vents[dia];
      Object.assign(o, { estado, toca });
      const relleno = estado === "abierta" ? C.bosque : toca ? C.amarillo : C.salvia;
      o.cara.material.color.setHex(relleno);
      o.borde.material.color.setHex(estado === "abierta" ? C.amarillo : C.bosque);
      o.nums[0].visible = estado !== "abierta";
      o.nums[1].visible = estado === "abierta";
      pedir();
    },
    adorno(id, cerrado, toca) {
      const o = ados[id];
      o.toca = toca;
      o.tapa.material.color.copy(o.color).lerp(new T.Color(C.salvia), cerrado ? 0.45 : 0);
      pedir();
    },
    temblar(clave) {
      const o = vents[clave] || ados[clave];
      temblores.set(o, performance.now());
      pedir();
    },
  };
}
