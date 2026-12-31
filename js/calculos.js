/* Cálculos puros: sin pantalla ni guardado, para poder probarlos con `node --test tests/`. */

const OBJETIVOS = {
  grasa:   { n: 'Perder grasa',   d: 'Bajar de a poco, cuidando el músculo', aj: -0.20, prot: 1.8 },
  musculo: { n: 'Ganar músculo',  d: 'Más fuerza y más volumen',             aj: 0.10,  prot: 1.8 },
  definir: { n: 'Definir',        d: 'Marcar músculo bajando algo de grasa', aj: -0.12, prot: 2.0 },
  mantener:{ n: 'Mantenerme sano',d: 'Energía, salud y constancia',          aj: 0,     prot: 1.4 },
};
const ACTIVIDADES = {
  baja:   { n: 'Casi siempre sentado', d: 'Oficina, estudio, manejar',                   f: 1.2 },
  ligera: { n: 'Algo activo',          d: 'Camino a diario o entreno 1 a 3 días',        f: 1.375 },
  media:  { n: 'Activo',               d: 'Entreno 3 a 5 días o paso el día de pie',     f: 1.55 },
  alta:   { n: 'Muy activo',           d: 'Trabajo físico o entreno 6 a 7 días',         f: 1.725 },
};
const NIVELES = { 1: 'Básico', 2: 'Intermedio', 3: 'Avanzado' };

const redondea = (x, a = 1) => Math.round(x / a) * a;
const limita = (x, a, b) => Math.min(b, Math.max(a, x));

/* Gasto en reposo. Adultos: Mifflin-St Jeor (1990). De 10 a 17 años: Henry (2005), la que usa EFSA. */
function metabolismoBasal({ sexo, edad, peso, estatura }) {
  const hombre = edad < 18 ? 18.4 * peso + 581 : 10 * peso + 6.25 * estatura - 5 * edad + 5;
  const mujer  = edad < 18 ? 11.1 * peso + 761 : 10 * peso + 6.25 * estatura - 5 * edad - 161;
  return sexo === 'h' ? hombre : sexo === 'm' ? mujer : (hombre + mujer) / 2;
}
const imc = p => p.peso / (p.estatura / 100) ** 2;

/* ---------- cuidados de salud ----------
   Reglas fijas por condición más los ajustes que propuso Claude (p.cuidado.aj). Se suman y siempre gana lo más prudente:
   ningún análisis puede quitar una regla fija. */
const FRENAN = ['corazon', 'embarazo', 'epoc', 'pulmon', 'ahogo', 'pecho', 'desmayo'];
function cuidados(p) {
  const s = p.salud || [], a = p.cuidado?.aj || {}, tiene = (...k) => k.some(x => s.includes(x)), frena = tiene(...FRENAN);
  return {
    nivel: Math.min(frena ? 1 : 3, a.nivel || 3),
    sinFuerte: frena || !!a.sinFuerte,
    evita: [...new Set([...(p.lesiones || []), ...(a.evita || [])])],
    quita: a.quita || [],
    calienta: Math.max(tiene('asma', 'epoc', 'pulmon', 'ahogo') ? 10 : 0, a.calienta || 0),
    descanso: Math.max(tiene('epoc', 'pulmon', 'ahogo') ? 30 : 0, a.descanso || 0),
    parejo: tiene('epoc') || !!a.parejo,
    sinRecorte: !!a.sinRecorte,
    respira: tiene('asma', 'epoc', 'pulmon', 'ahogo'),
    medico: tiene('corazon', 'epoc', 'pulmon', 'ahogo', 'pecho', 'desmayo') || !!a.medico,
  };
}
/* Lo que responde Claude pasa por aquí: solo valores conocidos, con tope, y solo hacia más cuidado. */
function ajustesSeguros(r, ejercicios) {
  const x = r || {}, n = (v, a, b) => limita(Math.round(Number(v) || 0), a, b), l = v => Array.isArray(v) ? v : [], ids = new Set(ejercicios.map(e => e.id)), a = {};
  const niv = Math.round(Number(x.nivel_max)); if (niv === 1 || niv === 2) a.nivel = niv;
  if (x.sin_impacto === true) a.sinFuerte = true;
  const ev = [...new Set(l(x.evitar_zonas))].filter(k => Object.hasOwn(EVITA, k)); if (ev.length) a.evita = ev;
  const q = [...new Set(l(x.quitar))].filter(k => ids.has(k)).slice(0, 25); if (q.length) a.quita = q;
  const c = n(x.calentamiento_min, 0, 15); if (c) a.calienta = Math.max(5, c);
  const d = n(x.descanso_extra_s, 0, 60); if (d) a.descanso = redondea(d, 15) || 15;
  if (x.comidas_parejas === true) a.parejo = true;
  if (x.sin_recorte === true) a.sinRecorte = true;
  if (x.medico_antes === true) a.medico = true;
  return a;
}
/* Cambia cuando cambian las respuestas de salud: sirve para saber si un análisis o un permiso médico quedó viejo. */
const firmaSalud = p => JSON.stringify([[...(p.salud || [])].sort(), [...(p.lesiones || [])].sort(), (p.saludOtra || '').trim()]);

