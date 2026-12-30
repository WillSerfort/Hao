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

/* Metas del día + avisos. Las condiciones de salud solo hacen el plan más prudente, nunca más agresivo. */
function metas(p) {
  const basal = metabolismoBasal(p), gasto = basal * ACTIVIDADES[p.actividad].f, masa = imc(p), avisos = [];
  const salud = p.salud || [];
  let aj = OBJETIVOS[p.objetivo].aj;
  const frena = t => { if (aj < 0) { aj = 0; avisos.push(t); } };
  if (p.edad < 18) { frena('Eres menor de 18: no aplicamos recorte de calorías porque sigues creciendo. Conversa cualquier dieta con un adulto y un profesional.'); }
  if (salud.includes('embarazo')) { frena('En embarazo o lactancia no aplicamos recorte de calorías. Tus necesidades pueden ser mayores: sigue la pauta de tu matrona o médico.'); if (aj === 0 && p.objetivo !== 'grasa' && p.objetivo !== 'definir') avisos.push('En embarazo o lactancia tus necesidades pueden ser mayores: sigue la pauta de tu matrona o médico.'); }
  if (salud.includes('alimentaria')) frena('Por tu historia con la alimentación no aplicamos recorte. Lo ideal es usar esta app junto a tu profesional tratante.');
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
  if (salud.includes('corazon')) avisos.push('Con un problema al corazón, pide el visto bueno de tu médico antes de entrenar y pregunta cuánta agua te conviene.');
  if (salud.includes('diabetes')) avisos.push('Con diabetes, reparte los carbohidratos en el día y revisa los cambios de dieta y ejercicio con tu médico, sobre todo si usas insulina.');
  if (salud.includes('presion')) avisos.push('Con presión alta, cocina con poca sal y evita aguantar la respiración al levantar peso.');
  if (salud.includes('colesterol')) avisos.push('Con colesterol alto, prefiere pescado, legumbres y aceite de oliva antes que frituras y embutidos.');
  return { basal: Math.round(basal), gasto: redondea(gasto, 10), kcal, prot, carbos, grasa, agua, imc: masa, avisos };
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
    const obj = meta.kcal * REPARTO[m];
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

const apto = (e, p) => !(p.lesiones || []).some(l => e.evita.includes(EVITA[l])) && !((p.salud || []).some(s => ['embarazo', 'corazon'].includes(s)) && e.fuerte);
/* Nivel efectivo: con embarazo o corazón nunca sube de básico. */
const nivelSeguro = p => (p.salud || []).some(s => s === 'corazon' || s === 'embarazo') ? 1 : p.nivel;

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
  const n = nivelSeguro(p), d = dosis(p.objetivo, n), cuenta = {};
  return semana(n, p.dias).map((k, i) => {
    const [nombre, zonas] = PLANTILLAS[k], usados = new Set(), items = [];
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
  if (e.tipo === 'seg') return { id: e.id, series: Math.min(d.series, 3), seg: d.series <= 2 ? 25 : d.series === 3 ? 35 : 45, desc: Math.min(d.desc, 60) };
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

const fechaISO = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const sumaDias = (iso, n) => { const d = new Date(iso + 'T12:00'); d.setDate(d.getDate() + n); return fechaISO(d); };

if (typeof module !== 'undefined') module.exports = { OBJETIVOS, ACTIVIDADES, metabolismoBasal, metas, imc, sirveReceta, sirveAlimento, menuDelDia, rutina, alternativas, candidatos, caloriasEntreno, marcas, supera, fechaISO, sumaDias, dosis, sinTildes, apto };
