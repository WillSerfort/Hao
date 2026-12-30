/* Dibujo de cada receta a partir de sus ingredientes: mismo dato que suma las calorías. */
const PLATO = (() => {
  const al = s => { let h = [...s].reduce((a, c) => (a * 33 + c.charCodeAt(0)) >>> 0, 11); return () => ((h = (h * 1664525 + 1013904223) >>> 0) / 4294967296); };
  const sombra = 'rgba(42,15,11,.16)', luz = 'rgba(255,255,255,.4)';
  const F = {
    grano: (c, r) => `<path d="M-32 8C-36-14-14-28 6-25C28-23 38-6 30 10C22 25-24 26-32 8Z" fill="${c}"/>` + Array.from({ length: 20 }, () => { const a = r() * 6.28, d = Math.sqrt(r()) * 23; return `<ellipse cx="${(Math.cos(a) * d * 1.12).toFixed(1)}" cy="${(Math.sin(a) * d * .82).toFixed(1)}" rx="4.200" ry="2.400" transform="rotate(${(r() * 180) | 0} ${(Math.cos(a) * d * 1.12).toFixed(1)} ${(Math.sin(a) * d * .82).toFixed(1)})" fill="${r() > .5 ? luz : sombra}"/>`; }).join(''),
    hoja: (c, r) => [-60, -20, 25, 70, 120, 200].map(a => `<g transform="rotate(${a + r() * 20}) translate(8 0)"><path d="M0 0C8-16 26-14 32 0C26 14 8 16 0 0Z" fill="${c}"/><path d="M2 0H27" stroke="${luz}" stroke-width="2"/></g>`).join(''),
    filete: c => `<path d="M-37 4C-40-16-16-24 8-20C32-17 42-4 36 9C28 24-30 24-37 4Z" fill="${c}"/><path d="M-20-12L-10 14M-2-16L8 15M16-14L25 11" stroke="${sombra}" stroke-width="5" stroke-linecap="round"/><path d="M-30-4C-24-14-6-17 8-15" stroke="${luz}" stroke-width="3" fill="none" stroke-linecap="round"/>`,
    huevo: () => `<path d="M-30 2C-34-18-10-29 8-24C28-21 34-2 25 12C15 28-26 25-30 2Z" fill="#fffdf6"/><path d="M-30 2C-26 24 15 28 25 12C16 20-18 22-30 2Z" fill="${sombra}" opacity=".5"/><circle cx="-1" cy="-2" r="12" fill="#ffb91f"/><circle cx="-5" cy="-6" r="3.200" fill="${luz}"/>`,
    rodaja: c => [[-18, 4], [2, -8], [20, 7]].map(([x, y]) => `<circle cx="${x}" cy="${y + 2}" r="17" fill="${sombra}"/><circle cx="${x}" cy="${y}" r="17" fill="${c}"/><circle cx="${x}" cy="${y}" r="11.500" fill="${luz}"/><circle cx="${x}" cy="${y}" r="3" fill="${c}"/>`).join(''),
    cubo: (c, r) => [[-20, -4], [2, -14], [20, 0], [-6, 10], [12, 16], [-24, 16]].map(([x, y]) => `<g transform="translate(${x} ${y}) rotate(${(r() * 80) | 0})"><rect x="-9" y="-9" width="18" height="18" rx="4" fill="${c}"/><rect x="-9" y="3" width="18" height="6" rx="3" fill="${sombra}"/></g>`).join(''),
    fideo: c => `<ellipse rx="37" ry="27" fill="${c}"/>` + [30, 23, 16, 9].map((x, i) => `<ellipse cx="${i % 2 ? 3 : -2}" rx="${x}" ry="${x * .7}" fill="none" stroke="${i % 2 ? sombra : luz}" stroke-width="3.500"/>`).join(''),
    pan: c => `<path d="M-36 12C-40-16-22-26 0-26C24-26 40-14 36 12C35 20-35 20-36 12Z" fill="${c}"/><path d="M-36 12C-35 20 35 20 36 12C36 4-36 4-36 12Z" fill="${sombra}"/><path d="M-18-14L-12-4M0-17L4-6M18-14L22-4" stroke="${luz}" stroke-width="4" stroke-linecap="round"/>`,
    salsa: c => `<path d="M-26 2C-28-14-8-19 8-15C26-13 30 2 20 11C8 20-22 17-26 2Z" fill="${c}"/><path d="M-14-6C-8-11 2-11 8-9" stroke="${luz}" stroke-width="3" fill="none" stroke-linecap="round"/>`,
  };
  const FONDOS = ['#c8371f', '#ffcf33', '#0f7fa6', '#f3a48c'];
  const color = i => i.a.color || ['#e8b073', '#7fbf4d', '#e8412c', '#f3d67a'][i.a.n.length % 4];
  const forma = i => i.a.forma || ['cubo', 'hoja', 'rodaja', 'grano'][i.a.n.length % 4];

  /* Solo el plato, centrado en 0,0 y con radio 92 */
  function solo(r) {
    const rnd = al(r.id), liquido = /sopa|crema|guiso|avena|curry|yogur|porotos|cazuela/i.test(r.n);
    const it = r.ing.filter(i => i.gr >= 15).sort((a, b) => b.gr - a.gr), base = liquido ? it[0] : null;
    const v = it.filter(i => i !== base && !(forma(i) === 'salsa' && i.gr > 90)).slice(0, 5), n = v.length;
    const pos = n === 1 ? [[0, 0]] : n === 2 ? [[-30, -4], [32, 8]] : v.map((_, i) => { const a = -2.3 + i * 6.283 / n; return [Math.cos(a) * 36, Math.sin(a) * 34]; });
    return `<circle cy="5" r="92" fill="${sombra}"/><circle r="92" fill="#fff"/><circle r="74" fill="${base ? color(base) : '#f7efec'}"/><circle r="74" fill="none" stroke="${sombra}" stroke-width="2"/>` +
      v.map((i, k) => `<g transform="translate(${pos[k][0].toFixed(1)} ${pos[k][1].toFixed(1)}) scale(${n < 3 ? 1.15 : 0.96})">${(F[forma(i)] || F.cubo)(color(i), rnd)}</g>`).join('');
  }
  function vaso(r) {
    const c = color(r.ing.filter(i => forma(i) !== 'salsa')[0] || r.ing[0]);
    return `<ellipse cy="86" rx="52" ry="9" fill="${sombra}"/><path d="M-44-70H44L33 84Q0 92-33 84Z" fill="rgba(255,255,255,.55)"/><path d="M-40-46H40L31 80Q0 87-31 80Z" fill="${c}"/><ellipse cy="-46" rx="40" ry="8" fill="${luz}"/><path d="M10-52L30-104" stroke="#fff" stroke-width="7" stroke-linecap="round"/><path d="M-28-34L-21 62" stroke="${luz}" stroke-width="6" stroke-linecap="round"/>`;
  }
  function svg(r, cls = '') {
    const h = [...r.id].reduce((a, c) => a + c.charCodeAt(0), 0), f = FONDOS[h % 4], bat = /batido|licuado|smoothie/i.test(r.n);
    return `<svg class="plato ${cls}" viewBox="0 0 300 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="300" height="200" fill="${f}"/><path d="M0 150C80 120 190 190 300 140V200H0Z" fill="rgba(42,15,11,.1)"/><g transform="translate(150 102) scale(${bat ? .92 : 1.02})">${bat ? vaso(r) : solo(r)}</g></svg>`;
  }
  return { svg, solo };
})();
