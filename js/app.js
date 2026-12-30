{
const $ = s => document.querySelector(s), app = $('#app'), hoja = $('#hoja'), avisoEl = $('#aviso');
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const nf = (x, d = 0) => Number(x || 0).toLocaleString('es-CL', { minimumFractionDigits: 0, maximumFractionDigits: d });
const lt = ml => nf(ml / 1000, 2), uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
const reloj = s => { s = Math.max(0, Math.round(s)); const h = Math.floor(s / 3600), m = Math.floor(s % 3600 / 60), x = String(s % 60).padStart(2, '0'); return h ? `${h}:${String(m).padStart(2, '0')}:${x}` : `${m}:${x}`; };
const IC = {
  hoy: '<path d="M4 11L12 4l8 7v8a1 1 0 0 1-1 1h-4v-6H9v6H5a1 1 0 0 1-1-1z"/>', comidas: '<path d="M7 3v7M4 3v4a3 3 0 0 0 6 0V3M7 10v11M17 21v-7M17 14c-3 0-3-11 0-11z"/>', gimnasio: '<path d="M7 7v10M17 7v10M4 9v6M20 9v6M7 12h10"/>', progreso: '<path d="M4 20h16M7 20v-6M12 20V6M17 20v-9"/>',
  foto: '<path d="M4 8h3l2-3h6l2 3h3a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1z"/><circle cx="12" cy="13" r="3.500"/>', galeria: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 16l5-5 5 5 3-3 5 5"/><circle cx="16" cy="9" r="1.500"/>', lupa: '<circle cx="11" cy="11" r="6"/><path d="M20 20l-4.500-4.500"/>', lapiz: '<path d="M4 20l1-4L16 5l3 3L8 19z"/>',
  izq: '<path d="M15 5l-7 7 7 7"/>', der: '<path d="M9 5l7 7-7 7"/>', abajo: '<path d="M5 9l7 7 7-7"/>', x: '<path d="M6 6l12 12M18 6L6 18"/>', ok: '<path d="M5 13l4 4L19 7"/>', mas: '<path d="M12 5v14M5 12h14"/>', persona: '<circle cx="12" cy="8" r="4"/><path d="M4 20c1-4 4-6 8-6s7 2 8 6"/>', giro: '<path d="M4 12a8 8 0 0 1 14-5l2 2M20 4v5h-5M20 12a8 8 0 0 1-14 5l-2-2M4 20v-5h5"/>', pausa: '<path d="M8 5v14M16 5v14"/>', play: '<path d="M7 5l12 7-12 7z"/>', basura: '<path d="M5 7h14M9 7V4h6v3M7 7l1 13h8l1-13"/>', chispa: '<path d="M12 3l2 6 6 2-6 2-2 6-2-6-6-2 6-2z"/>',
};
const ic = n => `<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">${IC[n]}</svg>`;
const CARRILES = `<svg class="carriles" viewBox="0 0 800 500" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${[0, 1, 2, 3, 4, 5].map(i => `<ellipse cx="690" cy="470" rx="${330 + i * 74}" ry="${250 + i * 66}"/>`).join('')}</svg>`;

const ALERGIAS = { gluten: 'Gluten o celiaquía', lacteos: 'Lactosa o lácteos', huevo: 'Huevo', mani: 'Maní', frutossecos: 'Frutos secos', pescado: 'Pescado', mariscos: 'Mariscos', soya: 'Soya', sesamo: 'Sésamo' };
const DIETAS = { omnivoro: ['Como de todo', 'Carnes, pescado, lácteos y plantas'], pescetariano: ['Pescetariano', 'Pescado sí, carnes no'], vegetariano: ['Vegetariano', 'Sin carnes ni pescado'], vegano: ['Vegano', 'Solo alimentos de origen vegetal'] };
const SALUD = { diabetes: 'Diabetes', presion: 'Presión alta', colesterol: 'Colesterol alto', corazon: 'Problema al corazón', rinon: 'Problema de riñón', embarazo: 'Embarazo o lactancia', alimentaria: 'Trastorno alimentario, actual o pasado' };
const LESIONES = { rodilla: 'Rodillas', espalda: 'Espalda baja', hombro: 'Hombros', muneca: 'Muñecas' };
const GUSTOS = { pollo: 'Pollo', carne: 'Carne', pescado: 'Pescado', mariscos: 'Mariscos', huevos: 'Huevos', queso: 'Queso', legumbres: 'Legumbres', verduras: 'Verduras', pasta: 'Pasta', arroz: 'Arroz', ensaladas: 'Ensaladas', sopas: 'Sopas y guisos', frutas: 'Frutas', dulce: 'Algo dulce', picante: 'Picante', rapido: 'Rápido de hacer', casera: 'Comida casera', chilena: 'Chilena', mexicana: 'Mexicana', peruana: 'Peruana', colombiana: 'Colombiana', italiana: 'Italiana', asiatica: 'Asiática', mediterranea: 'Mediterránea', india: 'India' };
const NO_GUSTO = { pescetariano: ['pollo', 'carne'], vegetariano: ['pollo', 'carne', 'pescado', 'mariscos'], vegano: ['pollo', 'carne', 'pescado', 'mariscos', 'huevos', 'queso'] };

const U = { tab: 'hoy', dia: fechaISO(), hoyVisto: fechaISO(), giros: {}, paso: null, b: {}, pct: 0, filtroR: '', momR: '', zonaE: '', verSesion: false, fin: null, h: null, pl: null };
let S = ALMACEN.sesion.lee(null);
const P = () => ALMACEN.uno('perfil', 'yo');
const M = () => metas(P());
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
function pintaHoja() { if (!U.h) return; const y = hoja.scrollTop; hoja.innerHTML = `<div class="cabh"><h2 id="hoja-t">${esc(U.h.t)}</h2><button class="red" data-a="cierra" aria-label="Cerrar">${ic('x')}</button></div><div class="cuerpo">${U.h.f()}</div>`; hoja.scrollTop = y; anima(); }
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
const PASOS = [
  b => `<h1>¿Quién eres?</h1><div class="campo"><label for="nombre">Tu nombre</label><input type="text" id="nombre" name="nombre" maxlength="30" autocomplete="given-name" value="${esc(b.nombre || '')}" placeholder="Como quieres que te diga"></div>
    <div class="grupo"><b>Sexo biológico</b><p class="mut peq">Cambia la fórmula de calorías en reposo.</p><div class="chips">${[['h', 'Hombre'], ['m', 'Mujer'], ['x', 'Prefiero no decir']].map(([v, t]) => `<label class="chip"><input type="radio" name="sexo" value="${v}" ${b.sexo === v ? 'checked' : ''}>${t}</label>`).join('')}</div></div>${medida('edad', 'Edad', 'años', b.edad || 28, 13, 90)}`,
  b => `<h1>¿Cuánto mides y pesas?</h1>${medida('estatura', 'Estatura', 'cm', b.estatura || 168, 130, 210)}${medida('peso', 'Peso', 'kg', b.peso || 70, 35, 180)}`,
  b => `<h1>¿Qué quieres lograr?</h1><div class="ops">${Object.entries(OBJETIVOS).map(([k, o]) => radio('objetivo', k, b.objetivo, o.n, o.d, { grasa: 'caminadora', musculo: 'sentadilla_goblet', definir: 'laterales', mantener: 'marcha' }[k])).join('')}</div>`,
  b => `<h1>¿Cómo es un día normal?</h1><div class="ops">${Object.entries(ACTIVIDADES).map(([k, o]) => radio('actividad', k, b.actividad, o.n, o.d)).join('')}</div>`,
  b => `<h1>¿Algo que debamos cuidar?</h1><p class="mut">Marca lo que tengas, o sigue si no tienes nada.</p><div class="grupo"><b>Salud</b>${chips('salud', SALUD, b.salud)}</div><div class="grupo"><b>Dolor o lesión</b><p class="mut peq">Quitamos de tu rutina los ejercicios que cargan esa zona.</p>${chips('lesiones', LESIONES, b.lesiones)}</div><p class="nota">Esta app orienta, no reemplaza a tu médico ni a tu nutricionista.</p>`,
  b => `<h1>¿Cómo comes?</h1><div class="ops">${Object.entries(DIETAS).map(([k, [t, d]]) => radio('dieta', k, b.dieta || 'omnivoro', t, d)).join('')}</div><div class="grupo"><b>Alergias e intolerancias</b>${chips('alergias', ALERGIAS, b.alergias)}</div><div class="campo"><label for="noGusta">Alimentos que no comes o no te gustan</label><input type="text" id="noGusta" name="noGusta" maxlength="160" value="${esc(b.noGusta || '')}" placeholder="Por ejemplo: cebolla, champiñones"></div>`,
  b => { const no = NO_GUSTO[b.dieta] || []; return `<h1>¿Qué te gusta comer?</h1><p class="mut">Elige varios. Con esto ordenamos tus recetas.</p>${chips('gustos', Object.fromEntries(Object.entries(GUSTOS).filter(([k]) => !no.includes(k))), b.gustos)}`; },
  b => `<h1>¿Cómo quieres entrenar?</h1><div class="grupo"><b>Lugar</b><div class="ops">${radio('lugar', 'gym', b.lugar || 'gym', 'En el gimnasio', 'Máquinas, poleas y mancuernas', 'jalon')}${radio('lugar', 'casa', b.lugar || 'gym', 'En la casa', 'Tu cuerpo, una silla y una mochila', 'flexion')}</div></div>
    <div class="grupo"><b>Nivel</b><div class="ops">${[[1, 'Partiendo o volviendo después de meses'], [2, 'Entreno seguido hace 6 meses o más'], [3, 'Más de dos años y buena técnica']].map(([k, d]) => radio('nivel', k, b.nivel || 1, NIVELES[k], d)).join('')}</div></div>
    <div class="grupo"><b>Días por semana</b><div class="chips">${[2, 3, 4, 5, 6].map(n => `<label class="chip"><input type="radio" name="dias" value="${n}" ${(b.dias || 3) == n ? 'checked' : ''}>${n}</label>`).join('')}</div></div>`,
];
const LISTAS = { 4: ['salud', 'lesiones'], 5: ['alergias'], 6: ['gustos'] };
function leePaso() {
  const f = $('#preg'); if (!f) return '';
  const d = new FormData(f), b = U.b;
  for (const [k, v] of d) if (!(LISTAS[U.paso] || []).includes(k)) b[k] = ['edad', 'estatura', 'peso', 'nivel', 'dias'].includes(k) ? parseFloat(v) : String(v).trim();
  for (const k of LISTAS[U.paso] || []) b[k] = d.getAll(k);
  ALMACEN.borrador.pon({ b, paso: U.paso });
  const fuera = (x, a, z) => !(x >= a && x <= z);
  if (U.paso === 0) { if (!b.sexo) return 'Elige una opción de sexo biológico, o «Prefiero no decir».'; if (fuera(b.edad, 13, 95)) return 'La app funciona entre 13 y 95 años.'; b.edad = Math.round(b.edad); }
  if (U.paso === 1) { if (fuera(b.estatura, 120, 230)) return 'Revisa la estatura: va en centímetros, entre 120 y 230.'; if (fuera(b.peso, 30, 300)) return 'Revisa el peso: va en kilos, entre 30 y 300.'; }
  if (U.paso === 2 && !b.objetivo) return 'Elige un objetivo para continuar.';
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
  const m = metas(U.b);
  return `<main class="marco" style="padding:0"><div class="pista">${CARRILES}<div class="cont" style="padding-block:20px 30px"><button class="red" data-a="atras" aria-label="Volver">${ic('izq')}</button><p style="font-weight:700;font-size:19px;margin-top:10px">${U.b.nombre ? esc(U.b.nombre) + ', tu' : 'Tu'} máximo diario es</p><p class="num gran">${nf(m.kcal)}</p><p style="font-weight:700;font-size:19px">kcal para ${OBJETIVOS[U.b.objetivo].n.toLowerCase()}</p>
    <div class="macros" style="padding-bottom:0"><div><b class="num">${m.prot} g</b>Proteína</div><div><b class="num">${m.carbos} g</b>Carbohidratos</div><div><b class="num">${m.grasa} g</b>Grasas</div></div></div></div>
    <div class="agua"><div class="cont lin"><div><p style="font-weight:700">Agua al día</p><p class="num">${lt(m.agua)} litros</p></div><p>Son ${Math.round(m.agua / 250)} vasos. Los días que entrenas sumamos medio litro.</p></div></div>
    <div class="cont sec" style="display:grid;gap:14px;max-width:720px">${m.avisos.map(a => `<p class="nota al" style="margin:0">${esc(a)}</p>`).join('')}<p>Tu cuerpo gasta cerca de <b>${nf(m.basal)} kcal</b> en reposo y <b>${nf(m.gasto)} kcal</b> con tu actividad. ${m.kcal < m.gasto ? `Comer ${nf(m.gasto - m.kcal)} kcal menos permite bajar de forma gradual.` : m.kcal > m.gasto ? `Sumamos ${nf(m.kcal - m.gasto)} kcal para construir músculo.` : 'Te dejamos en ese mismo punto para mantener.'}</p><button class="b pri gr anc" data-a="entrar">Entrar a mi plan</button></div></main>`;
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
const metaAgua = (d, m) => m.agua + (entrenos().some(e => e.fecha === d) ? 500 : 0);

function vHoy() {
  const p = P(), m = M(), d = U.dia, l = comidasDe(d), s = suma(l), pct = Math.round(s.kcal / m.kcal * 100), q = m.kcal - s.kcal, hoy = d === fechaISO(), ml = agua(d), ma = metaAgua(d, m), nv = Math.ceil(ma / 250), plan = planActual(), prox = plan.length ? plan[entrenos().length % plan.length] : null, hecho = entrenos().find(e => e.fecha === d);
  const men = hoy && q > 120 ? sugerencia(q) : null;
  return `<div class="pista">${CARRILES}<div class="cont"><header class="arriba"><h1>${hoy ? (p.nombre ? 'Hola, ' + esc(p.nombre) : 'Tu día') : nombreDia(d)}</h1><div class="dias"><button class="red" data-a="dia" data-d="-1" aria-label="Día anterior">${ic('izq')}</button><button class="red" data-a="dia" data-d="1" aria-label="Día siguiente" ${hoy ? 'disabled style="opacity:.4"' : ''}>${ic('der')}</button></div><button class="red" data-a="perfil" aria-label="Mi perfil">${ic('persona')}</button></header>
  <div class="dosc"><div>${anillo(pct)}<div role="img" aria-label="${pct} por ciento de tu máximo diario"><b class="num">${pct}<small> %</small></b><span>${nf(s.kcal)} de ${nf(m.kcal)} kcal</span></div></div></div>
  <div><p class="queda">${s.kcal === 0 ? `Tienes ${nf(m.kcal)} kcal para ${hoy ? 'hoy' : 'ese día'}` : q > 0 ? `Te quedan ${nf(q)} kcal` : q > -60 ? 'Llegaste a tu máximo' : `${nf(-q)} kcal sobre tu máximo. Un día no define nada: mañana sigues.`}</p>
  <div class="macros">${[['Proteína', s.p, m.prot], ['Carbohidratos', s.c, m.carbos], ['Grasas', s.g, m.grasa]].map(([n, x, y]) => `<div><b class="num">${nf(x)}<small> / ${y} g</small></b>${n}<span class="barra" style="display:block"><i style="width:${Math.min(100, x / y * 100)}%"></i></span></div>`).join('')}</div></div></div></div></div>
  <div class="cont"><section class="sec"><div class="tres"><button data-a="foto">${ic('foto')}Foto del plato</button><button data-a="buscar">${ic('lupa')}Buscar alimento</button><button data-a="escribir">${ic('lapiz')}Escribir qué comí</button></div></section>
  <div class="dosc alto"><section class="sec" style="padding-top:0"><div class="cab"><h2>Lo que comiste</h2></div>${l.length ? l.map(c => `<button class="fila" data-a="editaComida" data-id="${esc(c.id)}">${mini(c)}<span class="cu"><b>${esc(c.n)}</b><span>${MOMENTOS[c.momento] || 'Comida'}, ${nf(c.p)} g de proteína</span></span><span class="kc">${nf(c.kcal)} kcal</span></button>`).join('') : `<div class="vacio"><p>Todavía no hay nada anotado. Saca una foto a tu próximo plato y el círculo empieza a llenarse.</p></div>`}</section>
  ${men ? `<section class="sec" style="padding-top:0"><div class="cab"><h2>${MOMENTOS[men.m]} para ti</h2><button class="tx" data-a="tab" data-t="comidas">Ver menú</button></div>${tarjeta(men.r, men.f, men.m)}</section>` : ''}</div></div>
  <section class="agua" aria-label="Agua"><div class="cont"><div class="lin"><div><h2>Agua</h2><p class="num">${lt(ml)} <small style="font-size:.55em">de ${lt(ma)} litros</small></p></div><p style="font-weight:700">${ml >= ma ? 'Meta cumplida' : `Faltan ${Math.ceil((ma - ml) / 250)} vasos`}</p></div><div class="vasos">${Array.from({ length: nv }, (_, i) => `<button data-a="vaso" data-n="${i + 1}" aria-label="Vaso ${i + 1}, ${ml >= (i + 1) * 250 ? 'tomado' : 'pendiente'}">${VASO(ml >= (i + 1) * 250)}</button>`).join('')}</div><div class="botonera"><button class="b cla" data-a="agua" data-ml="250">+ 1 vaso</button><button class="b" data-a="agua" data-ml="500">+ 500 ml</button><button class="b" data-a="agua" data-ml="-250" ${ml ? '' : 'disabled'}>Quitar 250 ml</button></div></div></section>
  <div class="cont"><section class="sec"><div class="cab"><h2>${hecho ? 'Entreno completado' : 'Tu próximo entreno'}</h2></div>${hecho ? `<div class="tar"><div class="den"><h3>${esc(hecho.nombre)}</h3><p>${reloj(hecho.dur)} de entreno y unas ${nf(hecho.kcal)} kcal quemadas.</p></div></div>` : prox ? `<div class="tar entreno"><div class="den"><h3>${prox.nombre}</h3><p class="mut">${prox.items.length} ejercicios, unos ${prox.min} minutos</p><div><button class="b pri" data-a="${S ? 'seguirSesion' : 'iniciar'}" data-i="${prox.i}">${S ? 'Seguir entreno' : 'Empezar'}</button></div></div>${FIG.svg(EJ[prox.items[0].id], .2, 'viva')}</div>` : ''}</section></div>`;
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
const deAlimento = a => ({ n: a.n, por: a.por, gr: a.gr, gr0: 100, kcal: a.kcal, p: a.p, c: a.c, g: a.g });
function abrePlato(x) { U.pl = { modo: 'toma', items: [], momento: momentoAhora(), texto: '', q: '', nombre: '', ...x }; abre({ toma: 'Foto del plato', texto: 'Escribir qué comí', buscar: 'Buscar alimento', lista: 'Tu plato' }[U.pl.modo], hPlato); }
function hPlato() {
  const p = U.pl;
  if (p.modo === 'pensando') return `${p.url ? `<img class="prev" src="${p.url}" alt="Tu plato">` : ''}<div class="pens" role="status"><i></i><span>${p.web ? 'Buscando los valores en internet…' : p.url ? 'Claude está mirando tu plato y calculando las porciones…' : 'Calculando lo que comiste…'}</span></div><button class="b" data-a="plCancela">Cancelar</button>`;
  if (p.modo === 'toma') return `<div class="toma"><label>${ic('foto')}Sacar foto<input type="file" id="fcam" accept="image/*" capture="environment" data-foto></label><label>${ic('galeria')}Elegir de mis fotos<input type="file" id="fgal" accept="image/*" data-foto></label></div>${p.err ? `<p class="error" role="alert">${esc(p.err)}</p>` : ''}<p class="mut">Saca la foto desde arriba, con buena luz y el plato completo. Un tenedor al lado ayuda a calcular el tamaño.</p>${IA.est.fotos ? '' : `<p class="nota">El cálculo automático con foto funciona al abrir la app en claude.ai con tu cuenta. Aquí la foto queda junto a tu comida y tú eliges los alimentos.</p>`}<div class="botonera"><button class="b" data-a="buscar">${ic('lupa')}Buscar alimento</button><button class="b" data-a="escribir">${ic('lapiz')}Escribir</button></div>`;
  if (p.modo === 'texto') return `<div class="campo"><label for="plTexto">Cuéntame qué comiste y cuánto</label><textarea id="plTexto" maxlength="600" placeholder="Por ejemplo: dos huevos revueltos, una marraqueta con palta y un café con leche">${esc(p.texto)}</textarea></div>${p.err ? `<p class="error" role="alert">${esc(p.err)}</p>` : ''}${IA.est.lista ? `<button class="b pri gr anc" data-a="plTextoIr">${p.err ? 'Intentar de nuevo' : 'Calcular calorías'}</button>` : `<p class="nota">El cálculo desde texto funciona al abrir la app en claude.ai con tu cuenta. Mientras tanto, busca los alimentos en la lista.</p><button class="b pri" data-a="buscar">Buscar alimento</button>`}`;
  if (p.modo === 'buscar') return `<div class="campo"><input type="search" id="plQ" aria-label="Buscar alimento" placeholder="Arroz, palta, empanada…" value="${esc(p.q)}" autocomplete="off"></div><div class="resf" id="plRes">${resBusca()}</div><button class="b pri gr anc" data-a="plLista" ${p.items.length ? '' : 'disabled'}>${p.items.length ? `Ver mi plato (${p.items.length})` : 'Elige un alimento'}</button>`;
  const s = sumaI(p.items);
  return `${p.url ? `<img class="prev" src="${p.url}" alt="Tu plato">` : ''}${p.err ? `<p class="error" role="alert">${esc(p.err)}</p>${p.foto && IA.est.fotos ? `<button class="b" data-a="plReintenta">Intentar de nuevo</button>` : ''}` : ''}${p.avisoIA ? `<p class="nota al">${esc(p.avisoIA)}</p>` : ''}
  <div class="campo"><label for="plNombre">Nombre</label><input type="text" id="plNombre" maxlength="60" value="${esc(p.nombre)}" placeholder="Mi plato"></div>
  <div class="total"><span>Total${p.confianza ? `, confianza ${p.confianza}` : ''}</span><b class="num" id="plTot">${nf(s.kcal)} kcal</b></div>
  <div>${p.items.map((i, k) => `<div class="item"><b>${esc(i.n)}</b><span class="kc num" id="plk${k}">${nf(i.kcal * kI(i))} kcal</span><button class="red" data-a="plQuita" data-k="${k}" aria-label="Quitar ${esc(i.n)}">${ic('x')}</button><div class="gr"><input type="range" id="plr${k}" min="5" max="${Math.max(300, Math.round(i.gr * 2.5 / 10) * 10)}" step="5" value="${i.gr}" data-gr="${k}" aria-label="Cantidad de ${esc(i.n)}"><input type="number" inputmode="numeric" id="pln${k}" value="${i.gr}" min="1" max="3000" data-gr="${k}" aria-label="Gramos de ${esc(i.n)}"><span>g</span></div></div>`).join('') || '<p class="mut">Agrega los alimentos de tu plato.</p>'}</div>
  <div class="botonera"><button class="b" data-a="buscar">${ic('mas')}Agregar alimento</button>${IA.est.web && p.items.length && p.via !== 'busca' && !p.fuentes ? `<button class="b" data-a="plWeb">Comparar con internet</button>` : ''}</div>
  ${p.fuentes ? `<div class="nota"><b>${p.cambio}</b>${p.fuentes.length ? `<br>Fuentes: ${p.fuentes.map(f => `<a href="${esc(f.url)}" target="_blank" rel="noopener">${esc(f.title || new URL(f.url).hostname)}</a>`).join(', ')}` : ''}</div>` : ''}
  <div class="grupo"><b>¿Qué comida es?</b><div class="chips">${Object.entries(MOMENTOS).map(([k, n]) => `<button class="chip" data-a="plMom" data-m="${k}" aria-pressed="${p.momento === k}">${n}</button>`).join('')}</div></div>
  ${p.via === 'foto' && p.confianza ? '<p class="mut peq">Una foto no muestra todo: el aceite y el tamaño real pueden variar. Ajusta los gramos si sabes cuánto era.</p>' : ''}
  <div class="botonera"><button class="b pri gr" style="flex:1" data-a="plGuarda" ${p.items.length ? '' : 'disabled'}>${p.id ? 'Guardar cambios' : 'Agregar a mi día'}</button>${p.id ? `<button class="b gr" data-a="plBorra" aria-label="Eliminar comida">${ic('basura')}</button>` : ''}</div>`;
}
function resBusca() {
  const q = sinTildes(U.pl.q).trim(), pf = P(), en = n => U.pl.items.some(i => i.n === n);
  const fila = a => `<button class="fila" data-a="plSuma" data-id="${a.id}"><span class="cu"><b>${a.n}</b><span>${a.por}, ${a.gr} g${sirveAlimento(a, pf) ? '' : '. Está entre lo que evitas'}</span></span><span class="kc">${nf(a.kcal * a.gr / 100)} kcal</span>${en(a.n) ? ic('ok') : ic('mas')}</button>`;
  if (!q) {
    const vistos = new Set(), rec = ALMACEN.lista('comidas').sort((a, b) => b.ts - a.ts).filter(c => c.items?.length && !vistos.has(c.n) && vistos.add(c.n)).slice(0, 4);
    return (rec.length ? `<h3>Repetir</h3>${rec.map(c => `<button class="fila" data-a="plRepite" data-id="${esc(c.id)}">${mini(c)}<span class="cu"><b>${esc(c.n)}</b></span><span class="kc">${nf(c.kcal)} kcal</span>${ic('mas')}</button>`).join('')}<h3 style="margin-top:12px">Más comunes</h3>` : '') + ['arroz', 'pollo', 'huevo', 'pan', 'palta', 'papa', 'plátano', 'ensalada_mixta', 'leche', 'aceite'].map(i => fila(ALIMENTOS[i])).join('');
  }
  const v = Object.values(ALIMENTOS).filter(a => sinTildes(a.n).includes(q)).sort((a, b) => sinTildes(a.n).indexOf(q) - sinTildes(b.n).indexOf(q)).slice(0, 25);
  return v.map(fila).join('') || `<p class="mut">No está en la lista.${IA.est.lista ? ' Usa «Escribir qué comí» y Claude lo calcula.' : ' Prueba con un nombre más simple.'}</p>`;
}
async function preparaFoto(f) {
  const bmp = await createImageBitmap(f), lado = (m, q) => { const e = Math.min(1, m / Math.max(bmp.width, bmp.height)), c = document.createElement('canvas'); c.width = Math.round(bmp.width * e); c.height = Math.round(bmp.height * e); c.getContext('2d').drawImage(bmp, 0, 0, c.width, c.height); return c; };
  const foto = await new Promise((s, n) => lado(1400).toBlob(b => b ? s(b) : n(), 'image/jpeg', .86));
  return { foto, mini: lado(180).toDataURL('image/jpeg', .6) };
}
async function analiza() {
  const p = U.pl; p.ctl = new AbortController(); p.antes = p.modo; p.modo = 'pensando'; p.web = false; p.err = ''; pintaHoja();
  try {
    const r = await IA.plato({ foto: p.foto, texto: p.texto, perfil: P(), signal: p.ctl.signal });
    if (U.pl !== p) return;
    if (!r.ok) { p.err = p.foto ? 'No veo comida en esta foto. Prueba con otra o busca el alimento.' : 'No reconocí ningún alimento. Escríbelo de otra forma.'; p.modo = p.foto ? 'toma' : 'texto'; if (p.foto) { p.foto = null; p.url = ''; p.mini = ''; } return pintaHoja(); }
    Object.assign(p, { modo: 'lista', items: r.items.map(i => ({ ...i, gr0: i.gr })), nombre: r.plato, confianza: r.confianza, avisoIA: r.aviso, fuentes: null }); U.h.t = 'Tu plato'; pintaHoja(); hoja.scrollTop = 0;
  } catch (e) {
    if (U.pl !== p) return;
    if (e?.code === 'cancelled') { p.modo = p.foto ? 'toma' : 'texto'; p.url = ''; p.foto = null; } else { p.err = IA.falla(e); p.modo = p.foto ? 'lista' : 'texto'; }
    pintaHoja();
  }
}
async function comparaWeb() {
  const p = U.pl; p.ctl = new AbortController(); p.modo = 'pensando'; p.web = true; p.err = ''; pintaHoja();
  try {
    const r = await IA.internet(p.items, p.ctl.signal); if (U.pl !== p) return;
    const a = sumaI(p.items).kcal; let n = 0;
    p.items.forEach((i, k) => { const v = r.kcal100[k]; if (!v) return; n++; const nuevo = v * i.gr0 / 100, f = i.kcal ? nuevo / i.kcal : 1; i.kcal = nuevo; if (f < 3 && f > .33) { i.p *= f; i.c *= f; i.g *= f; } });
    const b = sumaI(p.items).kcal; p.fuentes = r.fuentes; p.cambio = n ? `Con ${n} ${n > 1 ? 'valores' : 'valor'} de internet, el total ${Math.abs(b - a) < 10 ? 'se mantiene' : `pasó de ${nf(a)} a ${nf(b)} kcal`}.` : 'No encontré valores claros en internet. Dejé el cálculo original.';
  } catch (e) { if (U.pl !== p) return; if (e?.code !== 'cancelled') p.err = IA.falla(e); }
  p.modo = 'lista'; pintaHoja();
}
function guardaPlato() {
  const p = U.pl, s = sumaI(p.items), id = p.id || uid(), r = x => Math.round(x * 10) / 10;
  const previa = p.id && ALMACEN.uno('comidas', p.id);
  if (p.mini && !p.id) ALMACEN.fotos.pon(id, p.mini);
  ALMACEN.pon('comidas', id, { ...(previa?.receta ? { receta: previa.receta } : {}), fecha: p.id ? previa.fecha : U.dia, ts: p.id ? previa.ts : Date.now(), momento: p.momento, n: p.nombre.trim() || p.items.map(i => i.n.split(',')[0]).slice(0, 2).join(' con ') || 'Mi plato', kcal: Math.round(s.kcal), p: r(s.p), c: r(s.c), g: r(s.g), via: p.via || 'busca', items: p.items.map(i => ({ n: i.n, por: i.por || '', gr: i.gr, gr0: i.gr0, kcal: r(i.kcal), p: r(i.p), c: r(i.c), g: r(i.g) })) });
  cierra(); if (!p.id) { ir('hoy', true); aviso(`Sumaste ${nf(s.kcal)} kcal`); }
}
function comerReceta(r, f, m) {
  const id = uid(), its = r.ia ? [{ n: r.n, por: '1 porción', gr: 100 * f, gr0: 100, kcal: r.kcal, p: r.p, c: r.c, g: r.g }] : r.ing.map(i => ({ n: i.a.n, por: '', gr: Math.round(i.gr * f), gr0: 100, kcal: i.a.kcal, p: i.a.p, c: i.a.c, g: i.a.g })), s = sumaI(its), x = v => Math.round(v * 10) / 10;
  ALMACEN.pon('comidas', id, { fecha: U.dia, ts: Date.now(), momento: m, n: r.n, kcal: Math.round(s.kcal), p: x(s.p), c: x(s.c), g: x(s.g), via: 'receta', receta: r.id, items: its });
  cierra(); ir('hoy', true); aviso(`Sumaste ${nf(s.kcal)} kcal`, 'Deshacer', () => ALMACEN.quita('comidas', id));
}

/* ---------- gimnasio ---------- */
function planActual() {
  const p = P(), d = dosis(p.objetivo, nivelSeguro(p)), c = p.cambios || {};
  return rutina(EJERCICIOS, p).map(x => ({ ...x, items: x.items.map(i => { const n = c[i.id] && EJ[c[i.id]]; return n && apto(n, p) ? { ...prescribe(n, d), de: i.id } : i; }) }));
}
const dosisTx = x => x.min ? `${x.min} minutos` : x.seg ? `${x.series} series de ${x.seg} segundos` : `${x.series} series de ${x.reps} repeticiones`;
const filaEj = x => `<button class="fila" data-a="ejercicio" data-id="${x.id}"><span class="mini">${FIG.svg(EJ[x.id], .25)}</span><span class="cu"><b>${EJ[x.id].n}</b><span>${dosisTx(x)}</span></span>${ic('der')}</button>`;
function vGimnasio() {
  const p = P(), plan = planActual(), prox = plan.length ? entrenos().length % plan.length : 0, x = plan[prox], seguro = nivelSeguro(p) !== p.nivel;
  const ZN = { '': 'Todos', cuad: 'Piernas', femoral: 'Glúteos', pecho: 'Pecho', espalda: 'Espalda', hombro: 'Hombros', biceps: 'Bíceps', triceps: 'Tríceps', core: 'Abdomen', gemelo: 'Pantorrillas', cardio: 'Cardio' };
  return `<div class="pista">${CARRILES}<div class="cont" style="padding-bottom:22px"><header class="arriba"><h1>Gimnasio</h1><button class="red" data-a="perfil" aria-label="Mi perfil">${ic('persona')}</button></header>
    <div style="display:grid;gap:10px;max-width:560px"><div class="seg" role="group" aria-label="Lugar">${[['gym', 'Gimnasio'], ['casa', 'Casa']].map(([k, n]) => `<button data-a="pf" data-k="lugar" data-v="${k}" aria-pressed="${p.lugar === k}">${n}</button>`).join('')}</div><div class="seg" role="group" aria-label="Nivel">${[1, 2, 3].map(k => `<button data-a="pf" data-k="nivel" data-v="${k}" aria-pressed="${p.nivel === k}">${NIVELES[k]}</button>`).join('')}</div>
    <div class="desl" role="group" aria-label="Objetivo" style="margin-inline:0;padding-inline:0">${Object.entries(OBJETIVOS).map(([k, o]) => `<button class="chip" style="${p.objetivo === k ? 'background:var(--amar);color:var(--tinta)' : 'background:rgba(42,15,11,.24)'}" data-a="pf" data-k="objetivo" data-v="${k}" aria-pressed="${p.objetivo === k}">${o.n}</button>`).join('')}</div></div></div></div>
  <div class="cont"><section class="sec">${seguro ? '<p class="nota al" style="margin-bottom:14px">Por la condición de salud que marcaste, la rutina se mantiene en nivel básico. Pide el visto bueno de tu médico antes de empezar.</p>' : ''}${S ? `<div class="tar" style="margin-bottom:18px"><div class="den"><h3>Tienes un entreno abierto</h3><p>${esc(S.nombre)}</p><div class="botonera"><button class="b pri" data-a="seguirSesion">Seguir</button><button class="b" data-a="descartar">Descartar</button></div></div></div>` : ''}
    <div class="tar entreno"><div class="den"><p class="mut" style="font-weight:600">Te toca el día ${prox + 1} de ${plan.length}</p><h2>${x.nombre}</h2><p>${x.items.length} ejercicios, unos ${x.min} minutos</p><div><button class="b pri gr" data-a="iniciar" data-i="${prox}" ${S ? 'disabled' : ''}>Empezar</button></div></div>${FIG.svg(EJ[x.items[0].id], .2, 'viva')}</div></section>
  <section class="sec" style="padding-top:0"><div class="cab"><h2>Tu semana</h2><div class="chips" role="group" aria-label="Días por semana" style="gap:4px;flex-wrap:nowrap;align-items:center"><span class="peq mut" style="margin-right:4px">Días</span>${[2, 3, 4, 5, 6].map(n => `<button class="red chip" style="padding:0;justify-content:center" data-a="pf" data-k="dias" data-v="${n}" aria-pressed="${p.dias === n}" aria-label="${n} días">${n}</button>`).join('')}</div></div>
    ${plan.map(d => `<details class="dia" ${d.i === prox ? 'open' : ''}><summary><span class="cu"><b>Día ${d.i + 1}: ${d.nombre}</b><br><span class="mut peq">${d.items.length} ejercicios, ${d.min} min</span></span>${ic('abajo')}</summary><div class="den">${d.items.map(filaEj).join('')}<button class="b" style="margin-top:8px" data-a="iniciar" data-i="${d.i}" ${S ? 'disabled' : ''}>Hacer este día</button></div></details>`).join('')}
    ${p.lugar === 'gym' ? '<p class="mut peq" style="margin-top:12px">Son máquinas comunes en cadenas como Smart Fit; cada sede cambia. Si falta una, entra al ejercicio y toca «No tengo esta máquina».</p>' : ''}</section>
  <section class="sec" style="padding-top:0"><div class="cab"><h2>Todos los ejercicios</h2></div><div class="desl" style="margin-bottom:14px">${Object.entries(ZN).map(([k, n]) => `<button class="chip" data-a="zona" data-z="${k}" aria-pressed="${U.zonaE === k}">${n}</button>`).join('')}</div><div class="rejej">${EJERCICIOS.filter(e => e.lugar === p.lugar && (!U.zonaE || e.zona === U.zonaE)).map(e => `<button data-a="ejercicio" data-id="${e.id}">${FIG.svg(e, .25)}${e.n}<span>${e.equipo}</span></button>`).join('')}</div></section></div>`;
}
const hEjercicio = (id, enSesion) => () => {
  const e = EJ[id], mc = marcas(entrenos())[id], alt = alternativas(EJERCICIOS, P(), id).slice(0, 4);
  return `<div class="escena">${FIG.svg(e, .2, 'viva')}</div><p><b>${e.musc}</b><br><span class="mut">${e.equipo}</span></p>${(P().lesiones || []).some(l => e.evita.includes(l)) ? '<p class="nota al">Este ejercicio carga una zona que marcaste con dolor. Mejor elige un reemplazo.</p>' : ''}<ol class="pasos">${e.pasos.map(x => `<li>${x}</li>`).join('')}</ol><p class="nota"><b>Ojo:</b> ${e.ojo}</p>${mc ? `<p><b>Tu récord:</b> ${marcaTx(mc)}</p>` : ''}
  ${alt.length ? `<h3>${e.maquina ? 'No tengo esta máquina' : 'Cambiar por otro'}</h3><p class="mut">Trabajan lo mismo. Al elegir uno, queda en tu rutina.</p><div class="rejej elige">${alt.map(a => `<button data-a="cambia" data-de="${id}" data-id="${a.id}" data-s="${enSesion ? 1 : ''}">${FIG.svg(a, .2, 'viva')}${a.n}<span>${a.equipo}</span></button>`).join('')}</div>` : ''}`;
};
const marcaTx = m => m.t === 'kg' ? `${nf(m.kg, 1)}\u00a0kg\u00a0x\u00a0${m.reps}` : m.t === 'seg' ? `${m.seg} segundos` : `${m.reps} repeticiones`;

/* ---------- sesión ---------- */
const lleva = e => e.tipo === 'reps' && /mancuerna|barra|máquina|polea|mochila|botella/i.test(e.equipo) && e.id !== 'dominada';
const segundos = () => S ? ((S.pausadoEn || Date.now()) - S.ini - S.pausa) / 1000 : 0;
const guardaS = () => ALMACEN.sesion.pon(S || undefined);
function creaSets(x) {
  const e = EJ[x.id], ult = entrenos().flatMap(w => (w.ej || []).filter(y => y.id === x.id))[0];
  return { id: x.id, desc: x.desc, ok: false, sets: Array.from({ length: x.series }, (_, i) => { const u = ult?.sets?.[Math.min(i, ult.sets.length - 1)]; return x.min ? { min: x.min, ok: false } : x.seg ? { seg: x.seg, ok: false } : { kg: lleva(e) ? u?.kg || '' : 0, reps: x.reps, ok: false }; }) };
}
function inicia(i) {
  const d = planActual()[i], p = P(); cierra();
  S = { id: uid(), ini: Date.now(), pausa: 0, pausadoEn: null, nombre: d.nombre, lugar: p.lugar, nivel: nivelSeguro(p), i: 0, ej: d.items.map(creaSets), timer: null }; guardaS(); U.verSesion = true; pinta(true);
}
function vSesion() {
  const x = S.ej[S.i], e = EJ[x.id], n = S.ej.length, hechos = S.ej.filter(y => y.ok).length, kg = lleva(e);
  return `<main class="sesion"><div class="pista"><div class="cont"><header class="arriba"><button class="red" data-a="minimiza" aria-label="Volver sin terminar">${ic('abajo')}</button><span class="num reloj" id="rel">${reloj(segundos())}</span><button class="b" style="background:rgba(42,15,11,.24);color:#fff;min-height:44px;padding:0 14px" data-a="pausa">${ic(S.pausadoEn ? 'play' : 'pausa')}${S.pausadoEn ? 'Seguir' : 'Pausar'}</button></header>
    <div class="tramos" role="group" aria-label="Ejercicios">${S.ej.map((y, i) => `<button class="${y.ok ? 'ok' : ''}" data-a="irEj" data-i="${i}" ${i === S.i ? 'aria-current="step"' : ''} aria-label="${EJ[y.id].n}${y.ok ? ', completado' : ''}"><i></i></button>`).join('')}</div></div></div>
  <div class="cont dosc alto" style="width:100%;align-content:start;padding-inline:0"><div class="escena">${FIG.svg(e, .2, S.pausadoEn ? '' : 'viva')}</div><div style="padding:18px 18px 26px;display:grid;gap:14px;align-content:start"><div><p class="mut" style="font-weight:600">Ejercicio ${S.i + 1} de ${n}</p><h1 style="font-size:30px">${e.n}</h1><p class="mut">${e.musc}. ${e.equipo}.</p></div>
    <div>${x.sets.map((s, k) => `<div class="serie ${kg ? '' : 'sin'}"><b>${s.min ? 'Tiempo' : 'Serie ' + (k + 1)}</b>${s.min !== undefined ? `<label>Minutos<input type="number" inputmode="decimal" id="s${k}m" value="${s.min}" data-set="${k}" data-c="min"></label>` : s.seg !== undefined ? `<label>Segundos<input type="number" inputmode="numeric" id="s${k}s" value="${s.seg}" data-set="${k}" data-c="seg"></label>` : `${kg ? `<label>Kilos<input type="number" inputmode="decimal" id="s${k}k" value="${s.kg}" placeholder="0" data-set="${k}" data-c="kg"></label>` : ''}<label>Repeticiones<input type="number" inputmode="numeric" id="s${k}r" value="${s.reps}" data-set="${k}" data-c="reps"></label>`}<button class="ok-b" data-a="set" data-k="${k}" aria-pressed="${s.ok}" aria-label="${s.ok ? 'Desmarcar' : 'Marcar'} ${s.min ? 'tiempo' : 'serie ' + (k + 1)}">${ic('ok')}</button></div>`).join('')}
    <div class="botonera" style="margin-top:8px">${e.tipo !== 'reps' ? `<button class="b" data-a="crono">${ic('play')}Usar cronómetro</button>` : `<button class="tx" data-a="masSerie">${ic('mas')}Otra serie</button>`}<button class="tx" data-a="verEj" data-id="${x.id}">${e.maquina ? 'No tengo esta máquina' : 'Cambiar ejercicio'}</button></div></div>
    <ol class="pasos">${e.pasos.map(t => `<li>${t}</li>`).join('')}</ol><p class="nota"><b>Ojo:</b> ${e.ojo}</p></div></div>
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
  const ej = S.ej.map(x => ({ id: x.id, sets: x.sets.filter(s => s.ok).map(s => s.min !== undefined ? { min: num(s.min) } : s.seg !== undefined ? { seg: num(s.seg) } : { kg: num(s.kg), reps: num(s.reps) }) })).filter(x => x.sets.length);
  const cardio = ej.filter(x => EJ[x.id].tipo === 'min').map(x => ({ met: EJ[x.id].met, min: Math.min(180, x.sets[0].min) })), mc = cardio.reduce((a, c) => a + c.min, 0);
  const est = S.ej.filter(x => EJ[x.id].tipo !== 'min').reduce((a, x) => a + x.sets.filter(s => s.ok).length * ((num(s0(x).seg) || num(s0(x).reps) * 4) + x.desc) / 60 + .5, 0);
  const minF = limita(dur / 60 - mc, est * .6, est * 1.7), prev = entrenos();
  const w = calcula({ fecha: fechaISO(new Date(S.ini)), ts: S.ini, dur, nombre: S.nombre, lugar: S.lugar, nivel: S.nivel, esfuerzo: 2, minF: Math.round(minF * 10) / 10, cardio, ej, hechos: S.ej.filter(x => x.ok).length, total: S.ej.length, series: ej.reduce((a, x) => a + x.sets.length, 0), vol: Math.round(ej.reduce((a, x) => a + x.sets.reduce((b, s) => b + (s.kg || 0) * (s.reps || 0), 0), 0)) });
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
  <p class="nota">Hoy tu meta de agua sube medio litro.</p><button class="b pri gr anc" data-a="finOk">Listo</button></div></main>`;
}

/* ---------- progreso ---------- */
function racha() { const s = new Set([...ALMACEN.lista('comidas'), ...ALMACEN.lista('entrenos')].map(x => x.fecha)); let d = fechaISO(), n = 0; if (!s.has(d)) d = sumaDias(d, -1); while (s.has(d)) { n++; d = sumaDias(d, -1); } return n; }
const ult7 = () => Array.from({ length: 7 }, (_, i) => { const f = sumaDias(fechaISO(), i - 6); return { f, v: Math.round(suma(comidasDe(f)).kcal), a: agua(f) }; });
const pesosOrd = () => ALMACEN.lista('pesos').sort((a, b) => a.fecha < b.fecha ? -1 : 1);
function vProgreso() {
  const p = P(), m = M(), e = entrenos(), sem = e.filter(x => x.fecha > sumaDias(fechaISO(), -7)), d = ult7(), con = d.filter(x => x.v), mc = marcas(e), ps = pesosOrd(), dif = ps.length > 1 ? ps[ps.length - 1].kg - ps[0].kg : 0;
  return `<div class="pista">${CARRILES}<div class="cont"><header class="arriba"><h1>Progreso</h1><button class="red" data-a="perfil" aria-label="Mi perfil">${ic('persona')}</button></header><div class="macros" style="padding-top:8px"><div><b class="num" style="font-size:44px;line-height:1.1">${racha()}</b>${racha() === 1 ? 'día seguido' : 'días seguidos'} anotando</div><div><b class="num" style="font-size:44px;line-height:1.1">${sem.length}<small style="font-size:.5em"> de ${p.dias}</small></b>entrenos en 7 días</div><div><b class="num" style="font-size:44px;line-height:1.1">${nf(sem.reduce((s, x) => s + x.kcal, 0))}</b>kcal quemadas en 7 días</div></div></div></div>
  <div class="cont dosc alto"><section class="sec"><h2>${con.length ? `Comiste ${nf(con.reduce((s, x) => s + x.v, 0) / con.length)} kcal al día en promedio` : 'Calorías de tus últimos 7 días'}</h2><p class="mut peq" style="margin:4px 0 14px">${con.length ? `Promedio de ${con.length} ${con.length === 1 ? 'día anotado' : 'días anotados'}. La línea marca tu máximo de ${nf(m.kcal)}.` : 'Anota tu primera comida para ver las barras.'}</p><div class="graf" data-graf="kcal"></div><details class="mas"><summary>Ver tabla</summary><table class="tabla"><thead><tr><th>Día</th><th>Calorías</th><th>Agua</th></tr></thead><tbody>${d.map(x => `<tr><td>${nombreDia(x.f)}</td><td>${nf(x.v)} kcal</td><td>${lt(x.a)} L</td></tr>`).join('')}</tbody></table></details></section>
  <section class="sec"><h2>${ps.length > 1 ? `${dif === 0 ? 'Tu peso se mantiene' : `${dif < 0 ? 'Bajaste' : 'Subiste'} ${nf(Math.abs(dif), 1)} kg`} en ${nf(p.peso, 1)} kg` : `Pesas ${nf(p.peso, 1)} kg`}</h2><p class="mut peq" style="margin:4px 0 14px">Anótalo una vez por semana, en la mañana. Tus calorías se recalculan solas.</p>${ps.length > 1 ? '<div class="graf" data-graf="peso"></div>' : ''}<form id="fPeso" class="botonera" style="margin-top:12px"><input type="number" step="0.1" inputmode="decimal" id="kg" aria-label="Peso de hoy en kilos" placeholder="${nf(p.peso, 1)}" style="flex:1"><button class="b pri">Anotar peso</button></form></section></div>
  <div class="cont dosc alto"><section class="sec" style="padding-top:0"><div class="cab"><h2>Tus récords</h2></div>${Object.keys(mc).length ? `<table class="tabla"><tbody>${Object.entries(mc).filter(([id]) => EJ[id] && EJ[id].tipo !== 'min').map(([id, x]) => `<tr><td>${EJ[id].n}</td><td><b>${marcaTx(x)}</b></td></tr>`).join('')}</tbody></table>` : '<div class="vacio"><p>Cuando completes tu primer entreno, aquí quedan tus mejores marcas.</p><button class="b pri" data-a="tab" data-t="gimnasio">Ir al gimnasio</button></div>'}</section>
  <section class="sec" style="padding-top:0"><div class="cab"><h2>Entrenos</h2></div>${e.length ? e.slice(0, 20).map(x => `<div class="fila"><span class="cu"><b>${esc(x.nombre)}</b><span>${nombreDia(x.fecha)}, ${reloj(x.dur)}, ${x.series} series</span></span><span class="kc">${nf(x.kcal)} kcal</span><button class="red" data-a="borraE" data-id="${esc(x.id)}" aria-label="Eliminar entreno">${ic('basura')}</button></div>`).join('') : '<p class="mut">Aún no hay entrenos.</p>'}</section></div>`;
}
function grafica(el) {
  const W = el.clientWidth; if (!W) return; const H = 190, b = 24, t = 22;
  if (el.dataset.graf === 'kcal') {
    const d = ult7(), m = M().kcal, mx = Math.max(m * 1.15, ...d.map(x => x.v)), y = v => t + (H - t - b) * (1 - v / mx), an = (W - 48) / 7, w = Math.min(34, an * .56);
    el.innerHTML = `<svg viewBox="0 0 ${W} ${H}" height="${H}" role="img" aria-label="Calorías de los últimos siete días">${d.map((x, i) => { const cx = an * i + an / 2, y0 = H - b, y1 = x.v ? Math.min(y0 - 4, y(x.v)) : y0 - 4; return `<path class="bar ${x.v ? '' : 'v'}" d="M${cx - w / 2} ${y0}V${y1 + 4}q0-4 4-4H${cx + w / 2 - 4}q4 0 4 4V${y0}Z"/><text x="${cx}" y="${H - 5}" text-anchor="middle">${i === 6 ? 'Hoy' : new Date(x.f + 'T12:00').toLocaleDateString('es', { weekday: 'short' }).slice(0, 3)}</text>`; }).join('')}<line class="meta" x1="0" x2="${W - 48}" y1="${y(m)}" y2="${y(m)}"/><text x="${W}" y="${y(m) + 5}" text-anchor="end" style="fill:var(--ink)">${nf(m)}</text>${d.map((x, i) => `<rect class="zona" x="${an * i}" y="0" width="${an}" height="${H}" data-gx="${an * i + an / 2}" data-gy="${x.v ? y(x.v) - 6 : H - b - 10}" data-gt="${nombreDia(x.f)}: ${nf(x.v)} kcal"/>`).join('')}</svg>`;
  } else {
    const d = pesosOrd().slice(-30), v = d.map(x => x.kg), a = Math.min(...v) - 1, z = Math.max(...v) + 1, x = i => 8 + (W - 16) * (d.length > 1 ? i / (d.length - 1) : .5), y = k => t + (H - t - b) * (1 - (k - a) / (z - a)), fd = f => new Date(f + 'T12:00').toLocaleDateString('es', { day: 'numeric', month: 'short' }), an = (W - 16) / (d.length - 1);
    el.innerHTML = `<svg viewBox="0 0 ${W} ${H}" height="${H}" role="img" aria-label="Tu peso en el tiempo"><path class="lin" d="M${d.map((q, i) => `${x(i)} ${y(q.kg)}`).join('L')}"/>${d.map((q, i) => `<circle class="pt" cx="${x(i)}" cy="${y(q.kg)}" r="5"/>`).join('')}<text x="8" y="${y(v[0]) - 11}">${nf(v[0], 1)}</text><text x="${W}" y="${y(v[v.length - 1]) - 11}" text-anchor="end" style="fill:var(--ink)">${nf(v[v.length - 1], 1)} kg</text><text x="0" y="${H - 5}">${fd(d[0].fecha)}</text><text x="${W}" y="${H - 5}" text-anchor="end">${fd(d[d.length - 1].fecha)}</text>${d.map((q, i) => `<rect class="zona" x="${x(i) - an / 2}" y="0" width="${an}" height="${H}" data-gx="${x(i)}" data-gy="${y(q.kg) - 10}" data-gt="${fd(q.fecha)}: ${nf(q.kg, 1)} kg"/>`).join('')}</svg>`;
  }
}
const roGraf = new ResizeObserver(es => es.forEach(e => grafica(e.target)));
const globo = e => { document.querySelectorAll('.globo').forEach(g => g.remove()); const z = e.target.closest?.('.zona'); if (!z) return; const g = document.createElement('div'), G = z.closest('.graf'); g.className = 'globo'; g.textContent = z.dataset.gt; G.append(g); g.style.left = limita(+z.dataset.gx, g.offsetWidth / 2, G.clientWidth - g.offsetWidth / 2) + 'px'; g.style.top = z.dataset.gy + 'px'; };
app.addEventListener('pointerover', globo); app.addEventListener('pointerdown', globo);

/* ---------- perfil ---------- */
function hPerfil() {
  const p = P(), m = M(), si = (l, o) => (l || []).map(x => o[x]).join(', ') || 'Nada marcado';
  return `<div class="total"><span>Máximo diario</span><b class="num">${nf(m.kcal)} kcal</b></div><table class="tabla"><tbody>${[['Datos', `${p.edad} años, ${nf(p.estatura)} cm, ${nf(p.peso, 1)} kg`], ['Objetivo', OBJETIVOS[p.objetivo].n], ['Actividad', ACTIVIDADES[p.actividad].n], ['Comida', DIETAS[p.dieta][0]], ['Evitas', [si(p.alergias, ALERGIAS), p.noGusta].filter(x => x && x !== 'Nada marcado').join(', ') || 'Nada marcado'], ['Salud', si(p.salud, SALUD)], ['Lesiones', si(p.lesiones, LESIONES)], ['Agua', `${lt(m.agua)} litros`]].map(([a, b]) => `<tr><td class="mut">${a}</td><td>${esc(b)}</td></tr>`).join('')}</tbody></table>
  ${m.avisos.map(a => `<p class="nota">${esc(a)}</p>`).join('')}<button class="b pri anc" data-a="editar">Cambiar mis respuestas</button><claude-share hidden><button class="b anc">Compartir la app</button></claude-share>
  <details class="mas"><summary>Cómo se calculan los números</summary><div style="display:grid;gap:10px"><p><b>Calorías:</b> fórmula de Mifflin-St Jeor (1990) para adultos y de Henry (2005) para menores de 18, multiplicada por tu actividad. Para bajar grasa restamos 20 %, con un tope de 600 kcal; para definir, 12 %; para ganar músculo sumamos 10 %.</p><p><b>Agua:</b> 35 ml por kilo, entre 1,5 y 4 litros, más medio litro si entrenas.</p><p><b>Entreno:</b> los MET del <a href="https://pacompendium.com/conditioning-exercise" target="_blank" rel="noopener">Compendio de Actividad Física 2024</a> por tu peso y el tiempo. No las sumamos a tu máximo porque tu actividad ya está incluida; así no cuentas dos veces.</p><p><b>Alimentos:</b> valores aproximados de tablas de composición, por 100 g.</p><p>Todo es una estimación. Ajusta según cómo cambia tu peso en 2 o 3 semanas.</p></div></details>
  <p class="mut peq">${ALMACEN.estado === 'nube' ? 'Tus datos se guardan en tu cuenta, en un espacio que solo tú puedes leer.' : 'Tus datos se guardan solo en este navegador.'} Las fotos chicas quedan en este dispositivo.</p>
  ${U.borrar ? `<div class="nota al"><p>Se borran tu perfil, comidas, entrenos y pesos. No se puede deshacer.</p><div class="botonera" style="margin-top:10px"><button class="b cla" data-a="borraSi">Borrar todo</button><button class="b lin" data-a="borraNo">Conservar</button></div></div>` : '<button class="tx" data-a="borraAsk">Borrar mis datos</button>'}`;
}

/* ---------- marco, navegación y eventos ---------- */
const TABS = { hoy: ['Hoy', vHoy], comidas: ['Comidas', vComidas], gimnasio: ['Gimnasio', vGimnasio], progreso: ['Progreso', vProgreso] };
const vTabs = () => { const b = k => `<button data-a="tab" data-t="${k}" ${U.tab === k ? 'aria-current="page"' : ''}>${ic(k)}${TABS[k][0]}</button>`; return `<main class="marco">${TABS[U.tab][1]()}</main><nav class="tabs" aria-label="Secciones">${b('hoy')}${b('comidas')}<button class="foto" data-a="foto" aria-label="Foto del plato">${ic('foto')}</button>${b('gimnasio')}${b('progreso')}</nav>`; };
function pinta(arriba) {
  const y = scrollY, foco = document.activeElement?.id, ab = [...document.querySelectorAll('.dia')].map(d => d.open), av = U.tabPintada === U.tab;
  app.innerHTML = U.paso !== null ? vPreguntas() : !P() ? vPortada() : U.fin ? vFin() : S && U.verSesion ? vSesion() : vTabs();
  if (av && !arriba) document.querySelectorAll('.dia').forEach((d, i) => { if (i in ab) d.open = ab[i]; }); U.tabPintada = U.tab;
  scrollTo(0, arriba ? 0 : y); if (foco && !hoja.open && !arriba) document.getElementById(foco)?.focus({ preventScroll: true });
  roGraf.disconnect(); document.querySelectorAll('[data-graf]').forEach(g => roGraf.observe(g));
  const a = $('.anillo .av'); if (a) requestAnimationFrame(() => requestAnimationFrame(() => { a.style.strokeDashoffset = a.dataset.fin; }));
  if (P()) U.pct = Math.round(suma(comidasDe(U.dia)).kcal / M().kcal * 100);
  anima();
}
function ir(t, arriba = true) { U.tab = t; if (location.hash !== '#' + t) { try { history.replaceState(null, '', '#' + t); } catch { /* marco sin historial */ } } pinta(arriba); }
addEventListener('hashchange', () => { const t = location.hash.slice(1); if (TABS[t] && t !== U.tab && P()) { U.tab = t; pinta(true); } });
const guardaPerfil = x => ALMACEN.pon('perfil', 'yo', { ...P(), ...x });

const A = {
  empezar() { const g = ALMACEN.borrador.lee(null); U.b = g?.b || {}; U.paso = g ? Math.min(g.paso, PASOS.length - 1) : 0; pinta(true); },
  sigue() { const e = leePaso(); if (e) { $('#perr').textContent = e; return; } U.paso++; pinta(true); },
  atras() { if (U.paso < PASOS.length) leePaso(); if (U.paso === 0) { U.paso = null; U.editando = false; } else U.paso--; pinta(true); },
  entrar() { const nuevo = !P(), b = { ...U.b, salud: U.b.salud || [], lesiones: U.b.lesiones || [], alergias: U.b.alergias || [], gustos: U.b.gustos || [], creado: U.b.creado || Date.now() }, antes = P()?.peso; U.paso = null; ALMACEN.borrador.pon(undefined); if (nuevo || antes !== b.peso) ALMACEN.pon('pesos', fechaISO(), { fecha: fechaISO(), kg: b.peso }); ALMACEN.pon('perfil', 'yo', b); ir('hoy'); },
  paso1(d) { const i = document.getElementById(d.id), v = Math.round(((parseFloat(i.value) || 0) + +d.d) * 10) / 10; i.value = v; document.getElementById(d.id + '-r').value = v; },
  tab(d) { cierra(); if (d.t === 'hoy') U.dia = fechaISO(); ir(d.t); },
  dia(d) { const n = sumaDias(U.dia, +d.d); if (n <= fechaISO()) { U.dia = n; pinta(); } },
  perfil() { U.borrar = false; abre('Mi perfil', hPerfil); }, cierra, avisoBoton() { avisoEl.textContent = ''; avF?.(); },
  editar() { cierra(); U.b = JSON.parse(JSON.stringify(P())); U.paso = 0; pinta(true); },
  borraAsk() { U.borrar = true; pintaHoja(); hoja.scrollTop = 1e6; }, borraNo() { U.borrar = false; pintaHoja(); }, borraSi() { cierra(); S = null; U.b = {}; ALMACEN.borraTodo(); pinta(true); aviso('Se borraron tus datos'); },
  vaso(d) { const n = +d.n * 250; ponAgua(agua(U.dia) >= n && agua(U.dia) < n + 250 ? n - 250 : n); }, agua(d) { ponAgua(agua(U.dia) + +d.ml); },
  foto() { abrePlato({ via: 'foto' }); }, escribir() { const p = U.pl; abrePlato({ modo: 'texto', via: 'texto', ...(p?.items.length ? { items: p.items } : {}) }); },
  buscar() { if (U.pl) { U.pl.modo = 'buscar'; U.pl.q = ''; U.h.t = 'Buscar alimento'; pintaHoja(); } else abrePlato({ modo: 'buscar', via: 'busca' }); hoja.querySelector('#plQ')?.focus(); },
  plSuma(d) { const a = ALIMENTOS[d.id], l = U.pl.items, k = l.findIndex(i => i.n === a.n); k >= 0 ? l.splice(k, 1) : l.push(deAlimento(a)); const y = hoja.querySelector('#plRes').scrollTop; pintaHoja(); hoja.querySelector('#plRes').scrollTop = y; },
  plRepite(d) { const c = ALMACEN.uno('comidas', d.id); Object.assign(U.pl, { items: c.items.map(i => ({ ...i })), nombre: c.n, modo: 'lista' }); U.h.t = 'Tu plato'; pintaHoja(); },
  plLista() { U.pl.modo = 'lista'; U.h.t = 'Tu plato'; pintaHoja(); hoja.scrollTop = 0; },
  plQuita(d) { U.pl.items.splice(+d.k, 1); pintaHoja(); }, plMom(d) { U.pl.momento = d.m; pintaHoja(); },
  plTextoIr() { U.pl.texto = hoja.querySelector('#plTexto').value.trim(); if (U.pl.texto.length < 3) { U.pl.err = 'Escribe al menos un alimento.'; return pintaHoja(); } analiza(); },
  plReintenta() { analiza(); }, plCancela() { U.pl.ctl?.abort(); }, plWeb() { comparaWeb(); }, plGuarda() { guardaPlato(); },
  plBorra() { const id = U.pl.id, c = ALMACEN.uno('comidas', id); cierra(); ALMACEN.quita('comidas', id); aviso('Comida eliminada', 'Deshacer', () => ALMACEN.pon('comidas', id, c)); },
  editaComida(d) { const c = ALMACEN.uno('comidas', d.id); abrePlato({ modo: 'lista', id: d.id, items: (c.items || []).map(i => ({ ...i })), nombre: c.n, momento: c.momento, via: c.via, url: ALMACEN.fotos.de(d.id) || '' }); },
  receta(d) { const r = recetaDe(d.id); abre(r.n, hReceta(r, +d.f, d.m)); }, porcion(d) { const r = recetaDe(d.id); U.h.f = hReceta(r, +d.f, d.m); pintaHoja(); }, comerReceta(d) { comerReceta(recetaDe(d.id), +d.f, d.m); },
  otra(d) { U.giros[d.m] = (U.giros[d.m] || 0) + 1; pinta(); }, momR(d) { U.momR = d.m; pinta(); },
  crear(d) { U.cr = { m: d.m || momentoAhora(), idea: '' }; abre('Crear una receta', hCrear); }, crMom(d) { U.cr.idea = hoja.querySelector('#crIdea').value; U.cr.m = d.m; pintaHoja(); },
  async crIr() {
    const c = U.cr, p = P(); c.idea = hoja.querySelector('#crIdea').value; c.pensando = true; c.err = ''; pintaHoja(); const ctl = U.rc = new AbortController();
    try { const q = M().kcal - suma(comidasDe(fechaISO())).kcal, r = await IA.receta({ perfil: { ...p, alergias: (p.alergias || []).map(a => ALERGIAS[a]), gustos: (p.gustos || []).map(g => GUSTOS[g]), salud: (p.salud || []).map(s => SALUD[s]) }, momento: MOMENTOS[c.m], kcal: limita(Math.min(M().kcal * REPARTO[c.m], q > 150 ? q : 1e9), 150, 1100), idea: c.idea, signal: ctl.signal }); if (ctl.signal.aborted) return; U.nueva = { ...r, id: 'ia-' + uid(), ia: true, m: [c.m], gustos: [], ing: r.ing.map(i => ({ a: conAlimento(i.n), gr: i.gr })) }; U.h.t = U.nueva.n; U.h.f = hReceta(U.nueva, 1, c.m); }
    catch (e) { if (ctl.signal.aborted) return; c.err = IA.falla(e); } finally { c.pensando = false; } pintaHoja(); hoja.scrollTop = 0;
  },
  guardaR() { const r = U.nueva; ALMACEN.pon('recetas', r.id, { n: r.n, min: r.min, kcal: r.kcal, p: r.p, c: r.c, g: r.g, m: r.m, gustos: [], pasos: r.pasos, ia: true, ing: r.ing.map(i => ({ n: i.a.n, gr: i.gr })) }); pintaHoja(); aviso('Receta guardada'); }, olvidaR(d) { cierra(); ALMACEN.quita('recetas', d.id); },
  pf(d) { guardaPerfil({ [d.k]: isNaN(d.v) ? d.v : +d.v }); }, zona(d) { U.zonaE = d.z; pinta(); },
  ejercicio(d) { abre(EJ[d.id].n, hEjercicio(d.id)); }, verEj(d) { abre(EJ[d.id].n, hEjercicio(d.id, true)); },
  cambia(d) {
    const p = P(), c = { ...(p.cambios || {}) }, orig = Object.keys(c).find(k => c[k] === d.de) || d.de; if (orig === d.id) delete c[orig]; else c[orig] = d.id;
    if (d.s && S) { S.ej[S.i] = creaSets(prescribe(EJ[d.id], dosis(p.objetivo, S.nivel))); S.timer = null; guardaS(); } cierra(); guardaPerfil({ cambios: c }); aviso(`Listo: ahora harás ${EJ[d.id].n.toLowerCase()}`);
  },
  iniciar(d) { if (S) { U.verSesion = true; return pinta(true); } inicia(+d.i); }, seguirSesion() { U.verSesion = true; pinta(true); }, minimiza() { U.verSesion = false; pinta(true); }, descartar() { const v = S; S = null; guardaS(); pinta(); aviso('Entreno descartado', 'Deshacer', () => { S = v; guardaS(); pinta(); }); },
  pausa() { if (S.pausadoEn) { const x = Date.now() - S.pausadoEn; S.pausa += x; if (S.timer) S.timer.fin += x; S.pausadoEn = null; } else S.pausadoEn = Date.now(); guardaS(); pinta(); },
  irEj(d) { S.i = +d.i; guardaS(); pinta(); }, set(d) { marcaSet(+d.k); guardaS(); pinta(); }, masSerie() { const x = S.ej[S.i], u = x.sets[x.sets.length - 1]; x.sets.push({ ...u, ok: false }); x.ok = false; guardaS(); pinta(); },
  crono() { const x = S.ej[S.i], k = Math.max(0, x.sets.findIndex(s => !s.ok)), s = x.sets[k]; S.timer = { tipo: 'trab', i: S.i, k, fin: Date.now() + (s.min !== undefined ? (parseFloat(s.min) || 1) * 60 : parseFloat(s.seg) || 30) * 1000 }; guardaS(); pinta(); },
  mas15() { if (S.timer) { S.timer.fin += 15000; guardaS(); } }, saltaT() { S.timer = null; guardaS(); pinta(); }, completa, terminar() { termina(); },
  esfuerzo(d) { const w = ALMACEN.uno('entrenos', U.fin.id); ALMACEN.pon('entrenos', U.fin.id, calcula({ ...w, esfuerzo: +d.e })); }, finOk() { U.fin = null; ir('hoy'); },
  borraE(d) { const w = ALMACEN.uno('entrenos', d.id); ALMACEN.quita('entrenos', d.id); aviso('Entreno eliminado', 'Deshacer', () => ALMACEN.pon('entrenos', d.id, w)); },
};
function ponAgua(ml) { ALMACEN.pon('agua', U.dia, { fecha: U.dia, ml: limita(ml, 0, 8000) }); }

document.addEventListener('click', e => { const b = e.target.closest('[data-a]'); if (!b || b.disabled) return; const f = A[b.dataset.a]; if (f) { e.preventDefault(); f(b.dataset); } });
document.addEventListener('submit', e => { e.preventDefault(); if (e.target.id === 'preg') A.sigue(); if (e.target.id === 'fPeso') { const v = Math.round(parseFloat($('#kg').value) * 10) / 10; if (!(v >= 30 && v <= 300)) return aviso('Escribe tu peso en kilos, entre 30 y 300'); $('#kg').value = ''; document.activeElement?.blur(); ALMACEN.pon('pesos', fechaISO(), { fecha: fechaISO(), kg: v }); guardaPerfil({ peso: v }); aviso(`Anotado. Tu máximo ahora es ${nf(M().kcal)} kcal`); } });
document.addEventListener('input', e => {
  const t = e.target, d = t.dataset;
  if (d.rango) document.getElementById(d.rango).value = t.value;
  else if (t.closest('.medida')) document.getElementById(t.id + '-r').value = t.value;
  else if (d.gr !== undefined) { const i = U.pl.items[+d.gr], v = limita(Math.round(+t.value) || 0, 0, 3000); i.gr = v; for (const x of ['plr', 'pln']) { const o = document.getElementById(x + d.gr); if (o !== t) o.value = v; } document.getElementById('plk' + d.gr).textContent = nf(i.kcal * kI(i)) + ' kcal'; $('#plTot').textContent = nf(sumaI(U.pl.items).kcal) + ' kcal'; }
  else if (d.set !== undefined && S) { S.ej[S.i].sets[+d.set][d.c] = t.value; if (d.c === 'kg') for (const [k, s] of S.ej[S.i].sets.entries()) if (k > +d.set && !s.ok) { s.kg = t.value; const o = document.getElementById(`s${k}k`); if (o) o.value = t.value; } guardaS(); }
  else if (t.id === 'plNombre') U.pl.nombre = t.value; else if (t.id === 'plTexto') U.pl.texto = t.value; else if (t.id === 'crIdea') U.cr.idea = t.value;
  else if (t.id === 'plQ') { U.pl.q = t.value; $('#plRes').innerHTML = resBusca(); }
  else if (t.id === 'buscaR') { U.filtroR = t.value; $('#listaR').innerHTML = listaR(); }
});
document.addEventListener('change', async e => {
  if (e.target.closest('#preg')) leePaso();
  if (e.target.dataset.foto === undefined || !e.target.files?.[0]) return;
  const p = U.pl, f = e.target.files[0];
  try { const r = await preparaFoto(f); if (U.pl !== p) return; if (p.url) URL.revokeObjectURL(p.url); Object.assign(p, { foto: r.foto, mini: r.mini, url: URL.createObjectURL(r.foto), via: 'foto', err: '' }); }
  catch { p.err = 'No pude abrir esa foto. Prueba con otra en JPG o PNG.'; return pintaHoja(); }
  if (IA.est.fotos) analiza(); else { p.modo = 'buscar'; U.h.t = '¿Qué hay en el plato?'; pintaHoja(); }
});
document.addEventListener('visibilitychange', () => { if (document.hidden) return; const h = fechaISO(); if (h !== U.hoyVisto) { if (U.dia === U.hoyVisto) U.dia = h; U.hoyVisto = h; if (!S || !U.verSesion) pinta(); } });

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
hot?.snapshot?.(() => { if (U.paso !== null) leePaso(); return { u: { tab: U.tab, dia: U.dia, paso: U.paso, b: U.b, verSesion: U.verSesion, fin: U.fin, giros: U.giros, filtroR: U.filtroR, momR: U.momR, zonaE: U.zonaE }, s: S, y: scrollY }; });
hot?.ready ? hot.ready(parte) : parte(hot?.data);
}
