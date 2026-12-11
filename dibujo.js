/* Ayudas para que todo se vea trazado a mano. */
function azarFijo(semilla) {
  let a = semilla * 9973 + 17;
  return () => ((a = (a * 48271) % 2147483647) / 2147483647) * 2 - 1;
}

// contorno de rectángulo con pulso irregular
function trazoRect(w, h, r, j) {
  const m = 3;
  const esquinas = [[m, m], [w - m, m], [w - m, h - m], [m, h - m]].map(([x, y]) => [x + r() * j, y + r() * j]);
  let d = `M${esquinas[0].join(" ")}`;
  for (let i = 0; i < 4; i++) {
    const [x1, y1] = esquinas[i], [x2, y2] = esquinas[(i + 1) % 4];
    const n = Math.max(1, Math.round(Math.hypot(x2 - x1, y2 - y1) / 90));
    for (let k = 1; k <= n; k++) {
      const fin = k === n;
      const x = x1 + (x2 - x1) * k / n + (fin ? 0 : r() * j), y = y1 + (y2 - y1) * k / n + (fin ? 0 : r() * j);
      const cx = x1 + (x2 - x1) * (k - 0.5) / n + r() * j * 1.8, cy = y1 + (y2 - y1) * (k - 0.5) / n + r() * j * 1.8;
      d += `Q${cx} ${cy} ${x} ${y}`;
    }
  }
  return d + "Z";
}

// dibuja un marco de dos pasadas detrás del elemento
let semillaMarco = 1;
function enmarcar(el, w, h, { fondo = "#FBFBF4", linea = "#174C38", grosor = 2.6, pulso = 2.2 } = {}) {
  const s = semillaMarco++;
  el.classList.add("enmarcado");
  el.insertAdjacentHTML("afterbegin",
    `<svg class="boceto" viewBox="0 0 ${w} ${h}" preserveAspectRatio="none" aria-hidden="true">
       <path d="${trazoRect(w, h, azarFijo(s), pulso)}" fill="${fondo}" stroke="${linea}" stroke-width="${grosor}" vector-effect="non-scaling-stroke" stroke-linecap="round"/>
       <path d="${trazoRect(w, h, azarFijo(s + 50), pulso * 1.5)}" fill="none" stroke="${linea}" stroke-width="1.1" opacity=".6" vector-effect="non-scaling-stroke"/>
     </svg>`);
  return el;
}

// garabatos que saltan al abrir algo
const GARABATOS = [
  '<path d="M20 4L24 15L36 16L27 24L30 36L20 29L10 36L13 24L4 16L16 15Z" fill="#F4D98B"/>',
  '<path d="M20 34C6 24 3 15 8 9C13 4 19 8 20 13C22 7 29 4 33 9C38 16 33 25 20 34Z" fill="none"/>',
  '<path d="M20 4Q22 18 36 20Q22 22 20 36Q18 22 4 20Q18 18 20 4Z" fill="#F4D98B"/>',
  '<path d="M20 5V35M7 12L33 28M33 12L7 28M16 7L20 11L24 7M16 33L20 29L24 33" fill="none"/>',
  '<path d="M20 4L30 17H25L35 29H23V36H17V29H5L15 17H10Z" fill="#A8C6A0"/>',
  '<path d="M6 26Q10 6 22 12Q30 18 20 22Q12 22 18 14Q28 4 35 18" fill="none"/>',
];
const svgGarabato = (i) =>
  `<svg viewBox="0 0 40 40"><g stroke="#174C38" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" filter="url(#crayon)">${GARABATOS[i % GARABATOS.length]}</g></svg>`;