/* Metas del día + avisos. Las condiciones de salud solo hacen el plan más prudente, nunca más agresivo. */
function metas(p) {
  const basal = metabolismoBasal(p), gasto = basal * ACTIVIDADES[p.actividad].f, masa = imc(p), avisos = [];
  const salud = p.salud || [];
  let aj = OBJETIVOS[p.objetivo].aj, frenado = false;
  const frena = t => { if (aj < 0) { aj = 0; frenado = true; avisos.push(t); } };
  if (p.edad < 18) { frena('Eres menor de 18: no aplicamos recorte de calorías porque sigues creciendo. Conversa cualquier dieta con un adulto y un profesional.'); }
  if (salud.includes('embarazo')) { frena('En embarazo o lactancia no aplicamos recorte de calorías. Tus necesidades pueden ser mayores: sigue la pauta de tu matrona o médico.'); if (aj === 0 && p.objetivo !== 'grasa' && p.objetivo !== 'definir') avisos.push('En embarazo o lactancia tus necesidades pueden ser mayores: sigue la pauta de tu matrona o médico.'); }
  if (salud.includes('alimentaria')) frena('Por tu historia con la alimentación no aplicamos recorte. Lo ideal es usar esta app junto a tu profesional tratante.');
  if ((salud.includes('epoc') || salud.includes('pulmon')) && masa < 25) frena('Con una enfermedad del pulmón, comer de menos puede debilitar los músculos con que respiras. No aplicamos recorte: revisa tu peso con tu médico.');
  if (p.cuidado?.aj?.sinRecorte) frena('Por los cuidados que revisaste con Claude, no aplicamos recorte de calorías.');
  if (masa < 18.5) frena('Tu peso ya es bajo para tu estatura, así que tu meta es mantener, no recortar.');
  const piso = p.sexo === 'h' ? 1500 : p.sexo === 'm' ? 1200 : 1350;
  let kcal = gasto * (1 + aj);
  if (aj < 0) kcal = Math.max(kcal, gasto - 600);
  if (kcal < piso) { kcal = piso; avisos.push(`No bajamos de ${piso} kcal al día: menos que eso solo con control profesional.`); }
  kcal = redondea(kcal, 10);

  // Con sobrepeso alto la proteína se calcula sobre un peso ajustado, no sobre el total.
  const pesoRef = masa > 30 ? 25 * (p.estatura / 100) ** 2 * 1.2 : p.peso;
  let gkg = OBJETIVOS[p.objetivo].prot;
  if (salud.includes('rinon')) { gkg = 0.8; avisos.push('Con problemas de riñón la proteína y el agua las debe fijar tu médico. Dejamos una proteína moderada como referencia.'); }
  const prot = Math.round(Math.min(gkg * pesoRef, kcal * 0.35 / 4));
  const grasa = Math.round(kcal * 0.28 / 9);
  const carbos = Math.round((kcal - prot * 4 - grasa * 9) / 4);

  let agua = limita(redondea(p.peso * 35, 250), 1500, 4000);
  if (salud.includes('pecho') || salud.includes('desmayo')) avisos.push('Dolor en el pecho, mareos o desmayos al moverte se revisan con un médico antes de entrenar. Si te pasa ahora, llama a emergencias.');
  if (salud.includes('ahogo')) avisos.push('Ahogarse con poco esfuerzo tiene muchas causas. Consúltalo con un médico antes de entrenar.');
  if (salud.includes('asma')) avisos.push('Con asma, calienta 10 minutos, ten tu inhalador de rescate a mano y evita entrenar afuera con aire muy frío. Si te ahogas seguido al hacer ejercicio, pide una revisión.');
  if (salud.includes('epoc')) avisos.push('Con EPOC, come porciones más chicas y seguidas: un estómago muy lleno deja menos espacio para respirar. Antes de bajar de peso, habla con tu médico, y pregúntale por la rehabilitación pulmonar.');
  if (salud.includes('pulmon')) avisos.push('Con una enfermedad del pulmón, pregunta a tu médico cuánto ejercicio puedes hacer y si te conviene bajar de peso. No entrenes con fiebre, infección o si estás respirando peor que lo habitual.');
  if (salud.includes('corazon')) avisos.push('Con un problema al corazón, pide el visto bueno de tu médico antes de entrenar y pregunta cuánta agua te conviene.');
  if (salud.includes('diabetes')) avisos.push('Con diabetes, reparte los carbohidratos en el día y revisa los cambios de dieta y ejercicio con tu médico, sobre todo si usas insulina.');
  if (salud.includes('presion')) avisos.push('Con presión alta, cocina con poca sal y evita aguantar la respiración al levantar peso.');
  if (salud.includes('colesterol')) avisos.push('Con colesterol alto, prefiere pescado, legumbres y aceite de oliva antes que frituras y embutidos.');
  return { basal: Math.round(basal), gasto: redondea(gasto, 10), kcal, prot, carbos, grasa, agua, imc: masa, avisos, frenado };
}

