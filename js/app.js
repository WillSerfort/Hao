{
const $ = s => document.querySelector(s), app = $('#app'), hoja = $('#hoja'), avisoEl = $('#aviso');
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const nf = (x, d = 0) => Number(x || 0).toLocaleString('es-CL', { minimumFractionDigits: 0, maximumFractionDigits: d });
const lt = ml => nf(ml / 1000, 2), uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
const reloj = s => { s = Math.max(0, Math.round(s)); const h = Math.floor(s / 3600), m = Math.floor(s % 3600 / 60), x = String(s % 60).padStart(2, '0'); return h ? `${h}:${String(m).padStart(2, '0')}:${x}` : `${m}:${x}`; };
const IC = {
  hoy: '<path d="M4 11L12 4l8 7v8a1 1 0 0 1-1 1h-4v-6H9v6H5a1 1 0 0 1-1-1z"/>', comidas: '<path d="M7 3v7M4 3v4a3 3 0 0 0 6 0V3M7 10v11M17 21v-7M17 14c-3 0-3-11 0-11z"/>', gimnasio: '<path d="M7 7v10M17 7v10M4 9v6M20 9v6M7 12h10"/>', progreso: '<path d="M4 20h16M7 20v-6M12 20V6M17 20v-9"/>',
  foto: '<path d="M4 8h3l2-3h6l2 3h3a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1z"/><circle cx="12" cy="13" r="3.500"/>', galeria: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 16l5-5 5 5 3-3 5 5"/><circle cx="16" cy="9" r="1.500"/>', lupa: '<circle cx="11" cy="11" r="6"/><path d="M20 20l-4.500-4.500"/>', lapiz: '<path d="M4 20l1-4L16 5l3 3L8 19z"/>',
  izq: '<path d="M15 5l-7 7 7 7"/>', der: '<path d="M9 5l7 7-7 7"/>', abajo: '<path d="M5 9l7 7 7-7"/>', x: '<path d="M6 6l12 12M18 6L6 18"/>', ok: '<path d="M5 13l4 4L19 7"/>', mas: '<path d="M12 5v14M5 12h14"/>', persona: '<circle cx="12" cy="8" r="4"/><path d="M4 20c1-4 4-6 8-6s7 2 8 6"/>', giro: '<path d="M4 12a8 8 0 0 1 14-5l2 2M20 4v5h-5M20 12a8 8 0 0 1-14 5l-2-2M4 20v-5h5"/>', pausa: '<path d="M8 5v14M16 5v14"/>', play: '<path d="M7 5l12 7-12 7z"/>', basura: '<path d="M5 7h14M9 7V4h6v3M7 7l1 13h8l1-13"/>', estrella: '<path d="M12 3.500l2.600 5.500 6 .8-4.400 4.200 1.100 6-5.300-2.900L6.700 20l1.100-6L3.400 9.800l6-.8z"/>', etiqueta: '<path d="M4 5v14M8 5v14M11 5v14M15 5v14M20 5v14"/>', correr: '<circle cx="15" cy="4.500" r="1.800"/><path d="M7 10l4-2.500 4 2 1 3 3 1M13 9l-2 5 4 3v5M11 14l-2 4H4"/>', subir: '<path d="M6 14l6-6 6 6"/>', bajar: '<path d="M6 10l6 6 6-6"/>', reloj: '<circle cx="12" cy="12" r="8"/><path d="M12 8v4l3 2"/>', chispa: '<path d="M12 3l2 6 6 2-6 2-2 6-2-6-6-2 6-2z"/>',
};
const ic = n => `<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">${IC[n]}</svg>`;
const CARRILES = `<svg class="carriles" viewBox="0 0 800 500" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${[0, 1, 2, 3, 4, 5].map(i => `<ellipse cx="690" cy="470" rx="${330 + i * 74}" ry="${250 + i * 66}"/>`).join('')}</svg>`;

const ALERGIAS = { gluten: 'Gluten o celiaquía', lacteos: 'Lactosa o lácteos', huevo: 'Huevo', mani: 'Maní', frutossecos: 'Frutos secos', pescado: 'Pescado', mariscos: 'Mariscos', soya: 'Soya', sesamo: 'Sésamo' };
const DIETAS = { omnivoro: ['Como de todo', 'Carnes, pescado, lácteos y plantas'], pescetariano: ['Pescetariano', 'Pescado sí, carnes no'], vegetariano: ['Vegetariano', 'Sin carnes ni pescado'], vegano: ['Vegano', 'Solo alimentos de origen vegetal'] };
const PULMON = { asma: 'Asma', epoc: 'EPOC o enfisema', pulmon: 'Otra enfermedad del pulmón' };
const SENALES = { ahogo: 'Me ahogo con poco esfuerzo', pecho: 'Dolor o presión en el pecho', desmayo: 'Mareos o desmayos' };
const SALUD = { diabetes: 'Diabetes', presion: 'Presión alta', colesterol: 'Colesterol alto', corazon: 'Problema al corazón', rinon: 'Problema de riñón', embarazo: 'Embarazo o lactancia', alimentaria: 'Trastorno alimentario, actual o pasado' };
const CONDICION = { ...PULMON, ...SALUD, ...SENALES };
const LESIONES = { rodilla: 'Rodillas', espalda: 'Espalda baja', hombro: 'Hombros', muneca: 'Muñecas' };
const GUSTOS = { pollo: 'Pollo', carne: 'Carne', pescado: 'Pescado', mariscos: 'Mariscos', huevos: 'Huevos', queso: 'Queso', legumbres: 'Legumbres', verduras: 'Verduras', pasta: 'Pasta', arroz: 'Arroz', ensaladas: 'Ensaladas', sopas: 'Sopas y guisos', frutas: 'Frutas', dulce: 'Algo dulce', picante: 'Picante', rapido: 'Rápido de hacer', casera: 'Comida casera', chilena: 'Chilena', mexicana: 'Mexicana', peruana: 'Peruana', colombiana: 'Colombiana', italiana: 'Italiana', asiatica: 'Asiática', mediterranea: 'Mediterránea', india: 'India' };
const NO_GUSTO = { pescetariano: ['pollo', 'carne'], vegetariano: ['pollo', 'carne', 'pescado', 'mariscos'], vegano: ['pollo', 'carne', 'pescado', 'mariscos', 'huevos', 'queso'] };

const U = { tab: 'hoy', dia: fechaISO(), hoyVisto: fechaISO(), giros: {}, paso: null, b: {}, pct: 0, filtroR: '', momR: '', zonaE: '', verSesion: false, fin: null, h: null, pl: null, per: 7, mes: '' };
let S = ALMACEN.sesion.lee(null);
const P = () => ALMACEN.uno('perfil', 'yo');
const M = () => metas(P());
const saludTx = p => [...(p.salud || []).map(s => CONDICION[s]), ...(p.lesiones || []).map(l => 'dolor o lesión: ' + LESIONES[l].toLowerCase()), ...(p.saludOtra ? [p.saludOtra] : []), ...(p.cuidado?.resp || []).map(x => `${x.q} ${x.r}`)];
const perfilIA = p => ({ ...p, alergias: (p.alergias || []).map(a => ALERGIAS[a]), gustos: (p.gustos || []).map(g => GUSTOS[g]), salud: saludTx(p), sinJuicio: (p.salud || []).includes('alimentaria') });
const comidasDe = d => ALMACEN.lista('comidas').filter(c => c.fecha === d).sort((a, b) => a.ts - b.ts);
const suma = l => l.reduce((s, c) => ({ kcal: s.kcal + c.kcal, p: s.p + c.p, c: s.c + c.c, g: s.g + c.g }), { kcal: 0, p: 0, c: 0, g: 0 });
const entrenos = () => ALMACEN.lista('entrenos').sort((a, b) => b.ts - a.ts);
const momentoAhora = () => { const h = new Date().getHours(); return h < 11 ? 'd' : h < 16 ? 'a' : h < 19 ? 's' : 'c'; };
const nombreDia = d => d === fechaISO() ? 'Hoy' : d === sumaDias(fechaISO(), -1) ? 'Ayer' : new Date(d + 'T12:00').toLocaleDateString('es', { weekday: 'short', day: 'numeric', month: 'short' });
const buscaEj = id => id === 'portada' ? PORTADA : EJ[id];

/* ---------- avisos y hoja ---------- */
let avT = 0, avF = null;
function aviso(t, boton, f) { clearTimeout(avT); avF = f; avisoEl.innerHTML = `<span>${esc(t)}</span>${boton ? `<button data-a="avisoBoton">${esc(boton)}</button>` : ''}`; avT = setTimeout(() => { avisoEl.textContent = ''; }, boton ? 6000 : 3200); }
function abre(t, f) { U.h = { t, f }; pintaHoja(); if (!hoja.open) hoja.showModal(); hoja.scrollTop = 0; }
function pintaHoja() { if (!U.h) return; const y = hoja.scrollTop; hoja.innerHTML = `<div class="cabh"><h2 id="hoja-t">${esc(U.h.t)}</h2><button class="red" data-a="cierra" aria-label="Cerrar">${ic('x')}</button></div><div class="cuerpo">${U.h.f()}</div>`; hoja.scrollTop = y; hoja.querySelectorAll('[data-graf]').forEach(g => roGraf.observe(g)); anima(); }
function cierra() { if (hoja.open) hoja.close(); }
hoja.addEventListener('close', () => { U.pl?.ctl?.abort(); U.rc?.abort(); U.h = null; U.pl = null; hoja.innerHTML = ''; anima(); });
hoja.addEventListener('click', e => { if (e.target === hoja) cierra(); });
const anima = () => FIG.anima(buscaEj);

/* ---------- portada ---------- */
const platoRec = id => PLATO.solo(RECETAS.find(r => r.id === id));
const PORTADA = { id: 'portada', n: 'Persona levantando una barra con dos platos de comida en lugar de discos', fig: { v: 'f', dur: 4200, c: { piel: ['#c98a5e', '#a96f47'], pelo: '#1f1512', pol: ['#ffcf33', '#d9a91c'], sh: ['#3b1a22', '#29111a'], mono: true },
  k: [{ h: 108, m: [37, 56], p: [26, 178], e: -1 }, { h: 105, m: [37, 16], p: [22, 178], e: 1 }],
  adelante: (K, J) => { const y = J.m[1]; return K.ln(-6, y, 246, y, 5, '#fff') + [[4, 'huevos_palta'], [236, 'pescado_ensalada']].map(([x, r]) => `<g transform="translate(${x} ${y.toFixed(1)}) scale(.46)">${U.pp?.[r] || ((U.pp ??= {})[r] = platoRec(r))}</g>`).join('') + K.ci(J.m[0], y, 6, '#c98a5e') + K.ci(J.m2[0], y, 6, '#c98a5e'); } } };
const vPortada = () => `<main class="portada pista">${CARRILES}<div class="dib"><svg class="fig viva" viewBox="-44 -40 328 240" role="img" aria-label="${PORTADA.n}" data-fig="portada">${FIG.dentro(PORTADA, .5)}</svg></div>
  <div class="cont txt"><h1>Plato y Pesa</h1><p>Saca una foto a tu plato, mira cuánto te queda por comer hoy y sigue una rutina hecha para ti.</p><div class="botonera"><button class="b am gr" data-a="empezar">Empezar</button></div><p class="peq">Son 8 preguntas cortas, unos dos minutos.</p></div></main>`;

/* ---------- preguntas ---------- */
const chips = (n, o, sel = []) => `<div class="chips">${Object.entries(o).map(([k, t]) => `<label class="chip"><input type="checkbox" name="${n}" value="${k}" ${sel.includes(k) ? 'checked' : ''}>${t}</label>`).join('')}</div>`;
const radio = (n, v, sel, t, d = '', fi = '') => `<label class="op"><input type="radio" name="${n}" value="${v}" ${sel == v ? 'checked' : ''}>${fi ? `<span class="fi">${FIG.svg(EJ[fi], .3)}</span>` : ''}<span class="cu"><b>${t}</b>${d}</span></label>`;
const medida = (id, t, u, v, a, b) => `<div class="grupo"><b id="l-${id}">${t}</b><div class="medida"><button type="button" class="red" data-a="paso1" data-id="${id}" data-d="-1" aria-label="Restar uno">−</button><label><input type="number" inputmode="decimal" step="any" id="${id}" name="${id}" value="${v}" aria-labelledby="l-${id}">${u}</label><button type="button" class="red" data-a="paso1" data-id="${id}" data-d="1" aria-label="Sumar uno">+</button></div><input type="range" id="${id}-r" min="${a}" max="${b}" value="${v}" data-rango="${id}" aria-labelledby="l-${id}"></div>`;
const formSalud = b => `<div class="grupo"><b>Pulmones y respiración</b>${chips('salud', PULMON, b.salud)}</div><div class="grupo"><b>Otras condiciones</b>${chips('salud', SALUD, b.salud)}</div><div class="grupo"><b>¿Te pasa algo de esto al moverte?</b>${chips('salud', SENALES, b.salud)}</div><div class="grupo"><b>Dolor o lesión</b><p class="mut peq">Quitamos de tu rutina los ejercicios que cargan esa zona.</p>${chips('lesiones', LESIONES, b.lesiones)}</div>
  <div class="campo"><label for="saludOtra">¿Tienes algo más?</label><textarea id="saludOtra" name="saludOtra" maxlength="400" placeholder="Por ejemplo: apnea del sueño, me operaron de la cadera">${esc(b.saludOtra || '')}</textarea><p class="mut peq">${IA.est.lista ? 'Claude lo lee para adaptar tu plan. También lo toma en cuenta cuando le pides una receta, una rutina o calcular un plato.' : 'Queda anotado en tu perfil. Sin Claude, la app no puede adaptar tu plan a lo que escribas aquí.'}</p></div>`;
const PASOS = [
  b => `<h1>¿Quién eres?</h1><div class="campo"><label for="nombre">Tu nombre</label><input type="text" id="nombre" name="nombre" maxlength="30" autocomplete="given-name" value="${esc(b.nombre || '')}" placeholder="Como quieres que te diga"></div>
    <div class="grupo"><b>Sexo biológico</b><p class="mut peq">Cambia la fórmula de calorías en reposo.</p><div class="chips">${[['h', 'Hombre'], ['m', 'Mujer'], ['x', 'Prefiero no decir']].map(([v, t]) => `<label class="chip"><input type="radio" name="sexo" value="${v}" ${b.sexo === v ? 'checked' : ''}>${t}</label>`).join('')}</div></div>${medida('edad', 'Edad', 'años', b.edad || 28, 13, 90)}`,
  b => `<h1>¿Cuánto mides y pesas?</h1>${medida('estatura', 'Estatura', 'cm', b.estatura || 168, 130, 210)}${medida('peso', 'Peso', 'kg', b.peso || 70, 35, 180)}`,
  b => `<h1>¿Qué quieres lograr?</h1><div class="ops">${Object.entries(OBJETIVOS).map(([k, o]) => radio('objetivo', k, b.objetivo, o.n, o.d, { grasa: 'caminadora', musculo: 'sentadilla_goblet', definir: 'laterales', mantener: 'marcha' }[k])).join('')}</div>${sinPesoMeta(b) ? '' : `<div class="campo"><label for="meta">¿A qué peso quieres llegar? <span class="mut peq">Opcional, en kilos</span></label><input type="number" step="any" inputmode="decimal" id="meta" name="meta" value="${b.meta || ''}" placeholder="Hoy pesas ${nf(b.peso, 1)} kg"><p class="mut peq">Como referencia general, para tu estatura va de ${pesoSano(b)[0]} a ${pesoSano(b)[1]} kg.</p></div>`}`,
  b => `<h1>¿Cómo es un día normal?</h1><div class="ops">${Object.entries(ACTIVIDADES).map(([k, o]) => radio('actividad', k, b.actividad, o.n, o.d)).join('')}</div>`,
  b => `<h1>¿Algo que debamos cuidar?</h1><p class="mut">Marca lo que tengas, o sigue si no tienes nada.</p>${formSalud(b)}${IA.est.lista ? `<button type="button" class="b anc" data-a="saIr">${ic('chispa')}Analizar con Claude</button>` : ''}<p class="nota">Esta app orienta, no reemplaza a tu médico ni a tu nutricionista.</p>`,
  b => `<h1>¿Cómo comes?</h1><div class="ops">${Object.entries(DIETAS).map(([k, [t, d]]) => radio('dieta', k, b.dieta || 'omnivoro', t, d)).join('')}</div><div class="grupo"><b>Alergias e intolerancias</b>${chips('alergias', ALERGIAS, b.alergias)}</div><div class="campo"><label for="noGusta">Alimentos que no comes o no te gustan</label><input type="text" id="noGusta" name="noGusta" maxlength="160" value="${esc(b.noGusta || '')}" placeholder="Por ejemplo: cebolla, champiñones"></div>`,
  b => { const no = NO_GUSTO[b.dieta] || []; return `<h1>¿Qué te gusta comer?</h1><p class="mut">Elige varios. Con esto ordenamos tus recetas.</p>${chips('gustos', Object.fromEntries(Object.entries(GUSTOS).filter(([k]) => !no.includes(k))), b.gustos)}`; },
  b => `<h1>¿Cómo quieres entrenar?</h1><div class="grupo"><b>Lugar</b><div class="ops">${radio('lugar', 'gym', b.lugar || 'gym', 'En el gimnasio', 'Máquinas, poleas y mancuernas', 'jalon')}${radio('lugar', 'casa', b.lugar || 'gym', 'En la casa', 'Tu cuerpo, una silla y una mochila', 'flexion')}</div></div>
    <div class="grupo"><b>Nivel</b><div class="ops">${[[1, 'Partiendo o volviendo después de meses'], [2, 'Entreno seguido hace 6 meses o más'], [3, 'Más de dos años y buena técnica']].map(([k, d]) => radio('nivel', k, b.nivel || 1, NIVELES[k], d)).join('')}</div></div>
    <div class="grupo"><b>Días por semana</b><div class="chips">${[2, 3, 4, 5, 6].map(n => `<label class="chip"><input type="radio" name="dias" value="${n}" ${(b.dias || 3) == n ? 'checked' : ''}>${n}</label>`).join('')}</div></div>`,
];
const LISTAS = { 4: ['salud', 'lesiones'], 5: ['alergias'], 6: ['gustos'] };
const malMeta = (p, v) => !v ? '' : v < pesoSano(p)[0] ? `Para tu estatura no ponemos metas bajo ${pesoSano(p)[0]} kg.` : v > 300 ? 'Revisa el peso meta: va en kilos.' : '';
const fechaLarga = f => new Date(f + 'T12:00').toLocaleDateString('es', { day: 'numeric', month: 'long', ...(f.slice(0, 4) !== fechaISO().slice(0, 4) ? { year: 'numeric' } : {}) });
function leePaso() {
  const f = $('#preg'); if (!f) return '';
  const d = new FormData(f), b = U.b;
  for (const [k, v] of d) if (!(LISTAS[U.paso] || []).includes(k)) b[k] = ['edad', 'estatura', 'peso', 'nivel', 'dias', 'meta'].includes(k) ? parseFloat(v) || (k === 'meta' ? null : NaN) : String(v).trim();
  for (const k of LISTAS[U.paso] || []) b[k] = d.getAll(k);
  if (U.paso === 4 && b.cuidado && b.cuidado.firma !== firmaSalud(b)) delete b.cuidado;
  ALMACEN.borrador.pon({ b, paso: U.paso });
  const fuera = (x, a, z) => !(x >= a && x <= z);
  if (U.paso === 0) { if (!b.sexo) return 'Elige una opción de sexo biológico, o «Prefiero no decir».'; if (fuera(b.edad, 13, 95)) return 'La app funciona entre 13 y 95 años.'; b.edad = Math.round(b.edad); }
  if (U.paso === 1) { if (fuera(b.estatura, 120, 230)) return 'Revisa la estatura: va en centímetros, entre 120 y 230.'; if (fuera(b.peso, 30, 300)) return 'Revisa el peso: va en kilos, entre 30 y 300.'; }
  if (U.paso === 2) { if (!b.objetivo) return 'Elige un objetivo para continuar.'; const e = malMeta(b, b.meta); if (e) return e; }
  if (U.paso === 3 && !b.actividad) return 'Elige la opción que más se parece a tu día.';
  return '';
}
function vPreguntas() {
  const n = PASOS.length, i = U.paso;
  if (i >= n) return vResultado();
  return `<main class="preg"><header><button class="red" data-a="atras" aria-label="Volver">${ic('izq')}</button><div class="barra" role="progressbar" aria-label="Avance" aria-valuemin="0" aria-valuemax="${n}" aria-valuenow="${i + 1}"><i style="width:${(i + 1) / n * 100}%"></i></div><span class="mut peq num">${i + 1} de ${n}</span></header>
    <form id="preg" novalidate>${PASOS[i](U.b)}<p class="error" id="perr" role="alert"></p></form><footer><button class="b pri gr anc" data-a="sigue">Continuar</button></footer></main>`;
}
function vResultado() {
  const m = metas(U.b), cam = camino(U.b, U.b.meta, fechaISO());
  return `<main class="marco" style="padding:0"><div class="pista">${CARRILES}<div class="cont" style="padding-block:20px 30px"><button class="red" data-a="atras" aria-label="Volver">${ic('izq')}</button><p style="font-weight:700;font-size:19px;margin-top:10px">${U.b.nombre ? esc(U.b.nombre) + ', tu' : 'Tu'} máximo diario es</p><p class="num gran">${nf(m.kcal)}</p><p style="font-weight:700;font-size:19px">kcal para ${OBJETIVOS[U.b.objetivo].n.toLowerCase()}</p>
    <div class="macros" style="padding-bottom:0"><div><b class="num">${m.prot} g</b>Proteína</div><div><b class="num">${m.carbos} g</b>Carbohidratos</div><div><b class="num">${m.grasa} g</b>Grasas</div></div></div></div>
    <div class="agua"><div class="cont lin"><div><p style="font-weight:700">Agua al día</p><p class="num">${lt(m.agua)} litros</p></div><p>Son ${Math.round(m.agua / 250)} vasos. Los días que entrenas sumamos medio litro.</p></div></div>
    <div class="cont sec" style="display:grid;gap:14px;max-width:720px">${m.avisos.map(a => `<p class="nota al" style="margin:0">${esc(a)}</p>`).join('')}${cambiosTx(U.b).length ? `<div><h2>Así cuidamos tu plan</h2><ul class="lis">${cambiosTx(U.b).map(t => `<li>${t}</li>`).join('')}</ul></div>` : ''}${cam?.sem ? `<div><h2>Llegarías a ${nf(U.b.meta, 1)} kg cerca del ${fechaLarga(cam.fecha)}</h2><p class="mut" style="margin:4px 0 12px">Es una estimación de unos ${nf(cam.ritmo, 1)} kg por semana si sigues el plan. Tu ritmo real puede ser otro.</p><div class="graf" data-graf="camino"></div></div>` : ''}<p>Tu cuerpo gasta cerca de <b>${nf(m.basal)} kcal</b> en reposo y <b>${nf(m.gasto)} kcal</b> con tu actividad. ${m.kcal < m.gasto ? `Comer ${nf(m.gasto - m.kcal)} kcal menos permite bajar de forma gradual.` : m.kcal > m.gasto ? `Sumamos ${nf(m.kcal - m.gasto)} kcal para construir músculo.` : 'Te dejamos en ese mismo punto para mantener.'}</p><button class="b pri gr anc" data-a="entrar">Entrar a mi plan</button></div></main>`;
}

/* ---------- hoy ---------- */
function anillo(pct) {
  const R = 86, C = 2 * Math.PI * R, v = Math.min(100, pct), extra = Math.min(100, Math.max(0, pct - 100)), a = v / 100 * 2 * Math.PI - Math.PI / 2;
  return `<div class="anillo"><svg viewBox="0 0 210 210" aria-hidden="true"><circle cx="105" cy="105" r="${R}" fill="none" stroke="rgba(42,15,11,.28)" stroke-width="22"/><circle cx="105" cy="105" r="98.500" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="1.500"/><circle cx="105" cy="105" r="73.500" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="1.500"/>
    ${v > 0 ? `<circle class="av" cx="105" cy="105" r="${R}" fill="none" stroke="#ffcf33" stroke-width="22" stroke-linecap="${v > 2 ? 'round' : 'butt'}" stroke-dasharray="${C}" stroke-dashoffset="${C * (1 - Math.min(100, U.pct) / 100)}" data-fin="${C * (1 - v / 100)}" transform="rotate(-90 105 105)"/>` : ''}${extra ? `<circle cx="105" cy="105" r="${R}" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round" stroke-dasharray="${C}" stroke-dashoffset="${C * (1 - extra / 100)}" transform="rotate(-90 105 105)"/>` : `<circle cx="${105 + R * Math.cos(a)}" cy="${105 + R * Math.sin(a)}" r="6" fill="#2a0f0b"/>`}</svg>`;
}
const VASO = ll => `<svg viewBox="0 0 32 40" aria-hidden="true"><path d="M4 4H28L25 36Q16 39 7 36Z" fill="rgba(255,255,255,.22)" stroke="#fff" stroke-width="2.500" stroke-linejoin="round"/>${ll ? '<path d="M6.500 12Q11 9 16 12T25.500 12L23.500 34Q16 36.500 8.500 34Z" fill="#fff"/>' : ''}</svg>`;
const mini = c => { const f = ALMACEN.fotos.de(c.id), r = c.receta && RECETAS.find(x => x.id === c.receta); return f ? `<img class="mini" src="${esc(f)}" alt="">` : `<span class="mini">${r ? PLATO.svg(r) : ic(c.via === 'foto' ? 'foto' : 'comidas')}</span>`; };
const agua = d => ALMACEN.uno('agua', d)?.ml || 0;
const activ = () => ALMACEN.lista('actividad').sort((a, b) => b.ts - a.ts);
const semueve = d => entrenos().some(e => e.fecha === d) || activ().some(a => a.fecha === d && a.min >= 30);
const metaAgua = (d, m) => m.agua + (semueve(d) ? 500 : 0);
const kcalPorDia = () => ALMACEN.lista('comidas').reduce((o, c) => { o[c.fecha] = (o[c.fecha] || 0) + c.kcal; return o; }, {});

function tira() {
  const h = fechaISO(), k = kcalPorDia(), m = M().kcal;
  return `<div class="desl semana" id="semana" role="group" aria-label="Elegir día">${Array.from({ length: 28 }, (_, i) => { const f = sumaDias(h, i - 27), v = (k[f] || 0) / m, d = new Date(f + 'T12:00'); return `<button data-a="verDia" data-f="${f}" aria-pressed="${f === U.dia}" aria-label="${nombreDia(f)}, ${Math.round(v * 100)} por ciento"><span>${f === h ? 'Hoy' : d.toLocaleDateString('es', { weekday: 'short' }).slice(0, 3)}</span><i style="--v:${Math.min(360, v * 360)}deg"><b class="num">${d.getDate()}</b></i></button>`; }).join('')}</div>`;
}
const filaComida = c => `<button class="fila" data-a="editaComida" data-id="${esc(c.id)}">${mini(c)}<span class="cu"><b>${esc(c.n)}</b><span>${nf(c.p)} g de proteína</span></span><span class="kc">${nf(c.kcal)} kcal</span></button>`;
function diario(l, m) {
  const ay = comidasDe(sumaDias(U.dia, -1)), rep = repartoDe(P());
  return Object.entries(MOMENTOS).map(([k, n]) => {
    const x = l.filter(c => (c.momento || 's') === k), t = suma(x).kcal, y = ay.filter(c => c.momento === k), ty = suma(y).kcal;
    return `<div class="mom"><div class="mcab"><div><h3>${n}</h3><p class="mut peq">${t ? `${nf(t)} de ` : 'Hasta '}${nf(redondea(m.kcal * rep[k], 10))} kcal</p></div><button class="red" data-a="agregar" data-m="${k}" aria-label="Agregar a ${n.toLowerCase()}">${ic('mas')}</button></div>${x.map(filaComida).join('')}${!x.length && y.length ? `<button class="tx" data-a="copiaAyer" data-m="${k}">Repetir lo del día anterior (${nf(ty)} kcal)</button>` : ''}</div>`;
  }).join('');
}
const filaMov = (n, d, k, a, id) => `<div class="fila"><span class="mini">${ic(a === 'borraE' ? 'gimnasio' : 'correr')}</span><span class="cu"><b>${esc(n)}</b><span>${d}</span></span><span class="kc">${nf(k)} kcal</span><button class="red" data-a="${a}" data-id="${esc(id)}" aria-label="Eliminar ${esc(n)}">${ic('basura')}</button></div>`;
const filaAct = x => filaMov(DEPORTES[x.tipo]?.[0] || 'Actividad', `${nf(x.min)} minutos`, x.kcal, 'borraA', x.id);

function vHoy() {
  const p = P(), m = M(), d = U.dia, l = comidasDe(d), s = suma(l), pct = Math.round(s.kcal / m.kcal * 100), q = m.kcal - s.kcal, hoy = d === fechaISO(), ml = agua(d), ma = metaAgua(d, m), nv = Math.ceil(ma / 250), plan = planActual(), prox = plan.length ? plan[delPlan() % plan.length] : null, en = entrenos().filter(e => e.fecha === d), ac = activ().filter(x => x.fecha === d), quem = [...en, ...ac].reduce((a, x) => a + x.kcal, 0);
  const men = hoy && q > 120 ? sugerencia(q) : null;
  return `<div class="pista">${CARRILES}<div class="cont"><header class="arriba"><h1>${hoy ? (p.nombre ? 'Hola, ' + esc(p.nombre) : 'Tu día') : nombreDia(d)}</h1><button class="red" data-a="perfil" aria-label="Mi perfil">${ic('persona')}</button></header>${tira()}
  <div class="dosc"><div>${anillo(pct)}<div role="img" aria-label="${pct} por ciento de tu máximo diario"><b class="num">${pct}<small> %</small></b><span>${nf(s.kcal)} de ${nf(m.kcal)} kcal</span></div></div></div>
  <div><p class="queda">${s.kcal === 0 ? `Tienes ${nf(m.kcal)} kcal para ${hoy ? 'hoy' : 'ese día'}` : q > 0 ? `Te quedan ${nf(q)} kcal` : q > -60 ? 'Llegaste a tu máximo' : `${nf(-q)} kcal sobre tu máximo. Un día no define nada: mañana sigues.`}</p>
  <div class="macros">${[['Proteína', s.p, m.prot], ['Carbohidratos', s.c, m.carbos], ['Grasas', s.g, m.grasa]].map(([n, x, y]) => `<div><b class="num">${nf(x)}<small> / ${y} g</small></b>${n}<span class="barra" style="display:block"><i style="width:${Math.min(100, x / y * 100)}%"></i></span></div>`).join('')}</div></div></div></div></div>
  <div class="cont"><section class="sec"><div class="tres"><button data-a="foto">${ic('foto')}Foto</button><button data-a="buscar">${ic('lupa')}Buscar</button><button data-a="etiqueta">${ic('etiqueta')}Etiqueta</button><button data-a="escribir">${ic('lapiz')}Escribir</button></div></section>
  <div class="dosc alto"><section class="sec" style="padding-top:0"><div class="cab"><h2>Tus comidas</h2></div>${diario(l, m)}</section>
  ${men ? `<section class="sec" style="padding-top:0"><div class="cab"><h2>${MOMENTOS[men.m]} para ti</h2><button class="tx" data-a="tab" data-t="comidas">Ver menú</button></div>${tarjeta(men.r, men.f, men.m)}</section>` : ''}</div></div>
  <section class="agua" aria-label="Agua"><div class="cont"><div class="lin"><div><h2>Agua</h2><p class="num">${lt(ml)} <small style="font-size:.55em">de ${lt(ma)} litros</small></p></div><p style="font-weight:700">${ml >= ma ? 'Meta cumplida' : `Faltan ${Math.ceil((ma - ml) / 250)} vasos`}</p></div><div class="vasos">${Array.from({ length: nv }, (_, i) => `<button data-a="vaso" data-n="${i + 1}" aria-label="Vaso ${i + 1}, ${ml >= (i + 1) * 250 ? 'tomado' : 'pendiente'}">${VASO(ml >= (i + 1) * 250)}</button>`).join('')}</div><div class="botonera"><button class="b cla" data-a="agua" data-ml="250">+ 1 vaso</button><button class="b" data-a="agua" data-ml="500">+ 500 ml</button><button class="b" data-a="agua" data-ml="-250" ${ml ? '' : 'disabled'}>Quitar 250 ml</button></div></div></section>
  <div class="cont"><section class="sec"><div class="cab"><h2>${quem ? `Quemaste unas ${nf(quem)} kcal` : 'Movimiento'}</h2><button class="tx" data-a="actividad">${ic('mas')}Otra actividad</button></div>${en.map(e => filaMov(e.nombre, `${reloj(e.dur)}, ${e.series} series`, e.kcal, 'borraE', e.id)).join('')}${ac.map(filaAct).join('')}${hoy && !en.length && prox ? `<div class="tar entreno"${ac.length ? ' style="margin-top:12px"' : ''}><div class="den"><p class="mut" style="font-weight:600">Tu próximo entreno</p><h3>${prox.nombre}</h3><p class="mut">${prox.items.length} ejercicios, unos ${prox.min} minutos</p><div><button class="b pri" data-a="${S ? 'seguirSesion' : 'iniciar'}" data-i="${prox.i}">${S ? 'Seguir entreno' : 'Empezar'}</button></div></div>${FIG.svg(EJ[prox.items[prox.items[0].cal ? Math.min(1, prox.items.length - 1) : 0].id], .2, 'viva')}</div>` : ''}${!hoy && !quem ? '<p class="mut">Ese día no hay entrenos ni actividades.</p>' : ''}</section></div>`;
}
function sugerencia(q) {
  const o = ['d', 'a', 's', 'c'], ya = new Set(comidasDe(fechaISO()).map(c => c.momento)), m = o.slice(o.indexOf(momentoAhora())).find(k => !ya.has(k)), x = m && menu().find(y => y.m === m);
  return x?.r ? { m, r: x.r, f: Math.min(x.f, Math.max(.5, Math.floor(q / x.r.kcal * 4) / 4)) } : null;
}

/* ---------- comidas ---------- */
const menu = () => menuDelDia(RECETAS, P(), M(), fechaISO(), U.giros);
const por = f => f === 1 ? '1 porción' : f === .5 ? '1/2 porción' : `${nf(f, 2)} porciones`;
const recetaDe = id => { const r = RECETAS.find(x => x.id === id); if (r) return r; const g = ALMACEN.uno('recetas', id); return g ? { ...g, id, ing: g.ing.map(i => ({ a: conAlimento(i.n), gr: i.gr })) } : U.nueva?.id === id ? U.nueva : null; };
const conAlimento = n => { const q = sinTildes(n), a = Object.values(ALIMENTOS).find(x => { const w = sinTildes(x.n).split(/[ ,]/)[0]; return w.length > 3 && q.includes(w.replace(/s$/, '')); }); return { n, color: a?.color, forma: a?.forma }; };
const tarjeta = (r, f, m, giro) => `<article class="rec"><button data-a="receta" data-id="${esc(r.id)}" data-f="${f}" data-m="${m}">${PLATO.svg(r)}<div class="den">${giro ? `<p class="mo">${MOMENTOS[m]}</p>` : ''}<h3>${esc(r.n)}</h3><p class="mut peq">${r.min} min, ${por(f)}, ${nf(r.p * f)} g de proteína</p></div></button><div class="pie"><b class="num">${nf(r.kcal * f)} kcal</b><span style="display:flex;gap:4px">${giro ? `<button class="red" data-a="otra" data-m="${m}" aria-label="Otra idea para ${MOMENTOS[m].toLowerCase()}">${ic('giro')}</button>` : ''}<button class="b pri" style="min-height:44px;padding:0 16px" data-a="comerReceta" data-id="${esc(r.id)}" data-f="${f}" data-m="${m}">Lo comí</button></span></div></article>`;
function vComidas() {
  const p = P(), men = menu(), t = men.reduce((s, x) => s + (x.r ? x.r.kcal * x.f : 0), 0), mias = ALMACEN.lista('recetas').map(x => recetaDe(x.id));
  return `<div class="pista">${CARRILES}<div class="cont"><header class="arriba"><h1>Comidas</h1><button class="red" data-a="perfil" aria-label="Mi perfil">${ic('persona')}</button></header><p style="font-size:18px;font-weight:600;padding-bottom:24px;max-width:40ch">Tu menú de hoy suma ${nf(t)} kcal${p.dieta !== 'omnivoro' ? `, todo ${DIETAS[p.dieta][0].toLowerCase()}` : ''}${p.alergias?.length ? ` y sin ${p.alergias.map(a => ALERGIAS[a].toLowerCase()).join(', ')}` : ''}.</p></div></div>
  <div class="cont"><section class="sec"><div class="rej">${men.map(x => x.r ? tarjeta(x.r, x.f, x.m, true) : `<div class="vacio"><p class="mut">${MOMENTOS[x.m]}</p><p>No tengo una receta que cumpla con todo lo que evitas.</p>${IA.est.lista ? `<button class="b" data-a="crear" data-m="${x.m}">Crear una</button>` : ''}</div>`).join('')}</div></section>
  ${IA.est.lista ? `<section class="sec" style="padding-top:0"><div class="tar"><div class="den"><h2>Una receta a tu gusto</h2><p>Dile a Claude qué tienes en la cocina o qué se te antoja. Respeta tu dieta, tus alergias y tus calorías.</p><div><button class="b pri" data-a="crear">${ic('chispa')}Crear receta</button></div></div></div></section>` : ''}
  ${mias.length ? `<section class="sec" style="padding-top:0"><div class="cab"><h2>Mis recetas guardadas</h2></div><div class="rej">${mias.map(r => tarjeta(r, 1, momentoAhora())).join('')}</div></section>` : ''}
  <section class="sec" style="padding-top:0"><div class="cab"><h2>Todas las recetas</h2></div><div class="campo" style="margin-bottom:10px"><input type="search" id="buscaR" aria-label="Buscar receta o ingrediente" placeholder="Buscar receta o ingrediente" value="${esc(U.filtroR)}"></div><div class="desl" style="margin-bottom:14px">${[['', 'Todas'], ...Object.entries(MOMENTOS)].map(([k, n]) => `<button class="chip" data-a="momR" data-m="${k}" aria-pressed="${U.momR === k}">${n}</button>`).join('')}</div><div class="rej" id="listaR">${listaR()}</div></section></div>`;
}
function listaR() {
  const p = P(), q = sinTildes(U.filtroR), v = RECETAS.filter(r => sirveReceta(r, p) && (!U.momR || r.m.includes(U.momR)) && (!q || sinTildes(r.n + ' ' + r.ing.map(i => i.a.n).join(' ')).includes(q))).sort((a, b) => puntaje(b, p) - puntaje(a, p));
  return v.map(r => tarjeta(r, 1, U.momR || (r.m.includes(momentoAhora()) ? momentoAhora() : r.m[0]))).join('') || `<p class="mut">Nada con ese nombre entre las recetas que puedes comer.</p>`;
}
const hReceta = (r, f, m) => () => `<div style="border-radius:20px;overflow:hidden">${PLATO.svg(r)}</div><div class="total"><span>${por(f)}, ${r.min} minutos</span><b class="num">${nf(r.kcal * f)} kcal</b></div><div class="macros" style="padding:0"><div><b class="num">${nf(r.p * f)} g</b>Proteína</div><div><b class="num">${nf(r.c * f)} g</b>Carbohidratos</div><div><b class="num">${nf(r.g * f)} g</b>Grasas</div></div>
  <div class="seg" role="group" aria-label="Porciones">${[.5, .75, 1, 1.25, 1.5, 2].map(x => `<button data-a="porcion" data-id="${esc(r.id)}" data-f="${x}" data-m="${m}" aria-pressed="${x === f}" style="padding:0 4px">${x === .5 ? '1/2' : nf(x, 2)}</button>`).join('')}</div>
  <h3>Ingredientes</h3><table class="tabla"><tbody>${r.ing.map(i => `<tr><td>${esc(i.a.n)}</td><td>${nf(i.gr * f)} g</td></tr>`).join('')}</tbody></table><h3>Preparación</h3><ol class="pasos">${r.pasos.map(x => `<li>${esc(x)}</li>`).join('')}</ol>${r.ia ? '<p class="nota">Receta creada con Claude. Calorías aproximadas; revisa los ingredientes si tienes alergias.</p>' : ''}
  <div class="botonera"><button class="b pri gr" style="flex:1" data-a="comerReceta" data-id="${esc(r.id)}" data-f="${f}" data-m="${m}">Lo comí</button>${r.ia ? ALMACEN.uno('recetas', r.id) ? `<button class="b gr" data-a="olvidaR" data-id="${esc(r.id)}">Quitar</button>` : `<button class="b gr" data-a="guardaR">Guardar</button>` : ''}</div>`;
function hCrear() {
  const c = U.cr; if (c.pensando) return `<div class="pens"><i></i><span>Claude está armando tu receta. Puede tardar hasta un minuto.</span></div><button class="b" data-a="cierra">Cancelar</button>`;
  return `<div class="chips">${Object.entries(MOMENTOS).map(([k, n]) => `<button class="chip" data-a="crMom" data-m="${k}" aria-pressed="${c.m === k}">${n}</button>`).join('')}</div><div class="campo"><label for="crIdea">¿Qué tienes o qué se te antoja? (opcional)</label><textarea id="crIdea" maxlength="300" placeholder="Por ejemplo: tengo pollo, arroz y zanahoria, y quiero algo rápido">${esc(c.idea)}</textarea></div>${c.err ? `<p class="error" role="alert">${esc(c.err)}</p>` : ''}<button class="b pri gr anc" data-a="crIr">${c.err ? 'Intentar de nuevo' : 'Crear receta'}</button>`;
}

/* ---------- plato: foto, texto y búsqueda ---------- */
const kI = i => i.gr / i.gr0, sumaI = l => suma(l.map(i => ({ kcal: i.kcal * kI(i), p: i.p * kI(i), c: i.c * kI(i), g: i.g * kI(i) })));
const misAl = () => ALMACEN.lista('alimentos').map(a => ({ ...a, id: 'mio-' + a.id, mio: true })).sort((a, b) => a.n.localeCompare(b.n));
const elAl = id => ALIMENTOS[id] || misAl().find(a => a.id === id);
const deAlimento = a => ({ n: a.n, por: a.por, gr: a.gr, gr0: 100, kcal: a.kcal, p: a.p, c: a.c, g: a.g });
const plTit = p => p.modo === 'lista' ? 'Tu plato' : p.modo === 'nuevo' ? 'Alimento nuevo' : p.items.length ? 'Agregar al plato' : p.fijo ? `Agregar a ${MOMENTOS[p.momento].toLowerCase()}` : 'Agregar comida';
function abrePlato(x) { U.pl = { modo: 'toma', items: [], momento: momentoAhora(), texto: '', q: '', nombre: '', ...x }; abre(plTit(U.pl), hPlato); }
function plVa(modo, arriba) { U.pl.modo = modo; U.h.t = plTit(U.pl); pintaHoja(); if (arriba) hoja.scrollTop = 0; }
const plTabs = p => `<div class="seg" role="group" aria-label="Cómo anotar">${[['buscar', 'Buscar'], ['toma', 'Foto'], ['etiqueta', 'Etiqueta'], ['texto', 'Escribir']].map(([k, n]) => `<button data-a="plModo" data-m="${k}" aria-pressed="${p.modo === k}" style="padding:0 6px">${n}</button>`).join('')}</div>`;
const subeFoto = a => `<div class="toma"><label>${ic('foto')}Sacar foto<input type="file" id="fcam" accept="image/*" capture="environment" data-foto="${a}"></label><label>${ic('galeria')}Elegir de mis fotos<input type="file" id="fgal" accept="image/*" data-foto="${a}"></label></div>`;
const err = t => t ? `<p class="error" role="alert">${esc(t)}</p>` : '';
function hPlato() {
  const p = U.pl;
  if (p.modo === 'pensando') return `${p.url ? `<img class="prev" src="${p.url}" alt="Tu foto">` : ''}<div class="pens" role="status"><i></i><span>${{ web: 'Buscando los valores en internet…', eti: 'Leyendo la tabla nutricional…', corr: 'Rehaciendo el cálculo con tu corrección…' }[p.que] || (p.url ? 'Claude está mirando tu plato y calculando las porciones…' : 'Calculando lo que comiste…')}</span></div><button class="b" data-a="plCancela">Cancelar</button>`;
  if (p.modo === 'toma') return `${plTabs(p)}${subeFoto('plato')}${err(p.err)}<p class="mut">Saca la foto desde arriba, con buena luz y el plato completo. Un tenedor al lado ayuda a calcular el tamaño.</p>${IA.est.fotos ? '' : `<p class="nota">El cálculo automático con foto funciona al abrir la app en claude.ai con tu cuenta. Aquí la foto queda junto a tu comida y tú eliges los alimentos.</p>`}`;
  if (p.modo === 'etiqueta') return `${plTabs(p)}${IA.est.fotos ? subeFoto('eti') : ''}${err(p.err)}<p class="mut">${IA.est.fotos ? 'Saca la foto a la tabla de información nutricional del envase. Leemos los valores, los revisas y el producto queda guardado para la próxima vez.' : 'La lectura con foto funciona al abrir la app en claude.ai con tu cuenta. Aquí puedes copiar los valores del envase.'}</p><button class="b" data-a="plNuevo">${ic('lapiz')}Escribir los valores</button>`;
  if (p.modo === 'nuevo') { const f = p.f; return `<form id="fNuevo" class="grupo" novalidate style="gap:14px">${p.leida ? '<p class="nota">Esto leí en la etiqueta. Compáralo con el envase antes de guardar.</p>' : ''}<div class="campo"><label for="nuN">Nombre</label><input type="text" id="nuN" name="n" maxlength="60" value="${esc(f.n)}" placeholder="Por ejemplo: cereal integral"></div><p class="mut peq">Copia la columna «por 100 g» o «por 100 ml» del envase.</p><div class="cuatro">${[['kcal', 'Calorías', 'kcal'], ['p', 'Proteína', 'g'], ['c', 'Carbohidratos', 'g'], ['g', 'Grasas', 'g']].map(([k, n, u]) => `<div class="campo"><label for="nu${k}">${n} <span class="mut peq">${u}</span></label><input type="number" step="any" inputmode="decimal" id="nu${k}" name="${k}" value="${f[k]}"></div>`).join('')}</div><div class="campo"><label for="nugr">Tu porción habitual <span class="mut peq">en gramos o ml</span></label><input type="number" step="any" inputmode="decimal" id="nugr" name="gr" value="${f.gr}"></div>${err(p.err)}<button class="b pri gr anc">Guardar y agregar</button></form>`; }
  if (p.modo === 'texto') return `${plTabs(p)}<div class="campo"><label for="plTexto">Cuéntame qué comiste y cuánto</label><textarea id="plTexto" maxlength="600" placeholder="Por ejemplo: dos huevos revueltos, una marraqueta con palta y un café con leche">${esc(p.texto)}</textarea></div>${err(p.err)}${IA.est.lista ? `<button class="b pri gr anc" data-a="plTextoIr">${p.err ? 'Intentar de nuevo' : 'Calcular calorías'}</button>` : `<p class="nota">El cálculo desde texto funciona al abrir la app en claude.ai con tu cuenta. Mientras tanto, busca los alimentos en la lista.</p>`}`;
  if (p.modo === 'buscar') return `${plTabs(p)}<div class="campo"><input type="search" id="plQ" aria-label="Buscar alimento" placeholder="Arroz, palta, empanada…" value="${esc(p.q)}" autocomplete="off"></div><div class="resf" id="plRes">${resBusca()}</div><button class="b pri gr anc" data-a="plLista" ${p.items.length ? '' : 'disabled'}>${p.items.length ? `Ver mi plato (${p.items.length})` : 'Elige un alimento'}</button>`;
  const s = sumaI(p.items);
  return `${p.url ? `<img class="prev" src="${p.url}" alt="Tu plato">` : ''}${err(p.err)}${p.err && p.foto && IA.est.fotos && !p.items.length ? `<button class="b" data-a="plReintenta">Intentar de nuevo</button>` : ''}${p.avisoIA ? `<p class="nota al">${esc(p.avisoIA)}</p>` : ''}
  <div class="campo"><label for="plNombre">Nombre</label><input type="text" id="plNombre" maxlength="60" value="${esc(p.nombre)}" placeholder="Mi plato"></div>
  <div class="total"><span>Total${p.confianza ? `, confianza ${p.confianza}` : ''}</span><b class="num" id="plTot">${nf(s.kcal)} kcal</b></div>
  <div>${p.items.map((i, k) => `<div class="item"><b>${esc(i.n)}</b><span class="kc num" id="plk${k}">${nf(i.kcal * kI(i))} kcal</span><button class="red" data-a="plQuita" data-k="${k}" aria-label="Quitar ${esc(i.n)}">${ic('x')}</button><div class="gr"><input type="range" id="plr${k}" min="5" max="${Math.max(300, Math.round(i.gr * 2.5 / 10) * 10)}" step="5" value="${i.gr}" data-gr="${k}" aria-label="Cantidad de ${esc(i.n)}"><input type="number" inputmode="numeric" id="pln${k}" value="${i.gr}" min="1" max="3000" data-gr="${k}" aria-label="Gramos de ${esc(i.n)}"><span>g</span></div></div>`).join('') || '<p class="mut">Agrega los alimentos de tu plato.</p>'}</div>
  <div class="botonera"><button class="b" data-a="buscar">${ic('mas')}Agregar alimento</button>${p.items.length ? `<button class="b" data-a="plFav" aria-pressed="${!!favDe(p.nombre)}">${ic('estrella')}${favDe(p.nombre) ? 'En favoritas' : 'Guardar favorita'}</button>` : ''}${IA.est.web && p.items.length && p.via !== 'busca' && !p.fuentes ? `<button class="b" data-a="plWeb">Comparar con internet</button>` : ''}</div>
  ${p.fuentes ? `<div class="nota"><b>${p.cambio}</b>${p.fuentes.length ? `<br>Fuentes: ${p.fuentes.map(f => `<a href="${esc(f.url)}" target="_blank" rel="noopener">${esc(f.title || new URL(f.url).hostname)}</a>`).join(', ')}` : ''}</div>` : ''}
  ${IA.est.lista && p.items.length && p.via !== 'receta' ? `<div class="campo"><label for="plCorr">¿Algo no calza?</label><div class="une"><input type="text" id="plCorr" maxlength="300" value="${esc(p.corr || '')}" placeholder="El pollo era frito, comí la mitad…"><button class="b" data-a="plCorrige">Corregir</button></div></div>` : ''}
  <div class="grupo"><b>¿Qué comida es?</b><div class="chips">${Object.entries(MOMENTOS).map(([k, n]) => `<button class="chip" data-a="plMom" data-m="${k}" aria-pressed="${p.momento === k}">${n}</button>`).join('')}</div></div>
  ${p.via === 'foto' && p.confianza ? '<p class="mut peq">Una foto no muestra todo: el aceite y el tamaño real pueden variar. Ajusta los gramos si sabes cuánto era.</p>' : ''}
  <div class="botonera"><button class="b pri gr" style="flex:1" data-a="plGuarda" ${p.items.length ? '' : 'disabled'}>${p.id ? 'Guardar cambios' : 'Agregar a mi día'}</button>${p.id ? `<button class="b gr" data-a="plBorra" aria-label="Eliminar comida">${ic('basura')}</button>` : ''}</div>`;
}
const favDe = n => n && ALMACEN.lista('favoritas').find(f => f.n === n);
function resBusca() {
  const q = sinTildes(U.pl.q).trim(), pf = P(), en = n => U.pl.items.some(i => i.n === n);
  const fila = a => `<button class="fila" data-a="plSuma" data-id="${esc(a.id)}"><span class="cu"><b>${esc(a.n)}</b><span>${esc(a.por)}, ${a.gr} g${a.mio || sirveAlimento(a, pf) ? '' : '. Está entre lo que evitas'}</span></span><span class="kc">${nf(a.kcal * a.gr / 100)} kcal</span>${en(a.n) ? ic('ok') : ic('mas')}</button>`;
  const plato = (c, col) => `<div class="fila"><button class="fila" style="flex:1;padding:0;min-height:50px" data-a="plRepite" data-col="${col}" data-id="${esc(c.id)}">${mini(c)}<span class="cu"><b>${esc(c.n)}</b><span>${nf(c.kcal)} kcal</span></span></button><button class="red" data-a="plDirecto" data-col="${col}" data-id="${esc(c.id)}" aria-label="Agregar ${esc(c.n)} ahora">${ic('mas')}</button></div>`;
  const favs = ALMACEN.lista('favoritas').sort((a, b) => a.n.localeCompare(b.n)), mias = misAl();
  if (!q) {
    const vistos = new Set(favs.map(f => f.n)), rec = ALMACEN.lista('comidas').sort((a, b) => b.ts - a.ts).filter(c => c.items?.length && !vistos.has(c.n) && vistos.add(c.n)).slice(0, 5), g = (t, l) => l.length ? `<h3>${t}</h3><div>${l.join('')}</div>` : '';
    return g('Favoritas', favs.map(c => plato(c, 'favoritas'))) + g('Recientes', rec.map(c => plato(c, 'comidas'))) + g('Mis alimentos', mias.map(fila)) + g('Más comunes', ['arroz', 'pollo', 'huevo', 'pan', 'palta', 'papa', 'plátano', 'ensalada_mixta', 'leche', 'aceite'].map(i => fila(ALIMENTOS[i])));
  }
  const v = [...mias, ...Object.values(ALIMENTOS)].map(a => [a, sinTildes(a.n).indexOf(q)]).filter(x => x[1] >= 0).sort((a, b) => (b[0].mio || 0) - (a[0].mio || 0) || a[1] - b[1]).slice(0, 25).map(x => x[0]), f = favs.filter(x => sinTildes(x.n).includes(q));
  return f.map(c => plato(c, 'favoritas')).join('') + v.map(fila).join('') + (v.length + f.length < 4 ? `<div class="vacio" style="margin-top:10px"><p>${v.length + f.length ? '¿No es lo que buscas?' : `«${esc(U.pl.q)}» no está en la lista.`}</p><div class="botonera">${IA.est.lista ? '<button class="b pri" data-a="plAsk">Calcular con Claude</button>' : ''}<button class="b" data-a="plNuevo">Crear alimento</button></div></div>` : '');
}
async function preparaFoto(f) {
  const bmp = await createImageBitmap(f), lado = (m, q) => { const e = Math.min(1, m / Math.max(bmp.width, bmp.height)), c = document.createElement('canvas'); c.width = Math.round(bmp.width * e); c.height = Math.round(bmp.height * e); c.getContext('2d').drawImage(bmp, 0, 0, c.width, c.height); return c; };
  const foto = await new Promise((s, n) => lado(1400).toBlob(b => b ? s(b) : n(), 'image/jpeg', .86));
  return { foto, mini: lado(180).toDataURL('image/jpeg', .6) };
}
/* Lanza una pregunta a Claude desde el plato y vuelve al modo indicado si falla o se cancela. */
async function pregunta(que, vuelve, f) {
  const p = U.pl; p.ctl = new AbortController(); p.que = que; p.modo = 'pensando'; p.err = ''; pintaHoja();
  try { const r = await f(p, p.ctl.signal); if (U.pl === p && r) plVa(r, true); }
  catch (e) { if (U.pl !== p) return; if (e?.code !== 'cancelled') p.err = IA.falla(e); plVa(typeof vuelve === 'function' ? vuelve(e?.code === 'cancelled') : vuelve); }
}
const sueltaFoto = p => { p.foto = null; p.url = ''; p.mini = ''; };
const analiza = conFoto => pregunta('', cancela => { const p = U.pl; if (!conFoto) return 'texto'; if (cancela) { sueltaFoto(p); return p.items.length ? 'lista' : 'toma'; } return 'lista'; }, async (p, signal) => {
  const r = await IA.plato({ foto: conFoto ? p.foto : null, texto: conFoto ? '' : p.texto, perfil: perfilIA(P()), signal });
  if (U.pl !== p) return;
  if (!r.ok) { p.err = conFoto ? 'No veo comida en esta foto. Prueba con otra o busca el alimento.' : 'No reconocí ningún alimento. Escríbelo de otra forma.'; if (!conFoto) return 'texto'; sueltaFoto(p); return 'toma'; }
  Object.assign(p, { items: [...p.items, ...r.items.map(i => ({ ...i, gr0: i.gr }))], nombre: p.nombre || r.plato, confianza: r.confianza, avisoIA: r.aviso, fuentes: null, texto: '' }); return 'lista';
});
const leeEtiqueta = () => pregunta('eti', 'etiqueta', async (p, signal) => {
  const r = await IA.etiqueta({ foto: p.foto, signal }); if (U.pl !== p) return; sueltaFoto(p);
  if (!r) { p.err = 'No pude leer la tabla. Acércate más, sin brillo, o escribe los valores.'; return 'etiqueta'; }
  p.f = r; p.leida = true; return 'nuevo';
});
const corrige = () => pregunta('corr', 'lista', async (p, signal) => {
  const r = await IA.corrige({ items: p.items, plato: p.nombre, texto: p.corr, foto: p.foto, perfil: perfilIA(P()), signal }); if (U.pl !== p) return;
  const a = sumaI(p.items).kcal; Object.assign(p, { items: r.items.map(i => ({ ...i, gr0: i.gr })), nombre: r.plato, avisoIA: r.aviso, corr: '', fuentes: null }); aviso(`Corregido: de ${nf(a)} a ${nf(sumaI(p.items).kcal)} kcal`); return 'lista';
});
const comparaWeb = () => pregunta('web', 'lista', async (p, signal) => {
  const r = await IA.internet(p.items, signal); if (U.pl !== p) return;
  const a = sumaI(p.items).kcal; let n = 0;
  p.items.forEach((i, k) => { const v = r.kcal100[k]; if (!v) return; n++; const nuevo = v * i.gr0 / 100, f = i.kcal ? nuevo / i.kcal : 1; i.kcal = nuevo; if (f < 3 && f > .33) { i.p *= f; i.c *= f; i.g *= f; } });
  const b = sumaI(p.items).kcal; p.fuentes = r.fuentes; p.cambio = n ? `Con ${n} ${n > 1 ? 'valores' : 'valor'} de internet, el total ${Math.abs(b - a) < 10 ? 'se mantiene' : `pasó de ${nf(a)} a ${nf(b)} kcal`}.` : 'No encontré valores claros en internet. Dejé el cálculo original.'; return 'lista';
});
function guardaNuevo(f) {
  const p = U.pl, v = Object.fromEntries(new FormData(f)), x = k => parseFloat(String(v[k]).replace(',', '.')); Object.assign(p.f, v);
  const k = x('kcal'), m = ['p', 'c', 'g'].map(q => x(q) || 0), falta = !v.n.trim() ? 'Ponle un nombre.' : !(k >= 0 && k <= 950) ? 'Revisa las calorías: por 100 g van entre 0 y 950.' : m.some(q => q < 0 || q > 100) || m[0] + m[1] + m[2] > 101 ? 'Revisa los gramos: en 100 g no pueden sumar más de 100.' : !(x('gr') > 0 && x('gr') <= 3000) ? 'Escribe cuántos gramos tiene tu porción.' : '';
  if (falta) { p.err = falta; return pintaHoja(); }
  const a = { n: v.n.trim().slice(0, 60), kcal: k, p: m[0], c: m[1], g: m[2], gr: Math.round(x('gr')), por: p.f.por || '1 porción' }, ya = ALMACEN.lista('alimentos').find(q => q.n === a.n);
  ALMACEN.pon('alimentos', ya?.id || uid(), a); p.items.push(deAlimento(a)); p.err = ''; p.f = null; plVa('lista', true); aviso('Guardado en tus alimentos');
}
const nomPlato = p => p.items.map(i => i.n.split(',')[0]).slice(0, 2).join(' con ').slice(0, 60) || 'Mi plato';
function guardaPlato() {
  const p = U.pl, s = sumaI(p.items), id = p.id || uid(), r = x => Math.round(x * 10) / 10;
  const previa = p.id && ALMACEN.uno('comidas', p.id);
  if (p.mini && !p.id) ALMACEN.fotos.pon(id, p.mini);
  ALMACEN.pon('comidas', id, { ...(previa?.receta ? { receta: previa.receta } : {}), fecha: p.id ? previa.fecha : U.dia, ts: p.id ? previa.ts : Date.now(), momento: p.momento, n: p.nombre.trim() || nomPlato(p), kcal: Math.round(s.kcal), p: r(s.p), c: r(s.c), g: r(s.g), via: p.via || 'busca', items: p.items.map(i => ({ n: i.n, por: i.por || '', gr: i.gr, gr0: i.gr0, kcal: r(i.kcal), p: r(i.p), c: r(i.c), g: r(i.g) })) });
  cierra(); if (!p.id) { ir('hoy', true); aviso(`Sumaste ${nf(s.kcal)} kcal`, 'Deshacer', () => ALMACEN.quita('comidas', id)); }
}
const copiaComida = (c, m) => { const { id, ...x } = c, n = uid(); ALMACEN.pon('comidas', n, { ...x, via: x.via || 'busca', fecha: U.dia, ts: Date.now(), momento: m || c.momento || momentoAhora() }); return n; };
function comerReceta(r, f, m) {
  const id = uid(), its = r.ia ? [{ n: r.n, por: '1 porción', gr: 100 * f, gr0: 100, kcal: r.kcal, p: r.p, c: r.c, g: r.g }] : r.ing.map(i => ({ n: i.a.n, por: '', gr: Math.round(i.gr * f), gr0: 100, kcal: i.a.kcal, p: i.a.p, c: i.a.c, g: i.a.g })), s = sumaI(its), x = v => Math.round(v * 10) / 10;
  ALMACEN.pon('comidas', id, { fecha: U.dia, ts: Date.now(), momento: m, n: r.n, kcal: Math.round(s.kcal), p: x(s.p), c: x(s.c), g: x(s.g), via: 'receta', receta: r.id, items: its });
  cierra(); ir('hoy', true); aviso(`Sumaste ${nf(s.kcal)} kcal`, 'Deshacer', () => ALMACEN.quita('comidas', id));
}

/* ---------- gimnasio ---------- */
const delPlan = () => entrenos().filter(e => !e.libre).length;
const misRut = () => ALMACEN.lista('rutinas').map(r => ({ ...r, items: r.items.filter(x => EJ[x.id]) })).sort((a, b) => a.ts - b.ts);
const minRut = l => Math.round(l.reduce((s, x) => s + minutosDe(x), 0));
function planActual() {
  const p = P(), d = dosisDe(p), c = p.cambios || {};
  return rutina(EJERCICIOS, p).map(x => ({ ...x, items: x.items.map(i => { const n = c[i.id] && EJ[c[i.id]]; return !i.cal && n && apto(n, p) ? { ...prescribe(n, d), de: i.id } : i; }) })).filter(x => x.items.length);
}
const dosisTx = x => x.cal ? `${x.min} minutos suaves para calentar` : x.min ? `${x.min} minutos` : x.seg ? `${x.series} series de ${x.seg} segundos` : `${x.series} series de ${x.reps} repeticiones`;
const filaEj = x => `<button class="fila" data-a="ejercicio" data-id="${x.id}"><span class="mini">${FIG.svg(EJ[x.id], .25)}</span><span class="cu"><b>${EJ[x.id].n}</b><span>${dosisTx(x)}</span></span>${ic('der')}</button>`;
const ZONAS = { cuad: 'Piernas', femoral: 'Glúteos', pecho: 'Pecho', espalda: 'Espalda', hombro: 'Hombros', biceps: 'Bíceps', triceps: 'Tríceps', core: 'Abdomen', gemelo: 'Pantorrillas', cardio: 'Cardio' };
function vGimnasio() {
  const p = P(), plan = planActual(), prox = plan.length ? delPlan() % plan.length : 0, mias = misRut(), x = plan[prox], camb = cambiosTx(p);
  const ZN = { '': 'Todos', ...ZONAS };
  return `<div class="pista">${CARRILES}<div class="cont" style="padding-bottom:22px"><header class="arriba"><h1>Gimnasio</h1><button class="red" data-a="perfil" aria-label="Mi perfil">${ic('persona')}</button></header>
    <div style="display:grid;gap:10px;max-width:560px"><div class="seg" role="group" aria-label="Lugar">${[['gym', 'Gimnasio'], ['casa', 'Casa']].map(([k, n]) => `<button data-a="pf" data-k="lugar" data-v="${k}" aria-pressed="${p.lugar === k}">${n}</button>`).join('')}</div><div class="seg" role="group" aria-label="Nivel">${[1, 2, 3].map(k => `<button data-a="pf" data-k="nivel" data-v="${k}" aria-pressed="${p.nivel === k}">${NIVELES[k]}</button>`).join('')}</div>
    <div class="desl" role="group" aria-label="Objetivo" style="margin-inline:0;padding-inline:0">${Object.entries(OBJETIVOS).map(([k, o]) => `<button class="chip" style="${p.objetivo === k ? 'background:var(--amar);color:var(--tinta)' : 'background:rgba(42,15,11,.24)'}" data-a="pf" data-k="objetivo" data-v="${k}" aria-pressed="${p.objetivo === k}">${o.n}</button>`).join('')}</div></div></div></div>
  <div class="cont"><section class="sec">${camb.length ? `<div class="nota lin2" style="margin-bottom:14px"><span><b>Adaptada a tu salud.</b> ${camb.slice(0, 3).join('. ')}.</span><button class="b" data-a="salud">Ver</button></div>` : ''}${S ? `<div class="tar" style="margin-bottom:18px"><div class="den"><h3>Tienes un entreno abierto</h3><p>${esc(S.nombre)}</p><div class="botonera"><button class="b pri" data-a="seguirSesion">Seguir</button><button class="b" data-a="descartar">Descartar</button></div></div></div>` : ''}
    ${!x ? '<div class="vacio"><h2>Mejor con un profesional</h2><p>Con los cuidados que marcaste no podemos armarte una rutina segura aquí. Pide a tu médico o kinesiólogo que te indique ejercicios.</p></div>' : `<div class="tar entreno"><div class="den"><p class="mut" style="font-weight:600">Te toca el día ${prox + 1} de ${plan.length}</p><h2>${x.nombre}</h2><p>${x.items.length} ejercicios, unos ${x.min} minutos</p><div><button class="b pri gr" data-a="iniciar" data-i="${prox}" ${S ? 'disabled' : ''}>Empezar</button></div></div>${FIG.svg(EJ[x.items[x.items[0].cal ? Math.min(1, x.items.length - 1) : 0].id], .2, 'viva')}</div>`}</section>
  <section class="sec" style="padding-top:0"><div class="cab"><h2>Mis rutinas</h2><div class="botonera ap"><button class="b" data-a="ruNueva">${ic('mas')}Armar rutina</button>${IA.est.lista ? `<button class="b" data-a="ruPedir">${ic('chispa')}Pedir a Claude</button>` : ''}</div></div>${mias.length ? `<div class="rej">${mias.map(r => `<div class="tar"><button class="tira3" data-a="ruEdita" data-id="${esc(r.id)}" aria-label="Editar ${esc(r.n)}">${r.items.slice(0, 3).map(i => FIG.svg(EJ[i.id], .25)).join('')}</button><div class="den"><h3>${esc(r.n)}</h3><p class="mut peq">${r.items.length} ejercicios, unos ${minRut(r.items)} minutos</p><div class="botonera"><button class="b pri" data-a="ruIniciar" data-id="${esc(r.id)}" ${S ? 'disabled' : ''}>Empezar</button><button class="b" data-a="ruEdita" data-id="${esc(r.id)}">Editar</button></div></div></div>`).join('')}</div>` : '<p class="mut">Arma una con tus ejercicios favoritos, o parte desde un día de tu semana y cámbialo.</p>'}</section>
  <section class="sec" style="padding-top:0"><div class="cab"><h2>Tu semana</h2><div class="chips" role="group" aria-label="Días por semana" style="gap:4px;flex-wrap:nowrap;align-items:center"><span class="peq mut" style="margin-right:4px">Días</span>${[2, 3, 4, 5, 6].map(n => `<button class="red chip" style="padding:0;justify-content:center" data-a="pf" data-k="dias" data-v="${n}" aria-pressed="${p.dias === n}" aria-label="${n} días">${n}</button>`).join('')}</div></div>
    ${plan.map(d => `<details class="dia" ${d.i === prox ? 'open' : ''}><summary><span class="cu"><b>Día ${d.i + 1}: ${d.nombre}</b><br><span class="mut peq">${d.items.length} ejercicios, ${d.min} min</span></span>${ic('abajo')}</summary><div class="den">${d.items.map(filaEj).join('')}<div class="botonera" style="margin-top:8px"><button class="b" data-a="iniciar" data-i="${d.i}" ${S ? 'disabled' : ''}>Hacer este día</button><button class="tx" data-a="ruCopia" data-i="${d.i}">Copiar y editar</button></div></div></details>`).join('')}
    ${p.lugar === 'gym' ? '<p class="mut peq" style="margin-top:12px">Son máquinas comunes en cadenas como Smart Fit; cada sede cambia. Si falta una, entra al ejercicio y toca «No tengo esta máquina».</p>' : ''}</section>
  <section class="sec" style="padding-top:0"><div class="tar banda"><div class="den"><h2>¿Hiciste otra cosa?</h2><p>Caminar, fútbol, bicicleta, baile… Anótalo y calculamos lo que gastaste.</p><div><button class="b" data-a="actividad">${ic('correr')}Anotar actividad</button></div></div></div></section>
  <section class="sec" style="padding-top:0"><div class="cab"><h2>Todos los ejercicios</h2></div><div class="desl" style="margin-bottom:14px">${Object.entries(ZN).map(([k, n]) => `<button class="chip" data-a="zona" data-z="${k}" aria-pressed="${U.zonaE === k}">${n}</button>`).join('')}</div><div class="rejej">${EJERCICIOS.filter(e => e.lugar === p.lugar && (!U.zonaE || e.zona === U.zonaE)).map(e => `<button data-a="ejercicio" data-id="${e.id}">${FIG.svg(e, .25)}${e.n}<span>${e.equipo}</span></button>`).join('')}</div></section></div>`;
}
const setTx = s => s.min ? `${nf(s.min, 1)} min` : s.seg ? `${s.seg} s` : s.kg ? `${nf(s.kg, 1)}\u00a0kg\u00a0×\u00a0${s.reps}` : `${s.reps}`;
const setsTx = l => { const t = l.map(setTx); return t.length > 1 && t.every(x => x === t[0]) ? `${t.length} series de ${t[0]}` : t.join(', '); };
const mejorDe = h => h.some(x => x.rm) ? ['rm', ' kg', 'Repetición máxima estimada'] : h.some(x => x.kg) ? ['kg', ' kg', 'Peso máximo'] : h.some(x => x.min) ? ['min', ' min', 'Minutos'] : h.some(x => x.seg) ? ['seg', ' s', 'Segundos'] : ['reps', '', 'Repeticiones'];
const mapaDe = e => { const m = musculos(e); return CUERPO.svg(Object.fromEntries(Object.entries(m).map(([k, v]) => [k, v === 1 ? 3 : 1])), `Trabaja ${e.musc.toLowerCase()}`); };
const hEjercicio = (id, enSesion) => () => {
  const e = EJ[id], mc = e.tipo === 'min' ? null : marcas(entrenos())[id], alt = alternativas(EJERCICIOS, P(), id).slice(0, 4), h = historial(entrenos(), id), rm = Math.max(0, ...h.map(x => x.rm)), [k, u, tit] = mejorDe(h);
  return `<div class="escena">${FIG.svg(e, .2, 'viva')}</div><div class="conmapa"><div><p><b>${e.musc}</b><br><span class="mut">${e.equipo}</span></p>${mc ? `<p style="margin-top:10px"><b>Tu récord:</b> ${marcaTx(mc)}</p>${rm ? `<p class="mut peq">Con eso levantarías cerca de ${nf(rm)} kg una sola vez (1RM estimado).</p>` : ''}` : ''}</div>${e.zona === 'cardio' ? '' : mapaDe(e)}</div>${(P().lesiones || []).some(l => e.evita.includes(l)) ? '<p class="nota al">Este ejercicio carga una zona que marcaste con dolor. Mejor elige un reemplazo.</p>' : ''}<ol class="pasos">${e.pasos.map(x => `<li>${x}</li>`).join('')}</ol><p class="nota"><b>Ojo:</b> ${e.ojo}</p>
  ${h.length ? `<h3>Tu historial</h3>${h.length > 1 ? `<div><p class="mut peq">${tit} en cada entreno</p><div class="graf" data-graf="ej" data-id="${id}" data-k="${k}" data-u="${u}"></div></div>` : ''}<table class="tabla"><tbody>${h.slice(-5).reverse().map(x => `<tr><td>${nombreDia(x.fecha)}</td><td>${setsTx(x.sets)}</td></tr>`).join('')}</tbody></table>` : ''}
  ${alt.length ? `<h3>${e.maquina ? 'No tengo esta máquina' : 'Cambiar por otro'}</h3><p class="mut">Trabajan lo mismo. Al elegir uno, queda en tu rutina.</p><div class="rejej elige">${alt.map(a => `<button data-a="cambia" data-de="${id}" data-id="${a.id}" data-s="${enSesion ? 1 : ''}">${FIG.svg(a, .2, 'viva')}${a.n}<span>${a.equipo}</span></button>`).join('')}</div>` : ''}`;
};
const marcaTx = m => m.t === 'kg' ? `${nf(m.kg, 1)}\u00a0kg\u00a0×\u00a0${m.reps}` : m.t === 'seg' ? `${m.seg} segundos` : `${m.reps} repeticiones`;

/* ---------- rutinas propias ---------- */
const deEj = id => prescribe(EJ[id], dosisDe(P()));
const campoDe = x => x.min !== undefined ? ['min', 'min', 1, 1, 120] : x.seg !== undefined ? ['seg', 's', 5, 10, 300] : ['reps', 'rep.', 1, 1, 50];
const puedo = () => EJERCICIOS.filter(e => apto(e, P()));
function hRutina() {
  const r = U.ru;
  if (r.modo === 'pensando') return `<div class="pens" role="status"><i></i><span>Claude está armando tu rutina…</span></div><button class="b" data-a="cierra">Cancelar</button>`;
  if (r.modo === 'pedir') return `<div class="campo"><label for="ruIdea">¿Qué rutina quieres?</label><textarea id="ruIdea" maxlength="300" placeholder="Por ejemplo: 30 minutos en casa, piernas y glúteos, sin saltos">${esc(r.idea)}</textarea></div><p class="mut peq">Usa los ejercicios de la app que calzan con tu nivel, tu salud y tus lesiones. Después puedes cambiar lo que quieras.</p>${err(r.err)}<button class="b pri gr anc" data-a="ruIr">${r.err ? 'Intentar de nuevo' : 'Armar rutina'}</button>`;
  if (r.modo === 'elegir') return `<div class="campo"><input type="search" id="ruQ" aria-label="Buscar ejercicio" placeholder="Buscar ejercicio o máquina" value="${esc(r.q)}" autocomplete="off"></div><div class="desl">${Object.entries({ '': 'Todos', ...ZONAS }).map(([k, n]) => `<button class="chip" data-a="ruZona" data-z="${k}" aria-pressed="${r.z === k}">${n}</button>`).join('')}</div><div class="resf" id="ruRes">${ruLista()}</div><button class="b pri gr anc" data-a="ruVolver">${r.items.length ? `Listo (${r.items.length})` : 'Volver'}</button>`;
  return `<div class="campo"><label for="ruN">Nombre</label><input type="text" id="ruN" maxlength="40" value="${esc(r.n)}" placeholder="Por ejemplo: Piernas del lunes"></div>
  <div>${r.items.map((x, k) => { const [c, u] = campoDe(x), pas = (q, v, t) => `<div class="pas"><button class="red" data-a="ruPas" data-k="${k}" data-c="${q}" data-d="-1" aria-label="Menos ${t}">−</button><span class="num">${v} <small>${t}</small></span><button class="red" data-a="ruPas" data-k="${k}" data-c="${q}" data-d="1" aria-label="Más ${t}">+</button></div>`; return `<div class="ruit"><span class="mini">${FIG.svg(EJ[x.id], .25)}</span><b>${EJ[x.id].n}</b><div class="mueve"><button class="red" data-a="ruSube" data-k="${k}" aria-label="Subir ${EJ[x.id].n}" ${k ? '' : 'disabled'}>${ic('subir')}</button><button class="red" data-a="ruSaca" data-k="${k}" aria-label="Quitar ${EJ[x.id].n}">${ic('x')}</button></div><div class="pasl">${c === 'min' ? '' : pas('series', x.series, x.series === 1 ? 'serie' : 'series')}${pas(c, x[c], u)}</div></div>`; }).join('') || '<p class="mut">Agrega los ejercicios en el orden en que los haces.</p>'}</div>
  <button class="b" data-a="ruElegir">${ic('mas')}Agregar ejercicios</button>${r.items.length ? `<p class="mut">Dura unos ${minRut(r.items)} minutos con los descansos.</p>` : ''}${err(r.err)}
  <div class="botonera"><button class="b pri gr" style="flex:1" data-a="ruGuarda" ${r.items.length ? '' : 'disabled'}>Guardar rutina</button>${r.id ? `<button class="b gr" data-a="ruBorra" aria-label="Eliminar rutina">${ic('basura')}</button>` : ''}</div>`;
}
function ruLista() {
  const r = U.ru, q = sinTildes(r.q).trim(), l = puedo().filter(e => (!r.z || e.zona === r.z) && (!q || sinTildes(`${e.n} ${e.equipo} ${e.musc}`).includes(q))).sort((a, b) => (b.lugar === P().lugar) - (a.lugar === P().lugar));
  return l.map(e => `<button class="fila" data-a="ruPon" data-id="${e.id}" aria-pressed="${r.items.some(x => x.id === e.id)}"><span class="mini">${FIG.svg(e, .25)}</span><span class="cu"><b>${e.n}</b><span>${e.equipo}</span></span>${ic(r.items.some(x => x.id === e.id) ? 'ok' : 'mas')}</button>`).join('') || '<p class="mut">No hay ejercicios con ese nombre.</p>';
}
function abreRut(x) { U.ru = { modo: 'lista', n: '', items: [], q: '', z: '', idea: '', ...x }; abre(U.ru.id ? 'Editar rutina' : U.ru.modo === 'pedir' ? 'Pedir una rutina' : 'Armar rutina', hRutina); }
function ruVa(m, t) { U.ru.modo = m; U.h.t = t || (U.ru.id ? 'Editar rutina' : 'Tu rutina'); pintaHoja(); hoja.scrollTop = 0; }

/* ---------- otra actividad ---------- */
function hActividad() {
  const a = U.ac;
  return `<div class="desl tresf">${Object.entries(DEPORTES).map(([k, [n]]) => `<button class="chip" data-a="acTipo" data-t="${k}" aria-pressed="${a.tipo === k}">${n}</button>`).join('')}</div><p class="mut">${DEPORTES[a.tipo][0]}: ${DEPORTES[a.tipo][2][0].toLowerCase() + DEPORTES[a.tipo][2].slice(1)}.</p>${medida('acMin', 'Tiempo', 'min', a.min, 5, 180)}<div class="total"><span>Gasto aproximado</span><b class="num" id="acK">${nf(kcalDeporte(a.tipo, a.min, P().peso))} kcal</b></div><button class="b pri gr anc" data-a="acGuarda">Anotar ${U.tab === 'hoy' && U.dia !== fechaISO() ? 'en ' + nombreDia(U.dia) : 'hoy'}</button><p class="mut peq">No sube tu máximo de comida: tu nivel de actividad ya está en el cálculo.</p>`;
}

/* ---------- discos de la barra ---------- */
const conBarra = e => /y barra|smith|prensa/i.test(e.equipo);
function hDiscos() {
  const t = parseFloat(U.di.t) || 0, b = U.di.b, d = discos(t, b), AL = { 20: 74, 15: 66, 10: 56, 5: 44, 2.5: 34, 1.25: 26 }; let x = 92;
  return `<div class="campo"><label for="diT">Peso total que quieres levantar</label><input type="number" inputmode="decimal" step="any" id="diT" value="${esc(U.di.t)}"></div><div class="grupo"><b>La barra pesa</b><div class="seg" role="group" aria-label="Peso de la barra">${[[20, '20 kg'], [15, '15 kg'], [10, '10 kg'], [0, 'No cuenta']].map(([v, n]) => `<button data-a="diBarra" data-v="${v}" aria-pressed="${b === v}" style="padding:0 6px">${n}</button>`).join('')}</div></div>
  <div id="diRes">${d ? `<svg class="barrad" viewBox="0 0 260 96" role="img" aria-label="Discos por lado"><path d="M0 48H84" class="acero"/><path d="M84 48H258" class="acero gr"/><rect x="80" y="36" width="8" height="24" rx="3" class="tope"/>${d.lado.slice(0, 9).map(v => { const w = v >= 10 ? 17 : v >= 5 ? 14 : 11, r = `<rect x="${x}" y="${48 - AL[v] / 2}" width="${w}" height="${AL[v]}" rx="4" class="disco d${String(v).replace('.', '_')}"/>`; x += w + 2; return r; }).join('')}</svg><p class="num" style="font-size:22px">${d.lado.length ? `Por lado: ${d.lado.map(v => nf(v, 2)).join(' + ')}` : 'Solo la barra'}</p>${d.falta ? `<p class="mut">Con discos normales llegas a ${nf(t - d.falta, 2)} kg.</p>` : ''}` : `<p class="mut">La barra sola ya pesa ${b} kg.</p>`}</div>`;
}

/* ---------- sesión ---------- */
const lleva = e => e.tipo === 'reps' && /mancuerna|barra|máquina|polea|mochila|botella/i.test(e.equipo) && e.id !== 'dominada';
const segundos = () => S ? ((S.pausadoEn || Date.now()) - S.ini - S.pausa) / 1000 : 0;
const guardaS = () => ALMACEN.sesion.pon(S || undefined);
function creaSets(x) {
  const e = EJ[x.id], p = P(), w = entrenos().find(y => (y.ej || []).some(z => z.id === x.id && z.sets.some(s => !s.cal))), ant = w ? w.ej.find(z => z.id === x.id).sets.filter(s => !s.cal) : [], sug = w && w.esfuerzo !== 1 && lleva(e) ? progresion(ant, x.series, x.reps, e.zona) : null;
  return { id: x.id, desc: p.descansos?.[x.id] ?? x.desc, ok: false, ant, sug, sets: Array.from({ length: x.series }, (_, i) => { const u = ant[Math.min(i, ant.length - 1)]; return x.min ? { min: x.min, ok: false } : x.seg ? { seg: x.seg, ok: false } : { kg: lleva(e) ? u?.kg || '' : 0, reps: x.reps, ok: false }; }) };
}
function inicia(d, libre) {
  const p = P(); if (cuidados(p).medico && p.visto !== firmaSalud(p)) { U.espera = [d, libre]; return abre('Antes de entrenar', hMedico); }
  cierra(); const gym = d.items.filter(x => EJ[x.id].lugar === 'gym').length >= d.items.length / 2;
  S = { id: uid(), ini: Date.now(), pausa: 0, pausadoEn: null, nombre: d.nombre, libre: !!libre, lugar: libre ? gym ? 'gym' : 'casa' : p.lugar, nivel: nivelSeguro(p), i: 0, ej: d.items.map(creaSets), timer: null }; guardaS(); U.verSesion = true; pinta(true);
}
/* La pantalla no se apaga mientras entrenas, si el teléfono lo permite. */
let candado = null;
async function pantallaViva() {
  const q = !!(S && U.verSesion && !document.hidden);
  try { if (q && !candado) { candado = 'pidiendo'; candado = await navigator.wakeLock.request('screen'); candado.addEventListener('release', () => { candado = null; }); } else if (!q && candado?.release) { candado.release(); candado = null; } } catch { candado = null; }
}
function vSesion() {
  const x = S.ej[S.i], e = EJ[x.id], n = S.ej.length, hechos = S.ej.filter(y => y.ok).length, kg = lleva(e);
  return `<main class="sesion"><div class="pista"><div class="cont"><header class="arriba"><button class="red" data-a="minimiza" aria-label="Volver sin terminar">${ic('abajo')}</button><span class="num reloj" id="rel">${reloj(segundos())}</span><button class="b" style="background:rgba(42,15,11,.24);color:#fff;min-height:44px;padding:0 14px" data-a="pausa">${ic(S.pausadoEn ? 'play' : 'pausa')}${S.pausadoEn ? 'Seguir' : 'Pausar'}</button></header>
    <div class="tramos" role="group" aria-label="Ejercicios">${S.ej.map((y, i) => `<button class="${y.ok ? 'ok' : ''}" data-a="irEj" data-i="${i}" ${i === S.i ? 'aria-current="step"' : ''} aria-label="${EJ[y.id].n}${y.ok ? ', completado' : ''}"><i></i></button>`).join('')}</div></div></div>
  <div class="cont dosc alto" style="width:100%;align-content:start;padding-inline:0"><div class="escena">${FIG.svg(e, .2, S.pausadoEn ? '' : 'viva')}</div><div style="padding:18px 18px 26px;display:grid;gap:14px;align-content:start"><div><p class="mut" style="font-weight:600">Ejercicio ${S.i + 1} de ${n}</p><h1 style="font-size:30px">${e.n}</h1><p class="mut">${e.musc}. ${e.equipo}.</p></div>
    ${cuidados(P()).respira ? '<div class="nota lin2"><span>Debes poder decir una frase completa. Si no puedes, baja el ritmo.</span><button class="b" data-a="ahogo">Me falta el aire</button></div>' : ''}
    ${x.sug ? `<div class="nota al lin2"><span>La última vez completaste todo con ${nf(x.ant[0].kg, 1)} kg. Hoy prueba con ${nf(x.sug, 1)} kg.</span><button class="b cla" data-a="usaSug">Usar</button></div>` : ''}
    <div class="series ${kg ? '' : 'sin'}"><div class="serie th" aria-hidden="true"><span>Serie</span><span>Anterior</span>${kg ? '<span>Kilos</span>' : ''}<span>${{ min: 'Minutos', seg: 'Segundos' }[e.tipo] || 'Reps'}</span><span></span></div>${x.sets.map((s, k) => { const c = campoDe(s)[0], nn = x.sets.slice(0, k + 1).filter(y => !y.cal).length, a = !s.cal && x.ant?.[nn - 1], et = s.cal ? 'calentamiento' : 'serie ' + nn; return `<div class="serie ${s.ok ? 'hecha' : ''}"><b>${s.cal ? 'C' : nn}</b>${a ? `<button class="ante" data-a="copiaAnt" data-k="${k}" data-n="${nn - 1}" aria-label="Usar lo anterior: ${setTx(a)}">${a.kg && !kg ? a.reps : setTx(a)}</button>` : '<span class="ante">–</span>'}${kg ? `<input type="number" inputmode="decimal" step="any" id="s${k}k" value="${s.kg}" placeholder="0" data-set="${k}" data-c="kg" aria-label="Kilos, ${et}">` : ''}<input type="number" inputmode="${c === 'min' ? 'decimal' : 'numeric'}" step="any" id="s${k}${c[0]}" value="${s[c]}" data-set="${k}" data-c="${c}" aria-label="${{ min: 'Minutos', seg: 'Segundos', reps: 'Repeticiones' }[c]}, ${et}"><button class="ok-b" data-a="set" data-k="${k}" aria-pressed="${s.ok}" aria-label="${s.ok ? 'Desmarcar' : 'Marcar'} ${et}">${ic('ok')}</button></div>`; }).join('')}
    <div class="botonera" style="margin-top:8px;gap:2px 10px">${e.tipo !== 'reps' ? `<button class="b" data-a="crono">${ic('play')}Usar cronómetro</button>` : ''}${e.tipo !== 'min' ? `<button class="tx" data-a="masSerie">${ic('mas')}Otra serie</button>${x.sets.length > 1 ? '<button class="tx" data-a="menosSerie">Quitar serie</button>' : ''}` : ''}${kg && !x.sets.some(s => s.cal) ? '<button class="tx" data-a="calienta">Calentamiento</button>' : ''}${conBarra(e) ? '<button class="tx" data-a="discos">Discos</button>' : ''}</div></div>
    ${e.tipo !== 'min' ? `<div class="lin2"><span class="mut">Descanso entre series</span><div class="pas"><button class="red" data-a="descanso" data-d="-15" aria-label="15 segundos menos">−</button><span class="num">${reloj(x.desc)}</span><button class="red" data-a="descanso" data-d="15" aria-label="15 segundos más">+</button></div></div>` : ''}
    <div class="campo"><label for="notaEj" class="peq mut" style="font-weight:600">Tu nota para este ejercicio</label><input type="text" id="notaEj" data-nota="${x.id}" maxlength="80" value="${esc(P().notas?.[x.id] || '')}" placeholder="Altura del asiento, agarre, disco…"></div>
    <div class="botonera"><button class="b" data-a="verEj" data-id="${x.id}">${e.maquina ? 'No tengo esta máquina' : 'Cambiar ejercicio'}</button></div>
    </div><div class="tecnica"><h2>Cómo se hace</h2><ol class="pasos">${e.pasos.map(t => `<li>${t}</li>`).join('')}</ol><p class="nota"><b>Ojo:</b> ${e.ojo}</p></div></div>
  <footer><div class="cont" id="pieS">${pieSesion(x, hechos, n)}</div></footer></main>`;
}
function pieSesion(x, hechos, n) {
  const t = S.timer;
  return `${t ? `<div class="crono"><span>${t.tipo === 'desc' ? 'Descansa' : 'Dale'}</span><b class="num" id="cro">${reloj(Math.max(0, (t.fin - Date.now()) / 1000))}</b><button class="b" data-a="mas15">+15 s</button><button class="b" data-a="saltaT">${t.tipo === 'desc' ? 'Saltar' : 'Parar'}</button></div>` : ''}<div class="botonera"><button class="b pri gr" style="flex:1" data-a="completa">${x.ok ? 'Siguiente ejercicio' : ic('ok') + 'Completar ejercicio'}</button><button class="b gr" data-a="terminar" ${hechos || S.ej.some(y => y.sets.some(s => s.ok)) ? '' : 'disabled'}>${hechos === n ? 'Finalizar' : 'Terminar'}</button></div>`;
}
function marcaSet(k, v) {
  const x = S.ej[S.i], s = x.sets[k]; s.ok = v ?? !s.ok; x.ok = x.sets.every(y => y.ok); S.timer = null;
  if (s.ok && x.desc && !x.ok) S.timer = { tipo: 'desc', fin: Date.now() + x.desc * 1000 };
}
function avisaRecord(k) {
  const x = S.ej[S.i], s = x.sets[k], e = EJ[x.id]; if (!s.ok || s.cal || e.tipo === 'min') return;
  const n = v => ({ kg: parseFloat(v.kg) || 0, reps: parseFloat(v.reps) || 0, ...(v.seg !== undefined ? { seg: parseFloat(v.seg) || 0 } : {}) }), antes = marcas(entrenos())[x.id], previas = marcas([{ ej: [{ id: x.id, sets: x.sets.filter((y, i) => y.ok && i !== k && !y.cal).map(n) }] }])[x.id], v = marcas([{ ej: [{ id: x.id, sets: [n(s)] }] }])[x.id];
  if (antes && supera(v, antes) && supera(v, previas)) aviso(`¡Récord! ${marcaTx(v)}`);
}
function completa() {
  const x = S.ej[S.i]; if (!x.ok) { x.sets.forEach(s => s.ok = true); x.ok = true; }
  S.timer = null; const sig = S.ej.findIndex((y, i) => i > S.i && !y.ok), j = sig >= 0 ? sig : S.ej.findIndex(y => !y.ok);
  if (j < 0) return termina(); S.i = j; S.timer = x.desc ? { tipo: 'desc', fin: Date.now() + Math.max(45, x.desc) * 1000 } : null; guardaS(); pinta(true);
}
function pita() { try { navigator.vibrate?.(300); const c = U.audio ??= new (window.AudioContext || window.webkitAudioContext)(), o = c.createOscillator(), g = c.createGain(); o.frequency.value = 880; g.gain.setValueAtTime(.18, c.currentTime); g.gain.exponentialRampToValueAtTime(.001, c.currentTime + .5); o.connect(g).connect(c.destination); o.start(); o.stop(c.currentTime + .5); } catch { /* sin sonido */ } }
function late() {
  if (!S || !U.verSesion || S.pausadoEn) return;
  const r = $('#rel'); if (r) r.textContent = reloj(segundos());
  const t = S.timer; if (!t) return;
  const q = (t.fin - Date.now()) / 1000, c = $('#cro'); if (c) c.textContent = reloj(Math.max(0, q));
  if (q <= 0) { S.timer = null; if (q > -5) pita(); if (t.tipo === 'trab') { S.i = t.i; marcaSet(t.k, true); } guardaS(); if (!document.activeElement?.matches('#app input')) pinta(); else { const p = $('#pieS'); if (p) p.innerHTML = pieSesion(S.ej[S.i], S.ej.filter(y => y.ok).length, S.ej.length); } }
}
setInterval(late, 500);
function calcula(w) { const r = caloriasEntreno({ peso: P().peso, lugar: w.lugar, esfuerzo: w.esfuerzo, minFuerza: w.minF, cardio: w.cardio }); return { ...w, kcal: r.kcal, kmin: r.min, kmax: r.max }; }
function termina() {
  const dur = Math.round(segundos()), num = v => parseFloat(v) || 0;
  const ej = S.ej.map(x => ({ id: x.id, sets: x.sets.filter(s => s.ok).map(s => s.min !== undefined ? { min: num(s.min) } : s.seg !== undefined ? { seg: num(s.seg) } : { kg: num(s.kg), reps: num(s.reps), ...(s.cal ? { cal: 1 } : {}) }) })).filter(x => x.sets.some(s => !s.cal));
  const cardio = ej.filter(x => EJ[x.id].tipo === 'min').map(x => ({ met: EJ[x.id].met, min: Math.min(180, x.sets[0].min) })), mc = cardio.reduce((a, c) => a + c.min, 0);
  const est = S.ej.filter(x => EJ[x.id].tipo !== 'min').reduce((a, x) => a + x.sets.filter(s => s.ok).length * ((num(s0(x).seg) || num(s0(x).reps) * 4) + x.desc) / 60 + .5, 0);
  const minF = limita(dur / 60 - mc, est * .6, est * 1.7), prev = entrenos();
  const w = calcula({ fecha: fechaISO(new Date(S.ini)), ts: S.ini, dur, nombre: S.nombre, lugar: S.lugar, nivel: S.nivel, esfuerzo: 2, minF: Math.round(minF * 10) / 10, cardio, ej, hechos: S.ej.filter(x => x.ok).length, total: S.ej.length, series: ej.reduce((a, x) => a + x.sets.filter(s => !s.cal).length, 0), ...(S.libre ? { libre: true } : {}), vol: Math.round(ej.reduce((a, x) => a + x.sets.filter(s => !s.cal).reduce((b, s) => b + (s.kg || 0) * (s.reps || 0), 0), 0)) });
  const antes = marcas(prev), ahora = marcas([w]), rec = []; let nuevas = 0;
  for (const id in ahora) if (EJ[id].tipo !== 'min') { if (!antes[id]) nuevas++; else if (supera(ahora[id], antes[id])) rec.push([EJ[id].n, marcaTx(antes[id]), marcaTx(ahora[id])]); }
  if (prev.length) { const mx = k => Math.max(...prev.map(y => y[k] || 0)); if (w.dur > mx('dur')) rec.push(['Entreno más largo', reloj(mx('dur')), reloj(w.dur)]); if (w.vol > mx('vol') && mx('vol')) rec.push(['Más peso movido', nf(mx('vol')) + ' kg', nf(w.vol) + ' kg']); }
  U.fin = { id: S.id, rec, nuevas }; ALMACEN.pon('entrenos', S.id, w); S = null; guardaS(); U.verSesion = false; U.dia = fechaISO(); pinta(true);
}
const s0 = x => x.sets[0] || {};
function vFin() {
  const w = ALMACEN.uno('entrenos', U.fin.id); if (!w) { U.fin = null; return vTabs(); }
  return `<main class="finde"><div class="pista">${CARRILES}<div class="cont dosc" style="padding-block:26px 8px"><div><h1 style="font-size:clamp(48px,13vw,80px);font-weight:900">Finalizado</h1><p style="font-size:19px;font-weight:600;margin-top:8px">${esc(w.nombre)}. ${w.hechos === w.total ? 'Completaste todo.' : `Hiciste ${w.hechos} de ${w.total} ejercicios completos.`}</p>
    <div class="findos"><div><b class="num">${reloj(w.dur)}</b>de entreno</div><div><b class="num">${nf(w.kcal)}</b>kcal aproximadas</div><div><b class="num">${w.series}</b>series</div><div><b class="num">${w.vol ? nf(w.vol) : w.ej.length}</b>${w.vol ? 'kg movidos en total' : 'ejercicios'}</div></div></div><svg class="fig viva" viewBox="-44 -40 328 240" role="img" aria-label="${PORTADA.n}" data-fig="portada" style="max-width:420px;margin-inline:auto">${FIG.dentro(PORTADA, .5)}</svg></div></div>
  <div class="cont sec" style="display:grid;gap:22px;align-content:start"><div class="grupo"><h2>¿Cómo te salieron los ejercicios?</h2><p class="mut">La técnica y el ritmo cambian lo que gastas, así que ajustamos el promedio.</p><div class="ops">${[[1, 'Me costó hacerlos bien', 'Movimientos cortos o muchas pausas'], [2, 'Bien', 'Buena técnica casi todo el tiempo'], [3, 'Muy bien y con intensidad', 'Recorrido completo y poco descanso']].map(([k, t, d]) => `<button class="op" data-a="esfuerzo" data-e="${k}" aria-pressed="${w.esfuerzo === k}" style="${w.esfuerzo === k ? 'background:var(--rojo);color:#fff' : ''}"><span class="cu" style="${w.esfuerzo === k ? 'color:#fff' : ''}"><b>${t}</b>${d}</span></button>`).join('')}</div><p>Gastaste cerca de <b>${nf(w.kcal)} kcal</b>, entre ${nf(w.kmin)} y ${nf(w.kmax)}.</p></div>
  <div class="grupo"><h2>Récords</h2>${U.fin.rec.length ? `<table class="tabla"><thead><tr><th>Marca</th><th>Antes</th><th>Hoy</th></tr></thead><tbody>${U.fin.rec.map(r => `<tr><td>${esc(r[0])}</td><td>${r[1]}</td><td><b>${r[2]}</b></td></tr>`).join('')}</tbody></table>` : `<p>${U.fin.nuevas ? `Guardamos ${U.fin.nuevas} ${U.fin.nuevas === 1 ? 'primera marca' : 'primeras marcas'}. La próxima vez vas por superarlas.` : 'Hoy no hubo récord, pero sumaste un entreno más.'}</p>`}</div>
  <div class="grupo"><h2>Lo que trabajaste</h2><div class="mapac">${CUERPO.svg(Object.fromEntries(Object.entries(seriesPorZona([w], EJ)).map(([k, v]) => [k, v < 2 ? 1 : v < 4 ? 2 : 3])), 'Músculos trabajados en este entreno')}</div></div><p class="nota">Hoy tu meta de agua sube medio litro.</p><button class="b pri gr anc" data-a="finOk">Listo</button></div></main>`;
}

/* ---------- progreso ---------- */
function racha() { const s = new Set([...ALMACEN.lista('comidas'), ...ALMACEN.lista('entrenos'), ...activ()].map(x => x.fecha)); let d = fechaISO(), n = 0; if (!s.has(d)) d = sumaDias(d, -1); while (s.has(d)) { n++; d = sumaDias(d, -1); } return n; }
const ult7 = () => Array.from({ length: 7 }, (_, i) => { const f = sumaDias(fechaISO(), i - 6), s = suma(comidasDe(f)); return { f, v: Math.round(s.kcal), p: s.p, a: agua(f), mov: entrenos().some(e => e.fecha === f) || activ().some(a => a.fecha === f) }; });
const pesosOrd = () => ALMACEN.lista('pesos').sort((a, b) => a.fecha < b.fecha ? -1 : 1);
const fechaCorta = f => new Date(f + 'T12:00').toLocaleDateString('es', { day: 'numeric', month: 'short' });
/* Barras de calorías: por día en 7 y 30 días, promedio por semana en 3 meses. */
function serieKcal(n) {
  const k = kcalPorDia(), h = fechaISO();
  if (n < 90) return Array.from({ length: n }, (_, i) => { const f = sumaDias(h, i - n + 1), v = Math.round(k[f] || 0); return { v, e: n === 7 ? (i === 6 ? 'Hoy' : new Date(f + 'T12:00').toLocaleDateString('es', { weekday: 'short' }).slice(0, 3)) : (n - 1 - i) % 6 ? '' : fechaCorta(f).split(' ')[0], t: `${nombreDia(f)}: ${nf(v)} kcal`, dias: v ? 1 : 0 }; });
  return Array.from({ length: 13 }, (_, i) => { const f0 = sumaDias(h, (i - 13) * 7 + 1), l = Array.from({ length: 7 }, (_, j) => k[sumaDias(f0, j)]).filter(Boolean), v = l.length ? Math.round(l.reduce((a, b) => a + b) / l.length) : 0; return { v, e: i % 4 ? '' : fechaCorta(f0), t: `Semana del ${fechaCorta(f0)}: ${nf(v)} kcal al día`, dias: l.length }; });
}
function semanaVista() {
  const d = ult7(), m = M(), est = (v, ok) => v ? ok ? 'si' : 'casi' : 'no', F = [
    ['Calorías', x => est(x.v, x.v <= m.kcal * 1.05), 'Comiste dentro de tu máximo'], ['Proteína', x => est(x.p, x.p >= m.prot * .9), 'Llegaste a tu proteína'], ['Agua', x => est(x.a, x.a >= metaAgua(x.f, m)), 'Cumpliste tu agua'], ['Movimiento', x => est(x.mov, true), 'Entrenaste o te moviste'],
  ], tx = { si: 'cumplido', casi: 'a medias', no: 'sin anotar' };
  return `<table class="semv"><thead><tr><th><span class="oculto">Meta</span></th>${d.map((x, i) => `<th>${i === 6 ? 'Hoy' : new Date(x.f + 'T12:00').toLocaleDateString('es', { weekday: 'short' }).slice(0, 2)}</th>`).join('')}</tr></thead><tbody>${F.map(([n, f]) => `<tr><th>${n}</th>${d.map(x => { const e = f(x); return `<td><i class="${e}">${e === 'si' ? ic('ok') : ''}</i><span class="oculto">${tx[e]}</span></td>`; }).join('')}</tr>`).join('')}</tbody></table>`;
}
function calendario() {
  const h = fechaISO(), mes = U.mes || h.slice(0, 7), [y, m] = mes.split('-').map(Number), n = new Date(y, m, 0).getDate(), ini = (new Date(y, m - 1, 1).getDay() + 6) % 7, k = kcalPorDia(), en = new Set(entrenos().map(e => e.fecha)), ac = new Set(activ().map(a => a.fecha)), t = new Date(y, m - 1, 1, 12).toLocaleDateString('es', { month: 'long', year: 'numeric' });
  const cu = [...en].filter(f => f.startsWith(mes)).length;
  return `<div class="cab" style="flex-wrap:nowrap"><h2>${t[0].toUpperCase() + t.slice(1)}</h2><div style="display:flex"><button class="red" data-a="mes" data-d="-1" aria-label="Mes anterior">${ic('izq')}</button><button class="red" data-a="mes" data-d="1" aria-label="Mes siguiente" ${mes >= h.slice(0, 7) ? 'disabled style="opacity:.35"' : ''}>${ic('der')}</button></div></div>
    <div class="cal">${['L', 'M', 'M', 'J', 'V', 'S', 'D'].map(x => `<span class="mut peq" aria-hidden="true">${x}</span>`).join('')}${'<i></i>'.repeat(ini)}${Array.from({ length: n }, (_, i) => { const f = `${mes}-${String(i + 1).padStart(2, '0')}`, e = en.has(f), a = ac.has(f); return `<button data-a="verDia" data-f="${f}" class="${e ? 'e' : a ? 'a' : ''} ${f === h ? 'h' : ''}" ${f > h ? 'disabled' : ''} aria-label="${fechaCorta(f)}${e ? ', entrenaste' : a ? ', otra actividad' : ''}${k[f] ? ', comida anotada' : ''}">${i + 1}${k[f] ? '<u></u>' : ''}</button>`; }).join('')}</div>
    <p class="mut peq" style="margin-top:10px">${cu ? `${cu} ${cu === 1 ? 'día entrenado' : 'días entrenados'} este mes. ` : ''}Relleno: entrenaste. Borde: otra actividad. Punto: anotaste comida.</p>`;
}
function musculosSemana() {
  const z = seriesPorZona(entrenos().filter(e => e.fecha > sumaDias(fechaISO(), -7)), EJ), hay = Object.keys(z).length, mx = Math.max(12, ...Object.values(z));
  return `<div class="cab"><h2>Músculos de tu semana</h2></div><div class="musc"><div class="mapac">${CUERPO.svg(CUERPO.de(z), 'Músculos trabajados en los últimos 7 días')}</div><div><table class="barrasm"><tbody>${Object.entries(CUERPO.N).map(([k, n]) => `<tr><th>${n}</th><td><span class="pista2"><i class="m${CUERPO.nivel(z[k])}" style="width:${(z[k] || 0) / mx * 100}%"></i></span></td><td class="num">${nf(z[k] || 0, 1)}</td></tr>`).join('')}</tbody></table><p class="mut peq" style="margin-top:10px">${hay ? 'Series en los últimos 7 días. Las que un músculo solo ayuda a hacer cuentan media. Para ganar músculo, una referencia habitual es llegar a 10 o más por semana.' : 'Cuando entrenes, aquí verás qué músculos trabajaste y cuáles te faltan.'}</p></div></div>`;
}
function textoPeso(p, ps) {
  if (sinPesoMeta(p)) return ''; if (!p.meta) return `<button class="b" data-a="meta">Poner un peso meta</button>`;
  const f = p.meta - p.peso, r = ritmoReal(ps, fechaISO()), cam = camino(p, p.meta, fechaISO()), ok = r && Math.sign(r) === Math.sign(f) && Math.abs(r) > .05, sem = ok ? f / r : 0;
  const t = Math.abs(f) < .3 ? '¡Llegaste a tu peso meta! Cambia tu objetivo a «Mantenerme sano» para quedarte ahí.' : ok && sem < 156 ? `Te faltan ${nf(Math.abs(f), 1)} kg. Vas a ${nf(Math.abs(r), 1)} kg por semana: llegarías cerca del ${fechaLarga(sumaDias(fechaISO(), Math.ceil(sem) * 7))}.` : cam ? `Te faltan ${nf(Math.abs(f), 1)} kg. Siguiendo el plan llegarías cerca del ${fechaLarga(cam.fecha)}.` : `Te faltan ${nf(Math.abs(f), 1)} kg, ${f < 0 && M().frenado ? 'pero por tu salud no aplicamos recorte de calorías. Revisa ese peso con tu médico.' : `pero tu objetivo actual es ${OBJETIVOS[p.objetivo].n.toLowerCase()}. Para ${f < 0 ? 'bajar' : 'subir'}, cámbialo en tu perfil.`}`;
  return `<p>${t}</p>${r && r < -p.peso * .01 ? '<p class="nota al">Estás bajando más de 1 % de tu peso por semana. Es muy rápido: come más cerca de tu máximo y consúltalo con un profesional.</p>' : ''}<button class="tx" data-a="meta" style="justify-self:start">Cambiar peso meta</button>`;
}
function vProgreso() {
  const p = P(), m = M(), h7 = sumaDias(fechaISO(), -7), e = entrenos(), sem = e.filter(x => x.fecha > h7), quem = [...sem, ...activ().filter(x => x.fecha > h7)].reduce((s, x) => s + x.kcal, 0), d = serieKcal(U.per), con = d.filter(x => x.v), nd = con.reduce((s, x) => s + x.dias, 0), mc = marcas(e), ps = pesosOrd(), dif = ps.length > 1 ? ps[ps.length - 1].kg - ps[0].kg : 0;
  const hist = [...e.map(x => ({ ...x, tit: x.nombre, det: `${nombreDia(x.fecha)}, ${reloj(x.dur)}, ${x.series} series`, a: 'borraE' })), ...activ().map(x => ({ ...x, tit: DEPORTES[x.tipo]?.[0] || 'Actividad', det: `${nombreDia(x.fecha)}, ${x.min} minutos`, a: 'borraA' }))].sort((a, b) => a.fecha === b.fecha ? b.ts - a.ts : a.fecha < b.fecha ? 1 : -1);
  const ver = U.todo ? hist.slice(0, 100) : hist.slice(0, 7);
  return `<div class="pista">${CARRILES}<div class="cont"><header class="arriba"><h1>Progreso</h1><button class="red" data-a="perfil" aria-label="Mi perfil">${ic('persona')}</button></header><div class="macros" style="padding-top:8px"><div><b class="num" style="font-size:clamp(30px,9.5vw,44px);line-height:1.1">${racha()}</b>${racha() === 1 ? 'día seguido' : 'días seguidos'} anotando</div><div><b class="num" style="font-size:clamp(30px,9.5vw,44px);line-height:1.1">${sem.length}<small style="font-size:.5em"> de ${p.dias}</small></b>entrenos en 7 días</div><div><b class="num" style="font-size:clamp(30px,9.5vw,44px);line-height:1.1">${nf(quem)}</b>kcal quemadas en 7 días</div></div></div></div>
  <div class="cont dosc alto"><section class="sec"><div class="cab"><h2>Tus últimos 7 días</h2></div>${semanaVista()}<p class="mut peq" style="margin-top:10px">Lleno: meta cumplida. Borde: anotaste, pero no llegaste o te pasaste.</p></section>
  <section class="sec"><h2>${con.length ? `Comiste ${nf(con.reduce((s, x) => s + x.v * x.dias, 0) / nd)} kcal al día en promedio` : 'Tus calorías'}</h2><p class="mut peq" style="margin:4px 0 12px">${con.length ? `Promedio de ${nd} ${nd === 1 ? 'día anotado' : 'días anotados'}. La línea marca tu máximo de ${nf(m.kcal)}.` : 'Anota tu primera comida para ver las barras.'}</p><div class="seg" role="group" aria-label="Periodo" style="margin-bottom:12px">${[[7, '7 días'], [30, '30 días'], [90, '3 meses']].map(([k, n]) => `<button data-a="per" data-v="${k}" aria-pressed="${U.per === k}">${n}</button>`).join('')}</div><div class="graf" data-graf="kcal"></div><details class="mas"><summary>Ver tabla</summary><table class="tabla"><thead><tr><th>${U.per === 90 ? 'Semana' : 'Día'}</th><th>Calorías</th></tr></thead><tbody>${con.map(x => { const [a, b] = x.t.split(': '); return `<tr><td>${a}</td><td>${b}</td></tr>`; }).join('')}</tbody></table></details></section></div>
  <div class="cont dosc alto"><section class="sec" style="padding-top:0"><h2>${ps.length > 1 ? `${dif === 0 ? 'Tu peso se mantiene' : `${dif < 0 ? 'Bajaste' : 'Subiste'} ${nf(Math.abs(dif), 1)} kg`} en ${nf(p.peso, 1)} kg`.replace(/^(Bajaste|Subiste)(.*) en (.*)$/, '$1$2 y pesas $3') : `Pesas ${nf(p.peso, 1)} kg`}</h2><p class="mut peq" style="margin:4px 0 14px">Anótalo una vez por semana, en la mañana. Tus calorías se recalculan solas.</p>${ps.length > 1 ? '<div class="graf" data-graf="peso"></div>' : ''}<form id="fPeso" class="une" style="margin:12px 0 14px"><input type="number" step="0.1" inputmode="decimal" id="kg" aria-label="Peso de hoy en kilos" placeholder="${nf(p.peso, 1)}"><button class="b pri">Anotar peso</button></form><div class="grupo">${textoPeso(p, ps)}</div></section>
  <section class="sec" style="padding-top:0">${calendario()}</section></div>
  <div class="cont"><section class="sec" style="padding-top:0">${musculosSemana()}</section></div>
  <div class="cont dosc alto"><section class="sec" style="padding-top:0"><div class="cab"><h2>Tus récords</h2></div>${Object.keys(mc).length ? `<div>${Object.entries(mc).filter(([id]) => EJ[id] && EJ[id].tipo !== 'min').map(([id, x]) => `<button class="fila" style="min-height:50px;padding:4px 0" data-a="ejercicio" data-id="${id}"><span class="cu"><b>${EJ[id].n}</b></span><span class="kc">${marcaTx(x)}</span>${ic('der')}</button>`).join('')}</div>` : '<div class="vacio"><p>Cuando completes tu primer entreno, aquí quedan tus mejores marcas.</p><button class="b pri" data-a="tab" data-t="gimnasio">Ir al gimnasio</button></div>'}</section>
  <section class="sec" style="padding-top:0"><div class="cab"><h2>Entrenos y actividades</h2><button class="tx" data-a="actividad">${ic('mas')}Anotar</button></div>${hist.length ? ver.map(x => filaMov(x.tit, x.det, x.kcal, x.a, x.id)).join('') + (hist.length > 7 ? `<button class="tx" data-a="todo">${U.todo ? 'Ver menos' : `Ver todos (${hist.length})`}</button>` : '') : '<p class="mut">Aún no hay nada anotado.</p>'}</section></div>`;
}
const hMeta = () => { const p = P(), [a, z] = pesoSano(p); return `<form id="fMeta" class="grupo" style="gap:14px" novalidate><div class="campo"><label for="metaKg">¿A qué peso quieres llegar?</label><input type="number" step="any" inputmode="decimal" id="metaKg" value="${p.meta || ''}" placeholder="Hoy pesas ${nf(p.peso, 1)} kg"></div><p class="mut peq">Como referencia general, para tu estatura va de ${a} a ${z} kg. Con mucho músculo puedes pesar más y estar bien.</p>${err(U.metaErr)}<button class="b pri gr anc">Guardar</button>${p.meta ? '<button type="button" class="tx" data-a="metaNo">Quitar peso meta</button>' : ''}</form>`; };
const porFecha = l => { const t = l.map(x => new Date(x.fecha + 'T12:00').getTime()), a = t[0], r = t[t.length - 1] - a || 1; return l.map((x, i) => ({ ...x, x: (t[i] - a) / r })); };
function grafica(el) {
  const g = el.dataset.graf;
  if (g === 'kcal') return GRAF.barras(el, { d: serieKcal(U.per), meta: M().kcal, titulo: 'Calorías por periodo' });
  if (g === 'camino') { const b = U.b, c = camino(b, b.meta, fechaISO()); if (!c) return; let kg = b.peso; const l = [kg]; for (let i = 0; i < c.sem; i++) { const m = metas({ ...b, peso: kg }); kg += (m.kcal - m.gasto) * 7 / 7700; l.push(kg); } l[l.length - 1] = b.meta; return GRAF.linea(el, { d: l.map((v, i) => ({ v, x: i / (l.length - 1), t: `${fechaCorta(sumaDias(fechaISO(), i * 7))}: ${nf(v, 1)} kg` })), u: ' kg', titulo: 'Peso estimado hasta tu meta', desde: 'Hoy', hasta: fechaCorta(c.fecha), puntos: false }); }
  if (g === 'ej') { const { id, k, u } = el.dataset, h = porFecha(historial(entrenos(), id).slice(-30)); return GRAF.linea(el, { d: h.map((x, i) => ({ v: x[k], x: h[h.length - 1].fecha === h[0].fecha ? i / (h.length - 1) : x.x, t: `${fechaCorta(x.fecha)}: ${nf(x[k], 1)}${u}` })), u, titulo: 'Historial del ejercicio', desde: fechaCorta(h[0].fecha), hasta: fechaCorta(h[h.length - 1].fecha) }); }
  const d = porFecha(pesosOrd().slice(-60)); GRAF.linea(el, { d: d.map(q => ({ v: q.kg, x: q.x, t: `${fechaCorta(q.fecha)}: ${nf(q.kg, 1)} kg` })), meta: sinPesoMeta(P()) ? 0 : P().meta, u: ' kg', titulo: 'Tu peso en el tiempo', desde: fechaCorta(d[0].fecha), hasta: fechaCorta(d[d.length - 1].fecha) });
}
const roGraf = new ResizeObserver(es => es.forEach(e => grafica(e.target)));
const globo = e => { document.querySelectorAll('.globo').forEach(g => g.remove()); const z = e.target.closest?.('.zona'); if (!z) return; const g = document.createElement('div'), G = z.closest('.graf'); g.className = 'globo'; g.textContent = z.dataset.gt; G.append(g); g.style.left = limita(+z.dataset.gx, g.offsetWidth / 2, G.clientWidth - g.offsetWidth / 2) + 'px'; g.style.top = z.dataset.gy + 'px'; };
for (const x of [app, hoja]) { x.addEventListener('pointerover', globo); x.addEventListener('pointerdown', globo); }

/* ---------- perfil ---------- */
function hPerfil() {
  const p = P(), m = M(), si = (l, o) => (l || []).map(x => o[x]).join(', ') || 'Nada marcado';
  return `<div class="total"><span>Máximo diario</span><b class="num">${nf(m.kcal)} kcal</b></div><table class="tabla"><tbody>${[['Datos', `${p.edad} años, ${nf(p.estatura)} cm, ${nf(p.peso, 1)} kg`], ['Objetivo', OBJETIVOS[p.objetivo].n], ['Actividad', ACTIVIDADES[p.actividad].n], ['Comida', DIETAS[p.dieta][0]], ['Evitas', [si(p.alergias, ALERGIAS), p.noGusta].filter(x => x && x !== 'Nada marcado').join(', ') || 'Nada marcado'], ['Salud', [si(p.salud, CONDICION), p.saludOtra].filter(x => x && x !== 'Nada marcado').join(', ') || 'Nada marcado'], ['Lesiones', si(p.lesiones, LESIONES)], ['Agua', `${lt(m.agua)} litros`], ...(p.meta ? [['Peso meta', `${nf(p.meta, 1)} kg`]] : [])].map(([a, b]) => `<tr><td class="mut">${a}</td><td>${esc(b)}</td></tr>`).join('')}</tbody></table>
  ${m.avisos.map(a => `<p class="nota">${esc(a)}</p>`).join('')}<button class="b pri anc" data-a="salud">${ic('chispa')}Salud y cuidados</button><button class="b anc" data-a="editar">Cambiar mis respuestas</button><claude-share hidden><button class="b anc">Compartir la app</button></claude-share>
  <details class="mas"><summary>Ponerla en tu pantalla de inicio</summary><div style="display:grid;gap:10px"><p>Así se abre con un toque, como cualquier app.</p><p><b>iPhone:</b> abre el enlace en Safari, toca Compartir y elige «Agregar a inicio».</p><p><b>Android:</b> abre el enlace en Chrome, toca los tres puntos y elige «Agregar a pantalla principal».</p></div></details>
  <details class="mas"><summary>Cómo se calculan los números</summary><div style="display:grid;gap:10px"><p><b>Calorías:</b> fórmula de Mifflin-St Jeor (1990) para adultos y de Henry (2005) para menores de 18, multiplicada por tu actividad. Para bajar grasa restamos 20 %, con un tope de 600 kcal; para definir, 12 %; para ganar músculo sumamos 10 %.</p><p><b>Agua:</b> 35 ml por kilo, entre 1,5 y 4 litros, más medio litro si entrenas.</p><p><b>Entreno:</b> los MET del <a href="https://pacompendium.com/conditioning-exercise" target="_blank" rel="noopener">Compendio de Actividad Física 2024</a> por tu peso y el tiempo. No las sumamos a tu máximo porque tu actividad ya está incluida; así no cuentas dos veces.</p><p><b>Peso meta:</b> avanza semana a semana con tus calorías, a razón de unas 7.700 kcal por kilo. Con tres semanas de pesos anotados usa tu ritmo real.</p><p><b>1RM estimado:</b> fórmula de Epley, solo con series de hasta 12 repeticiones.</p><p><b>Pulmones:</b> los cuidados fijos siguen consejos de <a href="https://medlineplus.gov/ency/patientinstructions/000036.htm" target="_blank" rel="noopener">MedlinePlus</a> para el asma y de la American Lung Association para la EPOC, en <a href="https://www.lung.org/lung-health-diseases/lung-disease-lookup/copd/living-with-copd/physical-activity" target="_blank" rel="noopener">ejercicio</a> y <a href="https://www.lung.org/lung-health-diseases/lung-disease-lookup/copd/living-with-copd/nutrition" target="_blank" rel="noopener">comida</a>. El análisis de Claude solo puede sumar cuidados, nunca quitar uno.</p><p><b>Alimentos:</b> valores aproximados de tablas de composición, por 100 g.</p><p>Todo es una estimación. Ajusta según cómo cambia tu peso en 2 o 3 semanas.</p></div></details>
  <p class="mut peq">${ALMACEN.estado === 'nube' ? 'Tus datos se guardan en tu cuenta, en un espacio que solo tú puedes leer.' : 'Tus datos se guardan solo en este navegador.'} Las fotos chicas quedan en este dispositivo.</p>
  ${U.borrar ? `<div class="nota al"><p>Se borran tu perfil, comidas, entrenos, rutinas y pesos. No se puede deshacer.</p><div class="botonera" style="margin-top:10px"><button class="b cla" data-a="borraSi">Borrar todo</button><button class="b lin" data-a="borraNo">Conservar</button></div></div>` : '<button class="tx" data-a="borraAsk">Borrar mis datos</button>'}`;
}

/* ---------- salud y cuidados ---------- */
/* Lo que cambió de verdad en el plan. Se arma con los datos, no con el texto de Claude. */
function cambiosTx(b) {
  const c = cuidados(b), t = [];
  if (c.medico) t.push('Permiso de tu médico antes de entrenar');
  if (c.nivel < 3) t.push(c.nivel === 1 ? 'Rutina en nivel básico' : 'Rutina hasta nivel intermedio');
  if (c.calienta) t.push(`${c.calienta} minutos de calentamiento suave`);
  if (c.descanso) t.push(`${c.descanso} segundos más de descanso entre series`);
  if (c.sinFuerte) t.push('Sin saltos ni los ejercicios más exigentes');
  if (c.evita.length) t.push(`Sin ejercicios que cargan ${lista(c.evita.map(k => LESIONES[k].toLowerCase()))}`);
  if (c.quita.length) t.push(`Quitamos ${lista(c.quita.map(k => EJ[k].n.toLowerCase()))}`);
  if (c.parejo) t.push('Comidas más chicas y parejas en el día');
  if (c.sinRecorte) t.push('Sin recorte de calorías');
  return t;
}
const lista = l => l.length < 2 ? l.join('') : l.slice(0, -1).join(', ') + ' y ' + l[l.length - 1];
const URGE = '<div class="nota al"><p>Habla con un médico antes de seguir con la dieta o el ejercicio. Si te está pasando ahora, llama al número de emergencias de tu país.</p></div>';
function hSalud() {
  const s = U.sa, b = s.b, pf = s.donde === 'perfil';
  if (s.modo === 'pensando') return `<div class="pens" role="status"><i></i><span>Claude está revisando lo que contaste. Puede tardar hasta un minuto.</span></div><button class="b" data-a="cierra">Cancelar</button>`;
  if (s.modo === 'preguntas') return `<p>Para cuidarte mejor, Claude necesita saber esto:</p><form id="fResp" style="display:grid;gap:20px">${s.preg.map((q, i) => `<fieldset class="grupo"><legend>${esc(q.q)}</legend>${q.op.length ? `<div class="chips">${[...q.op, 'No lo sé'].map(o => `<label class="chip"><input type="radio" name="r${i}" value="${esc(o)}">${esc(o)}</label>`).join('')}</div>` : `<input type="text" name="r${i}" maxlength="160" aria-label="${esc(q.q)}">`}</fieldset>`).join('')}<button class="b pri gr anc">Ver mis cuidados</button></form>`;
  if (s.modo === 'lista') {
    const c = s.cuidado, r = c.res, sec = (t, l) => l.length ? `<section><h3>${t}</h3><ul class="lis">${l.map(x => `<li>${esc(x)}</li>`).join('')}</ul></section>` : '', camb = cambiosTx({ ...b, cuidado: c });
    return `${r.urgencia === 'alta' ? URGE : ''}<p>${esc(r.resumen)}</p>${camb.length ? `<section class="nota"><h3>Lo que cambia en tu plan</h3><ul class="lis">${camb.map(x => `<li>${x}</li>`).join('')}</ul></section>` : ''}${sec('Al comer', r.comida)}${sec('Al entrenar', r.ejercicio)}${sec('Para y pide ayuda si…', r.alarma)}${sec('Pregúntale a tu médico', r.medico)}
    <p class="mut peq">Este análisis lo hizo Claude${c.fecha ? ' (' + fechaLarga(c.fecha) + ')' : ''} y puede equivocarse. No es un diagnóstico: no cambies remedios ni tratamientos sin tu médico.</p>
    ${s.nuevo ? `<button class="b pri gr anc" data-a="saUsa">Usar en mi plan</button><button class="b anc" data-a="cierra">No usar</button>` : `<button class="b anc" data-a="saForm">Cambiar mis respuestas de salud</button>`}`;
  }
  if (s.modo === 'falla') return `${err(s.err)}<p>Puedes seguir igual: lo que marcaste ya adapta tu plan. Lo que escribiste queda anotado y puedes analizarlo después en tu perfil, en «Salud y cuidados».</p>${IA.est.lista ? '<button class="b pri gr anc" data-a="saIr">Intentar de nuevo</button>' : ''}<button class="b anc" data-a="saSalta">Seguir sin análisis</button>`;
  const hay = cambiosTx(b);
  return `${hay.length ? `<section class="nota"><h3>Lo que ya cambia en tu plan</h3><ul class="lis">${hay.map(x => `<li>${x}</li>`).join('')}</ul></section>` : ''}<form id="fSalud" style="display:grid;gap:22px">${formSalud(b)}</form>${err(s.err)}${IA.est.lista ? `<button class="b pri gr anc" data-a="saIr">${ic('chispa')}${s.err ? 'Intentar de nuevo' : 'Analizar con Claude'}</button>` : ''}${pf ? `<button class="b ${IA.est.lista ? '' : 'pri gr '}anc" data-a="saGuarda">Guardar sin analizar</button>` : ''}<p class="mut peq">Esta app orienta, no reemplaza a tu médico ni a tu nutricionista.</p>`;
}
function leeSalud() {
  const f = hoja.querySelector('#fSalud'), b = U.sa.b; if (!f) return; const d = new FormData(f);
  b.salud = d.getAll('salud'); b.lesiones = d.getAll('lesiones'); b.saludOtra = String(d.get('saludOtra') || '').trim();
  if (b.cuidado && b.cuidado.firma !== firmaSalud(b)) b.cuidado = null;
}
async function analizaSalud(resp) {
  const s = U.sa, b = s.b, ctl = U.rc = new AbortController(); s.resp = resp; s.err = ''; s.modo = 'pensando'; abre('Salud y cuidados', hSalud);
  try {
    const n = (k, o) => (b[k] || []).map(x => o[x]);
    const x = await IA.salud({ resp, lista: EJERCICIOS, signal: ctl.signal, persona: { edad: b.edad, sexo: { h: 'hombre', m: 'mujer' }[b.sexo] || 'no lo dijo', estatura_cm: b.estatura, peso_kg: b.peso, objetivo: OBJETIVOS[b.objetivo]?.n, actividad: ACTIVIDADES[b.actividad]?.n, condiciones: n('salud', CONDICION), dolor_o_lesion: n('lesiones', LESIONES), en_sus_palabras: b.saludOtra || '', ...(b.dieta ? { dieta: DIETAS[b.dieta][0], alergias: n('alergias', ALERGIAS) } : {}), ...(b.nivel ? { nivel: NIVELES[b.nivel], entrena_en: b.lugar === 'casa' ? 'casa' : 'gimnasio' } : {}) } });
    if (ctl.signal.aborted || U.sa !== s) return;
    if (x.preg) { s.preg = x.preg; s.modo = 'preguntas'; } else { s.cuidado = { ...x, resp: resp || [], firma: firmaSalud(b), fecha: fechaISO() }; s.modo = 'lista'; s.nuevo = true; }
  } catch (e) { if (ctl.signal.aborted || U.sa !== s) return; s.err = IA.falla(e); s.modo = s.donde === 'preg' ? 'falla' : 'form'; }
  pintaHoja(); hoja.scrollTop = 0;
}
const guardaSalud = (b, x = {}) => guardaPerfil({ salud: b.salud || [], lesiones: b.lesiones || [], saludOtra: b.saludOtra || '', cuidado: b.cuidado || null, ...x });
function hMedico() {
  const s = P().salud || [], ahora = s.some(x => ['pecho', 'desmayo', 'ahogo'].includes(x));
  return `<p>Por lo que contaste de tu salud, primero pide a tu médico que te dé permiso para hacer ejercicio. Puedes mostrarle tu rutina y tus cuidados desde esta app.</p>${ahora ? '<p class="nota al">Si ahora tienes dolor en el pecho, te falta el aire estando quieto o te desmayaste, no entrenes: llama al número de emergencias de tu país.</p>' : ''}<button class="b pri gr anc" data-a="vistoSi">Mi médico ya me dio permiso</button><button class="b anc" data-a="cierra">Todavía no</button>`;
}
const hAhogo = () => `<ol class="pasos"><li><b>Para y siéntate derecho.</b> No te acuestes.</li><li><b>Usa tu inhalador de rescate</b> si te recetaron uno, como te indicó tu médico.</li><li><b>Respira lento:</b> toma aire por la nariz y bótalo con los labios juntos, como si soplaras una vela.</li><li><b>Espera 5 minutos.</b> Vuelve solo si el ahogo pasó por completo, y más suave.</li></ol>
  <p class="nota al">Llama al número de emergencias de tu país si no mejoras con el inhalador, te cuesta hablar, tienes los labios azulados o grises, o te duele el pecho.</p>
  <button class="b pri gr anc" data-a="ahogoFin">Terminar por hoy</button><button class="b anc" data-a="ahogoSi">Ya pasó, seguir suave</button>`;

/* ---------- marco, navegación y eventos ---------- */
const TABS = { hoy: ['Hoy', vHoy], comidas: ['Comidas', vComidas], gimnasio: ['Gimnasio', vGimnasio], progreso: ['Progreso', vProgreso] };
const vTabs = () => { const b = k => `<button data-a="tab" data-t="${k}" ${U.tab === k ? 'aria-current="page"' : ''}>${ic(k)}${TABS[k][0]}</button>`; return `<main class="marco">${TABS[U.tab][1]()}</main><nav class="tabs" aria-label="Secciones">${b('hoy')}${b('comidas')}<button class="foto" data-a="foto" aria-label="Foto del plato">${ic('foto')}</button>${b('gimnasio')}${b('progreso')}</nav>`; };
function pinta(arriba) {
  const y = scrollY, sx = $('#semana')?.scrollLeft, foco = document.activeElement?.id, ab = [...document.querySelectorAll('.dia')].map(d => d.open), av = U.tabPintada === U.tab;
  app.innerHTML = U.paso !== null ? vPreguntas() : !P() ? vPortada() : U.fin ? vFin() : S && U.verSesion ? vSesion() : vTabs();
  if (av && !arriba) document.querySelectorAll('.dia').forEach((d, i) => { if (i in ab) d.open = ab[i]; }); U.tabPintada = U.tab;
  scrollTo(0, arriba ? 0 : y); if (foco && !hoja.open && !arriba) document.getElementById(foco)?.focus({ preventScroll: true });
  const w = $('#semana'); if (w) w.scrollLeft = sx ?? w.querySelector('[aria-pressed=true]')?.offsetLeft - w.clientWidth / 2;
  roGraf.disconnect(); document.querySelectorAll('[data-graf]').forEach(g => roGraf.observe(g));
  const a = $('.anillo .av'); if (a) requestAnimationFrame(() => requestAnimationFrame(() => { a.style.strokeDashoffset = a.dataset.fin; }));
  if (P()) U.pct = Math.round(suma(comidasDe(U.dia)).kcal / M().kcal * 100);
  anima(); pantallaViva();
}
function ir(t, arriba = true) { U.tab = t; if (location.hash !== '#' + t) { try { history.replaceState(null, '', '#' + t); } catch { /* marco sin historial */ } } pinta(arriba); }
addEventListener('hashchange', () => { const t = location.hash.slice(1); if (TABS[t] && t !== U.tab && P()) { U.tab = t; pinta(true); } });
const guardaPerfil = x => ALMACEN.pon('perfil', 'yo', { ...P(), ...x });

const A = {
  empezar() { const g = ALMACEN.borrador.lee(null); U.b = g?.b || {}; U.paso = g ? Math.min(g.paso, PASOS.length - 1) : 0; pinta(true); },
  sigue() {
    const e = leePaso(), b = U.b; if (e) { $('#perr').textContent = e; return; }
    // Lo escrito con palabras solo lo entiende Claude: se analiza una vez al continuar.
    if (U.paso === 4 && b.saludOtra && !b.cuidado && IA.est.lista && U.yaVio !== firmaSalud(b)) return A.saIr();
    U.paso++; pinta(true);
  },
  salud() { const b = JSON.parse(JSON.stringify(P())), c = b.cuidado?.res && b.cuidado.firma === firmaSalud(b) ? b.cuidado : null; U.sa = { b, donde: 'perfil', cuidado: c, modo: c ? 'lista' : 'form' }; abre('Salud y cuidados', hSalud); },
  saForm() { U.sa.modo = 'form'; pintaHoja(); hoja.scrollTop = 0; },
  saIr() {
    if (U.paso === 4) { leePaso(); U.sa = { b: U.b, donde: 'preg' }; U.yaVio = firmaSalud(U.b); } else leeSalud();
    const b = U.sa.b; if (!b.salud?.length && !b.lesiones?.length && !b.saludOtra) { const t = 'Marca o escribe algo para analizar.'; if (hoja.open) { U.sa.err = t; pintaHoja(); } else $('#perr').textContent = t; return; }
    analizaSalud();
  },
  saUsa() { const s = U.sa; s.b.cuidado = s.cuidado; if (s.cuidado.aj.medico) s.b.visto = null; cierra(); if (s.donde === 'preg') { ALMACEN.borrador.pon({ b: U.b, paso: ++U.paso }); pinta(true); } else guardaSalud(s.b, { visto: s.b.visto ?? null }); aviso('Tu plan ya tiene estos cuidados'); },
  saSalta() { cierra(); A.sigue(); },
  saGuarda() { leeSalud(); const b = U.sa.b; cierra(); guardaSalud(b); aviso('Guardado. Tu plan se adaptó.'); },
  vistoSi() { const x = U.espera; guardaPerfil({ visto: firmaSalud(P()) }); if (x) inicia(...x); },
  ahogo() { if (!S.pausadoEn) A.pausa(); abre('Me falta el aire', hAhogo); }, ahogoSi() { cierra(); if (S?.pausadoEn) A.pausa(); },
  ahogoFin() { cierra(); if (S.ej.some(y => y.sets.some(s => s.ok))) termina(); else { S = null; guardaS(); U.verSesion = false; pinta(true); aviso('Entreno cerrado. Descansa.'); } },
  atras() { if (U.paso < PASOS.length) leePaso(); if (U.paso === 0) { U.paso = null; U.editando = false; } else U.paso--; pinta(true); },
  entrar() { const nuevo = !P(), b = { ...U.b, salud: U.b.salud || [], lesiones: U.b.lesiones || [], alergias: U.b.alergias || [], gustos: U.b.gustos || [], creado: U.b.creado || Date.now() }, antes = P()?.peso; if (sinPesoMeta(b)) delete b.meta; U.paso = null; ALMACEN.borrador.pon(undefined); if (nuevo || antes !== b.peso) ALMACEN.pon('pesos', fechaISO(), { fecha: fechaISO(), kg: b.peso }); ALMACEN.pon('perfil', 'yo', b); ir('hoy'); },
  paso1(d) { const i = document.getElementById(d.id), v = d.id === 'acMin' ? Math.max(5, (+i.value || 0) + 5 * d.d) : Math.round(((parseFloat(i.value) || 0) + +d.d) * 10) / 10; i.value = v; document.getElementById(d.id + '-r').value = v; if (d.id === 'acMin') kAct(v); },
  per(d) { U.per = +d.v; pinta(); }, todo() { U.todo = !U.todo; pinta(); }, mes(d) { const [y, m] = (U.mes || fechaISO().slice(0, 7)).split('-').map(Number), n = new Date(y, m - 1 + +d.d, 1, 12); U.mes = fechaISO(n).slice(0, 7); pinta(); },
  meta() { U.metaErr = ''; abre('Peso meta', hMeta); }, metaNo() { cierra(); guardaPerfil({ meta: null }); },
  tab(d) { cierra(); if (d.t === 'hoy') U.dia = fechaISO(); ir(d.t); },
  verDia(d) { U.dia = d.f; if (U.tab !== 'hoy') ir('hoy'); else pinta(); }, agregar(d) { abrePlato({ modo: 'buscar', via: 'busca', momento: d.m, fijo: true }); },
  copiaAyer(d) { const ids = comidasDe(sumaDias(U.dia, -1)).filter(c => c.momento === d.m).map(c => copiaComida(c, d.m)); aviso('Comida repetida', 'Deshacer', () => ids.forEach(i => ALMACEN.quita('comidas', i))); },
  perfil() { U.borrar = false; abre('Mi perfil', hPerfil); }, cierra, avisoBoton() { avisoEl.textContent = ''; avF?.(); },
  editar() { cierra(); U.b = JSON.parse(JSON.stringify(P())); U.paso = 0; pinta(true); },
  borraAsk() { U.borrar = true; pintaHoja(); hoja.scrollTop = 1e6; }, borraNo() { U.borrar = false; pintaHoja(); }, borraSi() { cierra(); S = null; U.b = {}; ALMACEN.borraTodo(); pinta(true); aviso('Se borraron tus datos'); },
  vaso(d) { const n = +d.n * 250; ponAgua(agua(U.dia) >= n && agua(U.dia) < n + 250 ? n - 250 : n); }, agua(d) { ponAgua(agua(U.dia) + +d.ml); },
  foto() { abrePlato({ via: 'foto' }); }, escribir() { abrePlato({ modo: 'texto', via: 'texto' }); }, etiqueta() { abrePlato({ modo: 'etiqueta', via: 'busca' }); },
  buscar() { if (U.pl) { U.pl.q = ''; plVa('buscar'); } else abrePlato({ modo: 'buscar', via: 'busca' }); },
  plModo(d) { U.pl.err = ''; if (!U.pl.items.length) U.pl.via = { toma: 'foto', texto: 'texto' }[d.m] || 'busca'; plVa(d.m); },
  plNuevo() { Object.assign(U.pl, { err: '', leida: false, f: { n: U.pl.modo === 'buscar' ? U.pl.q : '', kcal: '', p: '', c: '', g: '', gr: 100 } }); plVa('nuevo', true); },
  plAsk() { U.pl.texto = U.pl.q; if (!U.pl.items.length) U.pl.via = 'texto'; analiza(); },
  plCorrige() { U.pl.corr = hoja.querySelector('#plCorr').value.trim(); if (U.pl.corr.length < 3) return hoja.querySelector('#plCorr').focus(); corrige(); },
  plFav() { const p = U.pl, f = favDe(p.nombre); if (f) { ALMACEN.quita('favoritas', f.id); return pintaHoja(); } if (!p.nombre.trim()) p.nombre = nomPlato(p); const s = sumaI(p.items), r = x => Math.round(x * 10) / 10; ALMACEN.pon('favoritas', uid(), { n: p.nombre, momento: p.momento, kcal: Math.round(s.kcal), p: r(s.p), c: r(s.c), g: r(s.g), items: p.items.map(i => ({ n: i.n, por: i.por || '', gr: i.gr, gr0: i.gr0, kcal: r(i.kcal), p: r(i.p), c: r(i.c), g: r(i.g) })) }); pintaHoja(); aviso('Guardada en tus favoritas'); },
  plSuma(d) { const a = elAl(d.id), l = U.pl.items, k = l.findIndex(i => i.n === a.n); k >= 0 ? l.splice(k, 1) : l.push(deAlimento(a)); const y = hoja.querySelector('#plRes').scrollTop; pintaHoja(); hoja.querySelector('#plRes').scrollTop = y; },
  plRepite(d) { const c = ALMACEN.uno(d.col, d.id), p = U.pl; p.items.push(...c.items.map(i => ({ ...i }))); p.nombre ||= c.n; plVa('lista', true); },
  plDirecto(d) { const c = { id: d.id, ...ALMACEN.uno(d.col, d.id) }, n = copiaComida(c, U.pl.fijo ? U.pl.momento : momentoAhora()); cierra(); ir('hoy', U.tab !== 'hoy'); aviso(`Sumaste ${nf(c.kcal)} kcal`, 'Deshacer', () => ALMACEN.quita('comidas', n)); },
  plLista() { plVa('lista', true); },
  plQuita(d) { U.pl.items.splice(+d.k, 1); pintaHoja(); }, plMom(d) { U.pl.momento = d.m; pintaHoja(); },
  plTextoIr() { U.pl.texto = hoja.querySelector('#plTexto').value.trim(); if (U.pl.texto.length < 3) { U.pl.err = 'Escribe al menos un alimento.'; return pintaHoja(); } analiza(); },
  plReintenta() { analiza(true); }, plCancela() { U.pl.ctl?.abort(); }, plWeb() { comparaWeb(); }, plGuarda() { guardaPlato(); },
  plBorra() { const id = U.pl.id, c = ALMACEN.uno('comidas', id); cierra(); ALMACEN.quita('comidas', id); aviso('Comida eliminada', 'Deshacer', () => ALMACEN.pon('comidas', id, c)); },
  editaComida(d) { const c = ALMACEN.uno('comidas', d.id); abrePlato({ modo: 'lista', id: d.id, items: (c.items || []).map(i => ({ ...i })), nombre: c.n, momento: c.momento, via: c.via, url: ALMACEN.fotos.de(d.id) || '' }); },
  receta(d) { const r = recetaDe(d.id); abre(r.n, hReceta(r, +d.f, d.m)); }, porcion(d) { const r = recetaDe(d.id); U.h.f = hReceta(r, +d.f, d.m); pintaHoja(); }, comerReceta(d) { comerReceta(recetaDe(d.id), +d.f, d.m); },
  otra(d) { U.giros[d.m] = (U.giros[d.m] || 0) + 1; pinta(); }, momR(d) { U.momR = d.m; pinta(); },
  crear(d) { U.cr = { m: d.m || momentoAhora(), idea: '' }; abre('Crear una receta', hCrear); }, crMom(d) { U.cr.idea = hoja.querySelector('#crIdea').value; U.cr.m = d.m; pintaHoja(); },
  async crIr() {
    const c = U.cr, p = P(); c.idea = hoja.querySelector('#crIdea').value; c.pensando = true; c.err = ''; pintaHoja(); const ctl = U.rc = new AbortController();
    try { const q = M().kcal - suma(comidasDe(fechaISO())).kcal, r = await IA.receta({ perfil: perfilIA(p), momento: MOMENTOS[c.m], kcal: limita(Math.min(M().kcal * repartoDe(p)[c.m], q > 150 ? q : 1e9), 150, 1100), idea: c.idea, signal: ctl.signal }); if (ctl.signal.aborted) return; U.nueva = { ...r, id: 'ia-' + uid(), ia: true, m: [c.m], gustos: [], ing: r.ing.map(i => ({ a: conAlimento(i.n), gr: i.gr })) }; U.h.t = U.nueva.n; U.h.f = hReceta(U.nueva, 1, c.m); }
    catch (e) { if (ctl.signal.aborted) return; c.err = IA.falla(e); } finally { c.pensando = false; } pintaHoja(); hoja.scrollTop = 0;
  },
  guardaR() { const r = U.nueva; ALMACEN.pon('recetas', r.id, { n: r.n, min: r.min, kcal: r.kcal, p: r.p, c: r.c, g: r.g, m: r.m, gustos: [], pasos: r.pasos, ia: true, ing: r.ing.map(i => ({ n: i.a.n, gr: i.gr })) }); pintaHoja(); aviso('Receta guardada'); }, olvidaR(d) { cierra(); ALMACEN.quita('recetas', d.id); },
  pf(d) { guardaPerfil({ [d.k]: isNaN(d.v) ? d.v : +d.v }); }, zona(d) { U.zonaE = d.z; pinta(); },
  ejercicio(d) { abre(EJ[d.id].n, hEjercicio(d.id)); }, verEj(d) { abre(EJ[d.id].n, hEjercicio(d.id, true)); },
  cambia(d) {
    const p = P(), c = { ...(p.cambios || {}) }, orig = Object.keys(c).find(k => c[k] === d.de) || d.de; if (orig === d.id) delete c[orig]; else c[orig] = d.id;
    if (d.s && S) { S.ej[S.i] = creaSets(prescribe(EJ[d.id], dosisDe(p))); S.timer = null; guardaS(); } cierra(); guardaPerfil({ cambios: c }); aviso(`Listo: ahora harás ${EJ[d.id].n.toLowerCase()}`);
  },
  iniciar(d) { if (S) { U.verSesion = true; return pinta(true); } inicia(planActual()[+d.i]); }, seguirSesion() { U.verSesion = true; pinta(true); }, minimiza() { U.verSesion = false; pinta(true); }, descartar() { const v = S; S = null; guardaS(); pinta(); aviso('Entreno descartado', 'Deshacer', () => { S = v; guardaS(); pinta(); }); },
  pausa() { if (S.pausadoEn) { const x = Date.now() - S.pausadoEn; S.pausa += x; if (S.timer) S.timer.fin += x; S.pausadoEn = null; } else S.pausadoEn = Date.now(); guardaS(); pinta(); },
  irEj(d) { S.i = +d.i; guardaS(); pinta(); }, set(d) { marcaSet(+d.k); guardaS(); pinta(); avisaRecord(+d.k); },
  masSerie() { const x = S.ej[S.i], u = x.sets[x.sets.length - 1]; x.sets.push({ ...u, ok: false }); x.ok = false; guardaS(); pinta(); }, menosSerie() { const x = S.ej[S.i]; x.sets.pop(); x.ok = x.sets.every(y => y.ok); guardaS(); pinta(); },
  copiaAnt(d) { const x = S.ej[S.i], a = x.ant[+d.n], s = x.sets[+d.k]; for (const c of ['kg', 'reps', 'seg', 'min']) if (s[c] !== undefined && a[c]) s[c] = a[c]; guardaS(); pinta(); },
  usaSug() { const x = S.ej[S.i]; x.sets.forEach(s => { if (!s.ok && !s.cal) s.kg = x.sug; }); x.sug = null; guardaS(); pinta(); },
  calienta() { const x = S.ej[S.i], kg = parseFloat(x.sets.find(s => !s.cal)?.kg) || 0; if (!kg) { aviso('Primero escribe cuántos kilos vas a usar'); return document.getElementById('s0k')?.focus(); } x.sets.unshift(...calentamiento(kg).map(s => ({ ...s, cal: 1, ok: false }))); x.ok = false; guardaS(); pinta(); },
  descanso(d) { const x = S.ej[S.i]; x.desc = limita(x.desc + +d.d, 0, 300); guardaS(); guardaPerfil({ descansos: { ...P().descansos, [x.id]: x.desc } }); },
  discos() { const x = S.ej[S.i], s = x.sets.find(y => !y.ok) || x.sets[0]; U.di = { t: s.kg || 40, b: /barra/i.test(EJ[x.id].equipo) ? 20 : 0 }; abre('Qué discos poner', hDiscos); }, diBarra(d) { U.di.b = +d.v; pintaHoja(); },
  ruNueva() { abreRut({}); }, ruPedir() { abreRut({ modo: 'pedir' }); }, ruEdita(d) { const r = ALMACEN.uno('rutinas', d.id); abreRut({ id: d.id, n: r.n, ts: r.ts, items: r.items.filter(x => EJ[x.id]).map(x => ({ ...x })) }); },
  ruCopia(d) { const x = planActual()[+d.i]; abreRut({ n: x.nombre.slice(0, 32) + ' (mía)', items: x.items.map(({ de, ...i }) => ({ ...i })) }); },
  ruElegir() { ruVa('elegir', 'Elegir ejercicios'); }, ruVolver() { ruVa('lista'); }, ruZona(d) { U.ru.z = d.z; pintaHoja(); },
  ruPon(d) { const l = U.ru.items, k = l.findIndex(x => x.id === d.id), y = hoja.querySelector('#ruRes').scrollTop; k >= 0 ? l.splice(k, 1) : l.push(deEj(d.id)); pintaHoja(); hoja.querySelector('#ruRes').scrollTop = y; },
  ruPas(d) { const x = U.ru.items[+d.k], [c, , paso, a, z] = campoDe(x); if (d.c === 'series') x.series = limita(x.series + +d.d, 1, 8); else x[c] = limita(x[c] + +d.d * paso, a, z); pintaHoja(); },
  ruSube(d) { const l = U.ru.items, k = +d.k; [l[k - 1], l[k]] = [l[k], l[k - 1]]; pintaHoja(); }, ruSaca(d) { U.ru.items.splice(+d.k, 1); pintaHoja(); },
  ruGuarda() { const r = U.ru; cierra(); ALMACEN.pon('rutinas', r.id || uid(), { n: r.n.trim() || 'Mi rutina', ts: r.ts || Date.now(), items: r.items }); if (U.tab !== 'gimnasio') ir('gimnasio'); aviso('Rutina guardada'); },
  ruBorra() { const id = U.ru.id, r = ALMACEN.uno('rutinas', id); cierra(); ALMACEN.quita('rutinas', id); aviso('Rutina eliminada', 'Deshacer', () => ALMACEN.pon('rutinas', id, r)); },
  ruIniciar(d) { if (S) return; const r = misRut().find(x => x.id === d.id); inicia({ nombre: r.n, items: r.items }, true); },
  async ruIr() {
    const r = U.ru, p = P(); r.idea = hoja.querySelector('#ruIdea').value.trim(); if (r.idea.length < 4) { r.err = 'Cuéntame un poco: tiempo, músculos o lugar.'; return pintaHoja(); }
    r.err = ''; r.modo = 'pensando'; pintaHoja(); const ctl = U.rc = new AbortController(), n = nivelSeguro(p);
    try { const x = await IA.rutina({ pedido: r.idea, lista: puedo().filter(e => e.niv[0] <= n), nivel: NIVELES[n], objetivo: OBJETIVOS[p.objetivo].n, salud: saludTx(p), calienta: cuidados(p).calienta, signal: ctl.signal }); if (ctl.signal.aborted || U.ru !== r) return; r.n = x.n; r.items = x.items.map(i => { const b = deEj(i.id), [c, , , a, z] = campoDe(b); if (c !== 'min') b.series = i.series; b[c] = limita(i.n, a, z); return b; }); ruVa('lista'); }
    catch (e) { if (ctl.signal.aborted || U.ru !== r) return; r.err = IA.falla(e); r.modo = 'pedir'; pintaHoja(); }
  },
  actividad() { U.ac = { tipo: 'caminar', min: 30 }; abre('Anotar actividad', hActividad); }, acTipo(d) { U.ac.min = +hoja.querySelector('#acMin').value || 30; U.ac.tipo = d.t; pintaHoja(); },
  acGuarda() { const a = U.ac, min = Math.round(+hoja.querySelector('#acMin').value); if (!(min >= 1 && min <= 600)) return hoja.querySelector('#acMin').focus(); const id = uid(), k = kcalDeporte(a.tipo, min, P().peso), f = U.tab === 'hoy' ? U.dia : fechaISO(); cierra(); ALMACEN.pon('actividad', id, { fecha: f, ts: Date.now(), tipo: a.tipo, min, kcal: k }); aviso(`Anotado: unas ${nf(k)} kcal`, 'Deshacer', () => ALMACEN.quita('actividad', id)); },
  borraA(d) { const w = ALMACEN.uno('actividad', d.id); ALMACEN.quita('actividad', d.id); aviso('Actividad eliminada', 'Deshacer', () => ALMACEN.pon('actividad', d.id, w)); },
  crono() { const x = S.ej[S.i], k = Math.max(0, x.sets.findIndex(s => !s.ok)), s = x.sets[k]; S.timer = { tipo: 'trab', i: S.i, k, fin: Date.now() + (s.min !== undefined ? (parseFloat(s.min) || 1) * 60 : parseFloat(s.seg) || 30) * 1000 }; guardaS(); pinta(); },
  mas15() { if (S.timer) { S.timer.fin += 15000; guardaS(); } }, saltaT() { S.timer = null; guardaS(); pinta(); }, completa, terminar() { termina(); },
  esfuerzo(d) { const w = ALMACEN.uno('entrenos', U.fin.id); ALMACEN.pon('entrenos', U.fin.id, calcula({ ...w, esfuerzo: +d.e })); }, finOk() { U.fin = null; ir('hoy'); },
  borraE(d) { const w = ALMACEN.uno('entrenos', d.id); ALMACEN.quita('entrenos', d.id); aviso('Entreno eliminado', 'Deshacer', () => ALMACEN.pon('entrenos', d.id, w)); },
};
const kAct = v => { $('#acK').textContent = nf(kcalDeporte(U.ac.tipo, +v || 0, P().peso)) + ' kcal'; };
function ponAgua(ml) { ALMACEN.pon('agua', U.dia, { fecha: U.dia, ml: limita(ml, 0, 8000) }); }

document.addEventListener('click', e => { const b = e.target.closest('[data-a]'); if (!b || b.disabled) return; const f = A[b.dataset.a]; if (f) { e.preventDefault(); f(b.dataset); } });
document.addEventListener('submit', e => { e.preventDefault(); if (e.target.id === 'preg') A.sigue(); if (e.target.id === 'fNuevo') guardaNuevo(e.target); if (e.target.id === 'fResp') { const d = new FormData(e.target); analizaSalud(U.sa.preg.map((q, i) => ({ q: q.q, r: String(d.get('r' + i) || '').trim() || 'No respondió' }))); } if (e.target.id === 'fMeta') { const v = Math.round(parseFloat(hoja.querySelector('#metaKg').value) * 10) / 10; U.metaErr = v > 0 ? malMeta(P(), v) : 'Escribe un peso en kilos.'; if (U.metaErr) return pintaHoja(); cierra(); guardaPerfil({ meta: v }); aviso('Peso meta guardado'); } if (e.target.id === 'fPeso') { const v = Math.round(parseFloat($('#kg').value) * 10) / 10; if (!(v >= 30 && v <= 300)) return aviso('Escribe tu peso en kilos, entre 30 y 300'); $('#kg').value = ''; document.activeElement?.blur(); ALMACEN.pon('pesos', fechaISO(), { fecha: fechaISO(), kg: v }); guardaPerfil({ peso: v }); aviso(`Anotado. Tu máximo ahora es ${nf(M().kcal)} kcal`); } });
document.addEventListener('input', e => {
  const t = e.target, d = t.dataset;
  if (t.id === 'acMin' || t.id === 'acMin-r') kAct(t.value);
  if (d.rango) document.getElementById(d.rango).value = t.value;
  else if (t.closest('.medida')) document.getElementById(t.id + '-r').value = t.value;
  else if (d.gr !== undefined) { const i = U.pl.items[+d.gr], v = limita(Math.round(+t.value) || 0, 0, 3000); i.gr = v; for (const x of ['plr', 'pln']) { const o = document.getElementById(x + d.gr); if (o !== t) o.value = v; } document.getElementById('plk' + d.gr).textContent = nf(i.kcal * kI(i)) + ' kcal'; $('#plTot').textContent = nf(sumaI(U.pl.items).kcal) + ' kcal'; }
  else if (d.set !== undefined && S) { S.ej[S.i].sets[+d.set][d.c] = t.value; if (d.c === 'kg' && !S.ej[S.i].sets[+d.set].cal) for (const [k, s] of S.ej[S.i].sets.entries()) if (k > +d.set && !s.ok && !s.cal) { s.kg = t.value; const o = document.getElementById(`s${k}k`); if (o) o.value = t.value; } guardaS(); }
  else if (t.id === 'plNombre') U.pl.nombre = t.value; else if (t.id === 'plTexto') U.pl.texto = t.value; else if (t.id === 'crIdea') U.cr.idea = t.value; else if (t.id === 'plCorr') U.pl.corr = t.value; else if (t.closest('#fNuevo')) U.pl.f[t.name] = t.value;
  else if (t.id === 'plQ') { U.pl.q = t.value; $('#plRes').innerHTML = resBusca(); }
  else if (t.id === 'ruN') U.ru.n = t.value; else if (t.id === 'ruIdea') U.ru.idea = t.value; else if (t.id === 'ruQ') { U.ru.q = t.value; $('#ruRes').innerHTML = ruLista(); anima(); } else if (t.id === 'diT') { U.di.t = t.value; const n = document.createElement('div'); n.innerHTML = hDiscos(); $('#diRes').replaceWith(n.querySelector('#diRes')); }
  else if (t.id === 'buscaR') { U.filtroR = t.value; $('#listaR').innerHTML = listaR(); }
});
document.addEventListener('change', async e => {
  if (e.target.closest('#preg')) leePaso();
  if (e.target.dataset.nota) guardaPerfil({ notas: { ...P().notas, [e.target.dataset.nota]: e.target.value.trim() } });
  if (e.target.dataset.foto === undefined || !e.target.files?.[0]) return;
  const p = U.pl, f = e.target.files[0], eti = e.target.dataset.foto === 'eti';
  try { const r = await preparaFoto(f); if (U.pl !== p) return; if (p.url) URL.revokeObjectURL(p.url); Object.assign(p, { foto: r.foto, mini: eti ? '' : r.mini, url: URL.createObjectURL(r.foto), err: '' }, eti ? {} : { via: 'foto' }); }
  catch { p.err = 'No pude abrir esa foto. Prueba con otra en JPG o PNG.'; return pintaHoja(); }
  if (eti) leeEtiqueta(); else if (IA.est.fotos) analiza(true); else plVa('buscar');
});
document.addEventListener('visibilitychange', () => { pantallaViva(); if (document.hidden) return; const h = fechaISO(); if (h !== U.hoyVisto) { if (U.dia === U.hoyVisto) U.dia = h; U.hoyVisto = h; if (!S || !U.verSesion) pinta(); } });

const escribiendo = () => document.activeElement?.matches('#app input, #app textarea');
ALMACEN.on(origen => {
  if (origen === 'estado') return;
  if (origen === 'nube') { if (U.paso !== null && P() && !U.b.creado) { U.paso = null; aviso('Encontramos tu plan guardado'); } if (U.paso !== null || escribiendo() || (S && U.verSesion)) return; }
  pinta();
});
function parte(d) {
  if (d?.u) Object.assign(U, d.u); if (d?.s && !S) S = d.s;
  const t = location.hash.slice(1); if (TABS[t]) U.tab = t;
  if (!d?.u && S && P()) U.verSesion = true;
  pinta(true); if (d?.y) scrollTo(0, d.y);
  ALMACEN.conecta(); IA.conecta(() => { if (hoja.open && U.pl?.modo !== 'pensando') { if (!hoja.contains(document.activeElement) || !document.activeElement.matches('input,textarea')) pintaHoja(); } if (U.tab === 'comidas' && P() && U.paso === null && !escribiendo()) pinta(); });
}
const hot = window.claude?.hot;
hot?.snapshot?.(() => { if (U.paso !== null) leePaso(); return { u: { tab: U.tab, dia: U.dia, paso: U.paso, b: U.b, verSesion: U.verSesion, fin: U.fin, giros: U.giros, filtroR: U.filtroR, momR: U.momR, zonaE: U.zonaE, per: U.per, mes: U.mes }, s: S, y: scrollY }; });
hot?.ready ? hot.ready(parte) : parte(hot?.data);
}
