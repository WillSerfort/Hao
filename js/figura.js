/* Persona articulada en SVG. Cada ejercicio da dos o más posturas y aquí se dibujan y se animan.
   Lienzo 240 x 200, piso en y = 186. Vista lateral (mira a la derecha) o frontal ("f").
   Postura lateral:  h cadera [x,y] · t inclinación del torso en grados (0 = derecho, + = hacia adelante)
     brazo:  arm [ángulo brazo, ángulo antebrazo] · m mano [x,y] absoluta · mr mano relativa al hombro
     pierna: leg [ángulo muslo, ángulo pierna] · p tobillo [x,y]      (sufijo 2 = lado lejano)
     e / k: lado hacia el que dobla codo / rodilla · fa: ángulo del pie · hd: giro de la cabeza
   Ángulos: 0 = derecha, 90 = abajo, -90 = arriba. */
const FIG = (() => {
  const L = { torso: 46, brazo: 25, ante: 24, muslo: 38, pierna: 37 }, R = Math.PI / 180, f1 = x => Math.round(x * 10) / 10;
  const PIELES = [['#f2bf98', '#d99e76'], ['#c98a5e', '#a96f47'], ['#8a5534', '#6f4126'], ['#e6a87c', '#c98a5f']];
  const PELOS = ['#3a1d14', '#1f1512', '#241711', '#7a3d1c'];
  const POLERAS = [['#0f7fa6', '#0a6280'], ['#ffcf33', '#d9a91c'], ['#2f9e67', '#237a4f'], ['#6b4bb0', '#523889']];

  const ln = (x1, y1, x2, y2, w, c) => `<line x1="${f1(x1)}" y1="${f1(y1)}" x2="${f1(x2)}" y2="${f1(y2)}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`;
  const rc = (x, y, w, h, r, c) => `<rect x="${f1(x)}" y="${f1(y)}" width="${f1(w)}" height="${f1(h)}" rx="${r}" fill="${c}"/>`;
  const ci = (x, y, r, c, ex = '') => `<circle cx="${f1(x)}" cy="${f1(y)}" r="${r}" fill="${c}" ${ex}/>`;
  const S = 'var(--fig-acero)', S2 = 'var(--fig-acero2)', P = 'var(--fig-cojin)', N = 'var(--fig-negro)', A = 'var(--fig-acento)';
  const kit = {
    ln, rc, ci, S, S2, P, N, A,
    tubo: (x1, y1, x2, y2, w = 6) => ln(x1, y1, x2, y2, w, S),
    cojin: (x1, y1, x2, y2, w = 10) => ln(x1, y1, x2, y2, w, P),
    cable: (x1, y1, x2, y2) => ln(x1, y1, x2, y2, 1.8, N),
    torre: (x, y, sube = 0) => rc(x, y, 30, 186 - y, 4, S) + rc(x + 4, y + 6, 22, 174 - y, 2, 'var(--fig-fondo)') +
      [0, 1, 2, 3, 4, 5].map(i => rc(x + 6, 132 + i * 8 - (i < 3 ? sube * 26 : 0), 18, 6.5, 1.5, i < 3 ? A : N)).join(''),
    mancuerna: (x, y, a = 0) => `<g transform="translate(${f1(x)} ${f1(y)}) rotate(${a})">${ln(-9, 0, 9, 0, 3.4, S2)}${rc(-13, -6, 7, 12, 2, N)}${rc(6, -6, 7, 12, 2, N)}</g>`,
    disco: (x, y, r = 17) => ci(x, y, r, N) + ci(x, y, r - 5, 'none', `stroke="${A}" stroke-width="2"`) + ci(x, y, 3.4, S),
    polea: (x, y) => ci(x, y, 6, S2) + ci(x, y, 2, 'var(--fig-fondo)'),
    mochila: (x, y) => `<g transform="translate(${f1(x)} ${f1(y)})">${rc(-11, 0, 22, 27, 7, A)}${rc(-7, 12, 14, 11, 3, N)}<path d="M-6 1Q0-8 6 1" fill="none" stroke="${N}" stroke-width="3"/></g>`,
    silla: (x, y, w = 38) => rc(x, y, w, 7, 3, P) + ln(x + 4, y + 6, x + 2, 185, 4, S2) + ln(x + w - 4, y + 6, x + w - 2, 185, 4, S2),
    banco: (x, y, w) => rc(x, y, w, 9, 4, P) + ln(x + 12, y + 9, x + 12, 185, 6, S) + ln(x + w - 12, y + 9, x + w - 12, 185, 6, S) + ln(x + 2, 185, x + 22, 185, 5, S2) + ln(x + w - 22, 185, x + w - 2, 185, 5, S2),
    colchoneta: (x, w) => rc(x, 182, w, 5, 2.5, 'var(--fig-mat)'),
  };

  function ik(ax, ay, bx, by, l1, l2, dir) {
    let dx = bx - ax, dy = by - ay, d = Math.hypot(dx, dy) || 0.01;
    const m = l1 + l2 - 0.2; if (d > m) { bx = ax + dx / d * m; by = ay + dy / d * m; d = m; }
    if (d < Math.abs(l1 - l2) + 2) d = Math.abs(l1 - l2) + 2;
    const a = Math.acos(Math.max(-1, Math.min(1, (l1 * l1 + d * d - l2 * l2) / (2 * l1 * d)))), b = Math.atan2(dy, dx) + dir * a;
    return [[ax + l1 * Math.cos(b), ay + l1 * Math.sin(b)], [bx, by]];
  }
  const fk = (ax, ay, [u, v], l1, l2) => { const x = ax + l1 * Math.cos(u * R), y = ay + l1 * Math.sin(u * R); return [[x, y], [x + l2 * Math.cos(v * R), y + l2 * Math.sin(v * R)]]; };

  function mezcla(a, b, t) {
    const o = { ...a };
    for (const k in b) { const x = a[k], y = b[k]; if (x === undefined) { o[k] = y; continue; } o[k] = Array.isArray(y) ? y.map((v, i) => x[i] + (v - x[i]) * t) : typeof y === 'number' ? x + (y - x) * t : y; }
    return o;
  }
  const suave = t => t * t * (3 - 2 * t);
  /* u = fase 0..1 del ciclo completo (ida y vuelta) */
  function postura(fig, u) {
    if (fig.cyc) return { P: fig.cyc(u), t: u };
    const K = fig.k, n = K.length - 1, w = u < 0.5 ? u * 2 : 2 - u * 2;
    const q = Math.max(0, Math.min(1, (w - 0.08) / 0.84)) * n, i = Math.min(n - 1, Math.floor(q)), t = suave(q - i);
    return { P: mezcla(K[i], K[i + 1], t), t: (i + t) / n };
  }

  function lateral(p, c) {
    const t = (p.t || 0) * R, [hx, hy] = p.h, sx = hx + L.torso * Math.sin(t), sy = hy - L.torso * Math.cos(t), J = { h: p.h, sh: [sx, sy] };
    const brazo = s => p['arm' + s] ? fk(sx, sy, p['arm' + s], L.brazo, L.ante) : (p['m' + s] || p['mr' + s]) ? (([x, y]) => ik(sx, sy, x, y, L.brazo, L.ante, p.e ?? 1))(p['m' + s] || [sx + p['mr' + s][0], sy + p['mr' + s][1]]) : null;
    const pierna = s => p['leg' + s] ? fk(hx, hy, p['leg' + s], L.muslo, L.pierna) : p['p' + s] ? ik(hx, hy, p['p' + s][0], p['p' + s][1], L.muslo, L.pierna, p.k ?? -1) : null;
    const a1 = brazo(''), l1 = pierna(''), a2 = brazo('2') || a1.map(([x, y]) => [x + 3, y - 1]), l2 = pierna('2') || l1.map(([x, y]) => [x + 4, y - 1]);
    Object.assign(J, { el: a1[0], m: a1[1], m2: a2[1], kn: l1[0], p: l1[1], kn2: l2[0], p2: l2[1] });
    const pieA = s => p['fa' + s] !== undefined ? p['fa' + s] : s === '2' && p.fa !== undefined && !p.p2 && !p.leg2 ? p.fa : 0;
    const dPierna = (l, s, sk, sh) => { const [k, q] = l, fa = pieA(s) * R;
      return ln(k[0], k[1], q[0], q[1], 11, sk) + ln(hx, hy, k[0], k[1], 15, sk) + ln(hx, hy, hx + (k[0] - hx) * .62, hy + (k[1] - hy) * .62, 18, sh) +
        ln(q[0], q[1] + 1, q[0] + 12 * Math.cos(fa), q[1] + 1 + 12 * Math.sin(fa), 9, s ? '#d9d3d0' : '#fff') + ln(q[0] - 2, q[1] + 5, q[0] + 13 * Math.cos(fa) - Math.sin(fa) * 4, q[1] + 1 + 13 * Math.sin(fa) + Math.cos(fa) * 4, 2.6, A); };
    const dBrazo = (a, sk, po) => { const [e, m] = a; return ln(sx, sy, e[0], e[1], 9.5, sk) + ln(e[0], e[1], m[0], m[1], 8, sk) + ln(sx, sy, sx + (e[0] - sx) * .5, sy + (e[1] - sy) * .5, 12, po) + ci(m[0], m[1], 5, sk); };
    const g = (p.t || 0) + (p.hd || 0), hc = [sx + 21 * Math.sin(g * R) + 2 * Math.cos(g * R), sy - 21 * Math.cos(g * R) + 2 * Math.sin(g * R)];
    J.hc = hc;
    const cabeza = ln(sx, sy, hc[0], hc[1], 8, c.piel[1]) + `<g transform="translate(${f1(hc[0])} ${f1(hc[1])}) rotate(${f1(g)})">${c.mono ? ci(-12, -5, 5.5, c.pelo) : ''}<ellipse rx="10.5" ry="12" fill="${c.piel[0]}"/>${ci(10.5, 2, 2.2, c.piel[0])}<path d="M10.5-4.500C8-13-6-16.500-11-7C-13.500-1-11 6-7.500 8.500C-6 3-5.500-1-3-3.500C2-2.500 7-3 10.500-4.500Z" fill="${c.pelo}"/>${ci(5.5, .5, 1.3, '#2a0f0b')}${ci(-3.6, 2, 2.4, c.piel[1])}</g>`;
    const mid = [hx + (sx - hx) * .5, hy + (sy - hy) * .5];
    const torso = ln(hx, hy, mid[0], mid[1], 19, c.pol[0]) + ln(mid[0], mid[1], sx, sy, 22, c.pol[0]) + ln(hx, hy, hx + (sx - hx) * .1, hy + (sy - hy) * .1, 19, c.sh[0]);
    return { J, atras: dPierna(l2, '2', c.piel[1], c.sh[1]) + dBrazo(a2, c.piel[1], c.pol[1]), medio: torso + cabeza + dPierna(l1, '', c.piel[0], c.sh[0]), adelante: dBrazo(a1, c.piel[0], c.pol[0]) };
  }

  function frontal(p, c) {
    const cx = 120, hy = p.h, sy = hy - L.torso, J = { sh: [cx, sy], h: [cx, hy] }, sw = 18, hw = 8;
    const lado = s => {
      const sx = cx + s * sw, lx = cx + s * hw, esp = ([u, v]) => s > 0 ? [u, v] : [180 - u, 180 - v];
      const a = p.arm ? fk(sx, sy + 3, esp(p.arm), L.brazo, L.ante) : ik(sx, sy + 3, cx + s * p.m[0], p.m[1], L.brazo, L.ante, s * (p.e ?? 1));
      const l = ik(lx, hy, cx + s * p.p[0], p.p[1], L.muslo, L.pierna, -s * (p.k ?? 1));
      return { a, l, sx, lx, s };
    };
    const D = lado(1), I = lado(-1); J.m = D.a[1]; J.m2 = I.a[1]; J.el = D.a[0]; J.el2 = I.a[0]; J.p = D.l[1]; J.p2 = I.l[1];
    const pier = o => { const [k, q] = o.l; return ln(k[0], k[1], q[0], q[1], 11, c.piel[0]) + ln(o.lx, hy, k[0], k[1], 15, c.piel[0]) + ln(o.lx, hy, o.lx + (k[0] - o.lx) * .6, hy + (k[1] - hy) * .6, 18, c.sh[0]) + ln(q[0], q[1] + 1, q[0] + o.s * 5, q[1] + 2, 10, '#fff') + ln(q[0] - o.s * 2, q[1] + 6, q[0] + o.s * 7, q[1] + 6, 2.6, A); };
    const braz = o => { const [e, m] = o.a; return ln(o.sx, sy + 3, e[0], e[1], 9.5, c.piel[0]) + ln(e[0], e[1], m[0], m[1], 8, c.piel[0]) + ln(o.sx, sy + 3, o.sx + (e[0] - o.sx) * .5, sy + 3 + (e[1] - sy - 3) * .5, 12, c.pol[0]) + ci(m[0], m[1], 5, c.piel[0]); };
    const torso = `<path d="M${cx - 21} ${sy + 1}Q${cx} ${sy - 7} ${cx + 21} ${sy + 1}L${cx + 15} ${hy + 2}Q${cx} ${hy + 7} ${cx - 15} ${hy + 2}Z" fill="${c.pol[0]}"/>` + rc(cx - 16, hy - 5, 32, 10, 5, c.sh[0]);
    const cy = sy - 21, cab = ln(cx, sy - 2, cx, cy, 9, c.piel[1]) + (c.mono ? ci(cx, cy - 14, 6, c.pelo) : '') + `<ellipse cx="${cx}" cy="${f1(cy)}" rx="10.5" ry="12" fill="${c.piel[0]}"/><path d="M${cx - 11} ${f1(cy)}C${cx - 13} ${f1(cy - 17)} ${cx + 13} ${f1(cy - 17)} ${cx + 11} ${f1(cy)}C${cx + 7} ${f1(cy - 7)} ${cx - 2} ${f1(cy - 5)} ${cx - 11} ${f1(cy)}Z" fill="${c.pelo}"/>` + ci(cx - 4, cy + 1.5, 1.3, '#2a0f0b') + ci(cx + 4, cy + 1.5, 1.3, '#2a0f0b') + `<path d="M${cx - 3.5} ${f1(cy + 6)}q3.500 2.500 7 0" fill="none" stroke="#2a0f0b" stroke-width="1.200" stroke-linecap="round"/>`;
    return { J, atras: '', medio: pier(I) + pier(D) + torso + cab, adelante: braz(I) + braz(D) };
  }

  const hash = s => [...s].reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 7);
  function dentro(e, u) {
    const h = hash(e.id), i = h % 4, c = { piel: PIELES[i], pelo: PELOS[i], pol: POLERAS[(h >>> 3) % 4], sh: ['#3b1a22', '#29111a'], mono: (h >>> 5) % 2 === 1, ...(e.fig.c || {}) };
    const { P, t } = postura(e.fig, u), o = (e.fig.v === 'f' ? frontal : lateral)(P, c), J = o.J;
    const at = e.fig.atras ? e.fig.atras(kit, J, t) : '', me = e.fig.medio ? e.fig.medio(kit, J, t) : '', ad = e.fig.adelante ? e.fig.adelante(kit, J, t) : '';
    return `<ellipse cx="120" cy="188" rx="108" ry="6" fill="var(--fig-sombra)"/>${at}${o.atras}${me}${o.medio}${o.adelante}${ad}`;
  }
  const svg = (e, u = 0.22, cls = '') => `<svg class="fig ${cls}" viewBox="0 -12 240 208" role="img" aria-label="${e.n}" data-fig="${e.id}">${dentro(e, u)}</svg>`;

  /* Animación: una sola rAF para todas las figuras marcadas con .viva que estén en el documento. */
  const quieto = typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches;
  let raf = 0;
  function anima(buscar) {
    cancelAnimationFrame(raf);
    if (quieto) return;
    let ult = 0;
    const paso = ts => {
      const v = document.querySelectorAll('svg.fig.viva');
      if (!v.length) { raf = 0; return; }
      if (ts - ult > 30 && !document.hidden) { ult = ts; v.forEach(s => { const e = buscar(s.dataset.fig); if (e) s.innerHTML = dentro(e, (ts / (e.fig.dur || 3200)) % 1); }); }
      raf = requestAnimationFrame(paso);
    };
    raf = requestAnimationFrame(paso);
  }
  return { svg, dentro, anima, kit };
})();
if (typeof module !== 'undefined') module.exports = FIG;