/* ---------- comida ---------- */
const PERMITE = { omnivoro: ['vg', 'v', 'p', 'm'], pescetariano: ['vg', 'v', 'p'], vegetariano: ['vg', 'v'], vegano: ['vg'] };
const sinTildes = s => String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
const noGusta = p => sinTildes(p.noGusta || '').split(/[,;.\n]| y /).map(x => x.trim().replace(/s$/, '')).filter(x => x.length > 2);

function sirveAlimento(a, p) {
  if (!PERMITE[p.dieta || 'omnivoro'].includes(a.dieta)) return false;
  if ((p.alergias || []).some(x => a.al.includes(x))) return false;
  const n = sinTildes(a.n);
  return !noGusta(p).some(x => n.includes(x));
}
const sirveReceta = (r, p) => r.ing.every(({ a }) => sirveAlimento(a, p)) && !noGusta(p).some(x => sinTildes(r.n).includes(x));

const REPARTO = { d: 0.25, a: 0.35, s: 0.12, c: 0.28 };
/* Con EPOC, o si el análisis lo pide, las comidas quedan más parejas para no llenarse de golpe. */
const repartoDe = p => cuidados(p).parejo ? { d: 0.25, a: 0.28, s: 0.22, c: 0.25 } : REPARTO;
const MOMENTOS = { d: 'Desayuno', a: 'Almuerzo', s: 'Snack', c: 'Cena' };

function puntaje(r, p) {
  const g = p.gustos || [];
  let s = r.gustos.filter(x => g.includes(x)).length * 2;
  if ((p.salud || []).includes('diabetes') && r.c > 70) s -= 2;
  if (p.objetivo !== 'mantener') s += r.p * 4 / r.kcal * 4;
  return s;
}
/* Porción entre media y doble, en cuartos, para acercarse a las kcal del momento. */
const porcion = (r, kcal) => limita(redondea(kcal / r.kcal, 0.25), 0.5, 2);

