/* Gráficos SVG dibujados al ancho real del contenedor. Reciben datos listos y no guardan nada. */
const GRAF = (() => {
  const H = 190, B = 24, T = 22, nf = (x, d = 0) => Number(x || 0).toLocaleString('es-CL', { maximumFractionDigits: d });
  const zona = (x, w, gx, gy, t) => `<rect class="zona" x="${x}" y="0" width="${Math.max(1, w)}" height="${H}" data-gx="${gx}" data-gy="${gy}" data-gt="${t}"/>`;
  const marco = (el, W, t, dentro) => { el.innerHTML = `<svg viewBox="0 0 ${W} ${H}" height="${H}" role="img" aria-label="${t}">${dentro}</svg>`; };
  /* d: [{ v, e: etiqueta bajo la barra, t: texto al tocar }] */
  function barras(el, { d, meta, titulo }) {
    const W = el.clientWidth; if (!W || !d.length) return;
    const mx = Math.max((meta || 1) * 1.15, ...d.map(x => x.v)), y = v => T + (H - T - B) * (1 - v / mx), an = (W - 48) / d.length, w = Math.min(34, Math.max(3, an * .62)), r = Math.min(4, w / 2), y0 = H - B;
    marco(el, W, titulo, d.map((x, i) => { const cx = an * i + an / 2, y1 = x.v ? Math.min(y0 - 4, y(x.v)) : y0 - 4; return `<path class="bar ${x.v ? '' : 'v'}" d="M${cx - w / 2} ${y0}V${y1 + r}q0-${r} ${r}-${r}H${cx + w / 2 - r}q${r} 0 ${r} ${r}V${y0}Z"/>${x.e ? `<text x="${cx < 22 && x.e.length > 3 ? 0 : cx}" y="${H - 5}" text-anchor="${cx < 22 && x.e.length > 3 ? 'start' : 'middle'}">${x.e}</text>` : ''}`; }).join('')
      + (meta ? `<line class="meta" x1="0" x2="${W - 48}" y1="${y(meta)}" y2="${y(meta)}"/><text x="${W}" y="${y(meta) + 5}" text-anchor="end" style="fill:var(--ink)">${nf(meta)}</text>` : '')
      + d.map((x, i) => zona(an * i, an, an * i + an / 2, x.v ? y(x.v) - 6 : y0 - 10, x.t)).join(''));
  }
  /* d: [{ x: 0 a 1, v, t }] en orden; meta dibuja una línea punteada */
  function linea(el, { d, meta, u = '', titulo, desde, hasta, puntos = true }) {
    const W = el.clientWidth; if (!W || !d.length) return;
    const v = d.map(q => q.v).concat(meta || []), a = Math.min(...v), z = Math.max(...v), m = Math.max(1, (z - a) * .16), der = meta ? 56 : 8, X = q => 8 + (W - 8 - der) * q.x, y = k => T + (H - T - B) * (1 - (k - a + m) / (z - a + 2 * m)), f = d[d.length - 1], n = d.length;
    marco(el, W, titulo, (meta ? `<line class="meta" x1="0" x2="${W - der}" y1="${y(meta)}" y2="${y(meta)}"/><text x="${W}" y="${y(meta) + 5}" text-anchor="end" style="fill:var(--ink)">${nf(meta, 1)}${u}</text>` : '')
      + `<path class="lin" d="M${d.map(q => `${X(q).toFixed(1)} ${y(q.v).toFixed(1)}`).join('L')}"/>${d.map((q, i) => puntos && n < 40 || i === 0 || i === n - 1 ? `<circle class="pt" cx="${X(q)}" cy="${y(q.v)}" r="5"/>` : '').join('')}`
      + `<text x="4" y="${y(d[0].v) - 11}">${nf(d[0].v, 1)}</text>${n > 1 && Math.abs(y(f.v) - y(meta ?? -1e4)) > 16 ? `<text x="${Math.min(W, X(f) + 6)}" y="${y(f.v) - 11}" text-anchor="end" style="fill:var(--ink)">${nf(f.v, 1)}${u}</text>` : ''}<text x="0" y="${H - 5}">${desde}</text>${n > 1 ? `<text x="${Math.max(X(f), W * .6)}" y="${H - 5}" text-anchor="end">${hasta}</text>` : ''}`
      + d.map((q, i) => { const i0 = i ? (X(d[i - 1]) + X(q)) / 2 : 0, i1 = i < n - 1 ? (X(q) + X(d[i + 1])) / 2 : W; return zona(i0, i1 - i0, X(q), y(q.v) - 10, q.t); }).join(''));
  }
  return { barras, linea };
})();