/* Menú del día: estable para la misma fecha; `giros` = cuántas veces pidió "otra idea" en cada momento. */
function menuDelDia(recetas, p, meta, dia, giros = {}) {
  const semilla = Math.floor(new Date(dia + 'T12:00').getTime() / 864e5), usadas = new Set(), out = [];
  for (const m of ['d', 'a', 's', 'c']) {
    const obj = meta.kcal * repartoDe(p)[m];
    const c = recetas.filter(r => r.m.includes(m) && sirveReceta(r, p))
      .map(r => ({ r, s: puntaje(r, p) - Math.abs(r.kcal * porcion(r, obj) - obj) / obj * 4 }))
      .sort((x, y) => y.s - x.s);
    if (!c.length) { out.push({ m, r: null, obj }); continue; }
    const mejores = Math.min(c.length, 5);
    const libres = [...c.slice(0, mejores).map((_, i) => c[(semilla + i) % mejores]), ...c.slice(mejores)].filter(x => !usadas.has(x.r.id));
    const lista = libres.length ? libres : c, e = lista[(giros[m] || 0) % lista.length];
    usadas.add(e.r.id);
    out.push({ m, r: e.r, f: porcion(e.r, obj), obj });
  }
  return out;
}

/* ---------- gimnasio ---------- */
const EVITA = { rodilla: 'rodilla', espalda: 'espalda', hombro: 'hombro', muneca: 'muneca' };
const PLANTILLAS = {
  A:  ['Cuerpo completo A', ['cuad', 'pecho', 'espalda', 'femoral', 'hombro', 'core']],
  B:  ['Cuerpo completo B', ['femoral', 'espalda', 'pecho', 'cuad', 'biceps', 'core']],
  C:  ['Cuerpo completo C', ['cuad', 'espalda', 'hombro', 'femoral', 'triceps', 'core']],
  S:  ['Tren superior',     ['pecho', 'espalda', 'hombro', 'espalda', 'biceps', 'triceps']],
  I:  ['Piernas y abdomen', ['cuad', 'femoral', 'cuad', 'femoral', 'gemelo', 'core']],
  E:  ['Empuje: pecho, hombro y tríceps', ['pecho', 'hombro', 'pecho', 'hombro', 'triceps', 'core']],
  T:  ['Tirón: espalda y bíceps',         ['espalda', 'espalda', 'espalda', 'biceps', 'biceps', 'core']],
};
const SEMANAS = {
  2: ['A', 'B'], 3: ['A', 'B', 'C'], 4: ['S', 'I', 'S', 'I'], 5: ['E', 'T', 'I', 'S', 'I'], 6: ['E', 'T', 'I', 'E', 'T', 'I'],
};
const semana = (nivel, dias) => (nivel === 3 && dias === 3) ? ['E', 'T', 'I'] : SEMANAS[limita(dias, 2, 6)];

function dosis(objetivo, nivel) {
  const base = {
    grasa:    { series: [2, 3, 4], reps: [12, 15, 15], desc: [60, 45, 30], cardio: [10, 15, 20] },
    musculo:  { series: [3, 3, 4], reps: [10, 10, 8],  desc: [90, 90, 120], cardio: [5, 5, 5] },
    definir:  { series: [2, 3, 4], reps: [12, 12, 12], desc: [60, 60, 45], cardio: [10, 12, 15] },
    mantener: { series: [2, 3, 3], reps: [12, 12, 10], desc: [60, 60, 60], cardio: [8, 10, 12] },
  }[objetivo], i = nivel - 1;
  return { series: base.series[i], reps: base.reps[i], desc: base.desc[i], cardio: base.cardio[i] };
}

function apto(e, p) { const c = cuidados(p); return !c.evita.some(l => e.evita.includes(EVITA[l])) && !(c.sinFuerte && e.fuerte) && !c.quita.includes(e.id); }
/* Nivel efectivo: el elegido, o menos si la salud lo pide. */
const nivelSeguro = p => Math.min(p.nivel, cuidados(p).nivel);
const dosisDe = p => { const d = dosis(p.objetivo, nivelSeguro(p)); const extra = cuidados(p).descanso; return { ...d, desc: d.desc + extra, extra }; };
/* Para calentar: el cardio más suave que la persona pueda hacer, ojalá en el lugar donde entrena. */
const cardioSuave = (ejercicios, p) => ejercicios.filter(e => e.zona === 'cardio' && !e.fuerte && apto(e, p) && (e.lugar === p.lugar || !e.maquina)).sort((a, b) => (b.lugar === p.lugar) - (a.lugar === p.lugar) || a.met - b.met)[0];

function candidatos(ejercicios, p, zona, lugar) {
  const n = nivelSeguro(p);
  const de = l => ejercicios.filter(e => e.zona === zona && e.lugar === l && apto(e, p));
  const orden = l => l.filter(e => e.niv[0] <= n && e.niv[1] >= n);
  let c = orden(de(lugar));
  if (!c.length) c = orden(de(lugar === 'gym' ? 'casa' : 'gym').filter(e => lugar === 'gym' || !e.maquina));
  if (!c.length) c = de(lugar).filter(e => e.niv[0] <= n);
  return c;
}

function rutina(ejercicios, p) {
  const n = nivelSeguro(p), d = dosisDe(p), cuenta = {}, cal = cuidados(p).calienta, suave = cal ? cardioSuave(ejercicios, p) : null;
  return semana(n, p.dias).map((k, i) => {
    const [nombre, zonas] = PLANTILLAS[k], usados = new Set(), items = suave ? [{ id: suave.id, series: 1, min: cal, desc: 0, cal: 1 }] : [];
    for (const z of zonas) {
      const c = candidatos(ejercicios, p, z, p.lugar).filter(e => !usados.has(e.id));
      if (!c.length) continue;
      const e = c[(cuenta[z] = (cuenta[z] ?? -1) + 1) % c.length];
      usados.add(e.id);
      items.push(prescribe(e, d));
    }
    const car = candidatos(ejercicios, p, 'cardio', p.lugar);
    if (car.length) items.push({ id: car[i % car.length].id, series: 1, min: d.cardio, desc: 0 });
    return { i, clave: k, nombre, items, min: Math.round(items.reduce((s, x) => s + minutosDe(x), 0)) };
  });
}
function prescribe(e, d) {
  if (e.tipo === 'min') return { id: e.id, series: 1, min: d.cardio, desc: 0 };
  if (e.tipo === 'seg') return { id: e.id, series: Math.min(d.series, 3), seg: d.series <= 2 ? 25 : d.series === 3 ? 35 : 45, desc: Math.min(d.desc, 60 + (d.extra || 0)) };
  return { id: e.id, series: d.series, reps: d.reps, desc: d.desc };
}
const minutosDe = x => x.min ? x.min + 1 : x.series * ((x.seg || x.reps * 4) + x.desc) / 60 + 0.75;

function alternativas(ejercicios, p, id) {
  const e = ejercicios.find(x => x.id === id), n = nivelSeguro(p);
  return ejercicios.filter(x => x.id !== id && x.zona === e.zona && apto(x, p) && x.niv[0] <= n)
    .sort((a, b) => (a.equipo === e.equipo) - (b.equipo === e.equipo) || (b.lugar === e.lugar) - (a.lugar === e.lugar));
}

/* Calorías quemadas = MET x kg x horas. METs del Compendio de Actividad Física 2024.
   Fuerza: 3,5 suave · 5,0 media · 6,0 vigorosa. En casa: 3,0 · 3,8 · 6,5. */
const MET = { gym: { 1: 3.5, 2: 5, 3: 6 }, casa: { 1: 3, 2: 3.8, 3: 6.5 } };
function caloriasEntreno({ peso, lugar, esfuerzo, minFuerza, cardio = [] }) {
  let k = MET[lugar][esfuerzo] * peso * minFuerza / 60;
  const f = { 1: 0.85, 2: 1, 3: 1.12 }[esfuerzo];
  for (const c of cardio) k += c.met * f * peso * c.min / 60;
  return { kcal: Math.round(k), min: Math.round(k * 0.85), max: Math.round(k * 1.15) };
}

/* Récords: mejor marca por ejercicio a partir del historial. */
function marcas(entrenos) {
  const m = {};
  for (const w of entrenos) for (const x of w.ej || []) for (const s of x.sets || []) {
    if (s.cal) continue;
    const v = s.kg > 0 ? { t: 'kg', kg: s.kg, reps: s.reps } : s.seg ? { t: 'seg', seg: s.seg } : { t: 'reps', reps: s.reps };
    if (supera(v, m[x.id])) m[x.id] = { ...v, fecha: w.fecha };
  }
  return m;
}
function supera(a, b) {
  if (!b) return true;
  if (a.t !== b.t) return a.t === 'kg';
  return a.t === 'kg' ? a.kg > b.kg || (a.kg === b.kg && a.reps > b.reps) : a.t === 'seg' ? a.seg > b.seg : a.reps > b.reps;
}

/* ---------- fuerza: marcas, progresión y discos ---------- */
/* Repetición máxima estimada (Epley). Sobre 12 repeticiones deja de ser fiable, así que no se calcula. */
const unRM = (kg, reps) => kg > 0 && reps >= 1 && reps <= 12 ? (reps === 1 ? kg : kg * (1 + reps / 30)) : null;

/* Doble progresión: si la última vez salieron todas las series completas con el mismo peso, toca subir un poco. */
function progresion(sets, series, reps, zona) {
  const c = (sets || []).filter(s => s.kg > 0 && !s.cal), kg = c[0]?.kg;
  if (!c.length || c.length < series || !c.every(s => s.kg === kg && s.reps >= reps)) return null;
  return kg + (kg < 10 ? 1 : ['cuad', 'femoral'].includes(zona) && kg >= 40 ? 5 : 2.5);
}
function discos(total, barra = 20, juego = [20, 15, 10, 5, 2.5, 1.25]) {
  let r = (total - barra) / 2; if (!(r >= 0)) return null;
  const lado = []; for (const d of juego) while (r >= d - 1e-6) { lado.push(d); r -= d; }
  return { lado, falta: Math.round(r * 200) / 100 };
}
/* Dos series suaves antes de las de trabajo. */
const calentamiento = kg => [[0.5, 10], [0.7, 5]].map(([f, reps]) => ({ kg: Math.max(1, redondea(kg * f, kg < 20 ? 1 : 2.5)), reps }));

/* Músculos de cada ejercicio: el principal vale una serie; los que ayudan, media. */
const PALABRAS = { cuad: /cuadriceps/, femoral: /gluteo|isquio/, pecho: /pecho/, espalda: /dorsal|espalda/, hombro: /hombro/, biceps: /biceps/, triceps: /triceps/, core: /abdomen/, gemelo: /pantorrilla/ };
function musculos(e) {
  const m = {}, t = sinTildes(e.musc); if (e.zona === 'cardio') return m;
  for (const k in PALABRAS) if (PALABRAS[k].test(t)) m[k] = 0.5;
  m[e.zona] = 1; return m;
}
function seriesPorZona(entrenos, EJ) {
  const z = {};
  for (const w of entrenos) for (const x of w.ej || []) { const e = EJ[x.id]; if (!e) continue; const n = x.sets.filter(s => !s.cal).length, m = musculos(e); for (const k in m) z[k] = (z[k] || 0) + m[k] * n; }
  return z;
}
/* Mejor resultado del ejercicio en cada entreno, del más antiguo al más nuevo. */
function historial(entrenos, id) {
  return entrenos.filter(w => (w.ej || []).some(x => x.id === id)).sort((a, b) => a.ts - b.ts).map(w => {
    const sets = w.ej.find(x => x.id === id).sets.filter(s => !s.cal), v = k => Math.max(0, ...sets.map(s => s[k] || 0));
    return { fecha: w.fecha, sets, kg: v('kg'), reps: v('reps'), seg: v('seg'), min: v('min'), rm: Math.max(0, ...sets.map(s => unRM(s.kg, s.reps) || 0)) };
  });
}

/* ---------- otras actividades: MET del Compendio 2024 ---------- */
const DEPORTES = {
  caminar: ['Caminar', 3.8, 'Paso normal'], caminar_r: ['Caminar rápido', 4.8, 'Para hacer ejercicio'], trotar: ['Trotar', 7.5, 'Ritmo cómodo'], correr: ['Correr', 8.5, 'Unos 8 km/h'], correr_r: ['Correr rápido', 9.3, 'Unos 10 km/h'],
  bici: ['Bicicleta suave', 4, 'Paseo o ir al trabajo'], bici_r: ['Bicicleta rápida', 8, 'Unos 20 km/h'], futbol: ['Fútbol', 7, 'Partido entre amigos'], basquet: ['Básquetbol', 7.5, 'Juego general'], tenis: ['Tenis', 6.8, 'Esfuerzo moderado'], voley: ['Vóleibol', 4, 'Juego general'],
  nadar: ['Nadar suave', 5.8, 'Crol lento'], nadar_r: ['Nadar fuerte', 8, 'Crol a ritmo medio'], salsa: ['Bailar en pareja', 4.8, 'Salsa'], baile: ['Clase de baile', 6.3, 'Siguiendo un video o profesor'], aerobica: ['Aeróbica intensa', 8, 'Con saltos'], saco: ['Saco de boxeo', 5.8, 'Golpes al saco'], cerro: ['Subir cerros', 6, 'Caminata de senderismo'], yoga: ['Yoga', 2.7, 'Vinyasa'],
};
const kcalDeporte = (tipo, min, peso) => Math.round((DEPORTES[tipo]?.[1] || 0) * peso * min / 60);

/* ---------- peso meta ---------- */
const pesoSano = p => { const h = (p.estatura / 100) ** 2; return [Math.ceil(18.5 * h), Math.floor(25 * h)]; };
/* Menores, embarazo e historia de trastorno alimentario: la app no propone un peso meta. */
const sinPesoMeta = p => p.edad < 18 || (p.salud || []).some(s => s === 'embarazo' || s === 'alimentaria');
/* Avanza semana a semana con las metas de cada peso (7.700 kcal por kilo, aproximado). null = con este objetivo no se llega. */
function camino(p, meta, hoy) {
  if (!meta || sinPesoMeta(p) || meta < pesoSano(p)[0]) return null;
  const baja = meta < p.peso; let kg = p.peso, sem = 0;
  while (baja ? kg > meta + 0.05 : kg < meta - 0.05) {
    const m = metas({ ...p, peso: kg }), d = (m.kcal - m.gasto) * 7 / 7700;
    if ((baja ? d > -0.04 : d < 0.04) || sem >= 156) return null;
    kg += d; sem++;
  }
  return { sem, fecha: sumaDias(hoy, sem * 7), ritmo: sem ? Math.abs(meta - p.peso) / sem : 0 };
}
/* Tendencia real en kg por semana con los pesos de los últimos 60 días. */
function ritmoReal(pesos, hoy) {
  const d = pesos.filter(x => x.fecha >= sumaDias(hoy, -60)).map(x => [new Date(x.fecha + 'T12:00') / 6048e5, x.kg]);
  if (d.length < 2) return null; const xs = d.map(v => v[0]); if (Math.max(...xs) - Math.min(...xs) < 1.9) return null;
  const mx = xs.reduce((a, b) => a + b) / d.length, my = d.reduce((a, b) => a + b[1], 0) / d.length;
  return d.reduce((a, [x, y]) => a + (x - mx) * (y - my), 0) / d.reduce((a, [x]) => a + (x - mx) ** 2, 0);
}

const fechaISO = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const sumaDias = (iso, n) => { const d = new Date(iso + 'T12:00'); d.setDate(d.getDate() + n); return fechaISO(d); };

if (typeof module !== 'undefined') module.exports = { OBJETIVOS, ACTIVIDADES, metabolismoBasal, metas, imc, sirveReceta, sirveAlimento, menuDelDia, rutina, alternativas, candidatos, caloriasEntreno, marcas, supera, fechaISO, sumaDias, dosis, sinTildes, apto, unRM, progresion, discos, calentamiento, musculos, seriesPorZona, historial, DEPORTES, kcalDeporte, pesoSano, sinPesoMeta, camino, ritmoReal, cuidados, ajustesSeguros, firmaSalud, repartoDe, dosisDe, nivelSeguro, REPARTO };
