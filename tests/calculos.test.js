const test = require('node:test'), assert = require('node:assert/strict');
const C = require('../js/calculos.js'), { ALIMENTOS, RECETAS } = require('../js/datos-alimentos.js'), { EJERCICIOS, EJ } = require('../js/datos-ejercicios.js');
const base = { sexo: 'm', edad: 30, estatura: 165, peso: 70, objetivo: 'mantener', actividad: 'ligera', dieta: 'omnivoro', lugar: 'gym', nivel: 1, dias: 3 };

test('Mifflin-St Jeor en adultos', () => {
  assert.equal(C.metabolismoBasal(base), 10 * 70 + 6.25 * 165 - 5 * 30 - 161);
  assert.equal(C.metabolismoBasal({ ...base, sexo: 'h' }), 10 * 70 + 6.25 * 165 - 5 * 30 + 5);
});
test('perder grasa recorta y ganar músculo suma', () => {
  const m = C.metas(base).kcal;
  assert.ok(C.metas({ ...base, objetivo: 'grasa' }).kcal < m);
  assert.ok(C.metas({ ...base, objetivo: 'musculo' }).kcal > m);
});
test('nunca recorta en menores, embarazo, bajo peso o trastorno alimentario', () => {
  for (const x of [{ edad: 15 }, { salud: ['embarazo'] }, { peso: 46 }, { salud: ['alimentaria'] }]) for (const objetivo of ['grasa', 'definir']) {
    const m = C.metas({ ...base, ...x, objetivo });
    assert.ok(m.kcal >= m.gasto - 10, JSON.stringify(x)); assert.ok(m.avisos.length > 0);
  }
});
test('respeta el piso de calorías', () => {
  assert.ok(C.metas({ ...base, edad: 80, estatura: 145, peso: 45, actividad: 'baja', objetivo: 'grasa' }).kcal >= 1200);
  assert.ok(C.metas({ ...base, sexo: 'h', edad: 85, estatura: 155, peso: 55, actividad: 'baja', objetivo: 'grasa' }).kcal >= 1500);
});
test('los macros suman las calorías', () => {
  for (const objetivo in C.OBJETIVOS) { const m = C.metas({ ...base, objetivo }); assert.ok(Math.abs(m.prot * 4 + m.carbos * 4 + m.grasa * 9 - m.kcal) < 12); assert.ok(m.carbos > 0); }
});
test('el menú respeta dieta, alergias y gustos negados', () => {
  for (const dieta of ['omnivoro', 'pescetariano', 'vegetariano', 'vegano']) for (const alergias of [[], ['gluten'], ['lacteos', 'huevo'], ['mani', 'frutossecos', 'soya']]) {
    const p = { ...base, dieta, alergias, noGusta: 'cebolla, champiñones' }, men = C.menuDelDia(RECETAS, p, C.metas(p), '2026-12-30');
    for (const { r } of men) if (r) for (const { a } of r.ing) {
      assert.ok(!a.al.some(x => alergias.includes(x)), r.n); assert.ok(!/cebolla|champi/i.test(a.n), r.n);
      if (dieta === 'vegano') assert.equal(a.dieta, 'vg'); if (dieta === 'vegetariano') assert.ok(['vg', 'v'].includes(a.dieta));
    }
    assert.ok(men.filter(x => x.r).length >= 3, `${dieta} ${alergias}: ${men.map(x => x.r?.id)}`);
  }
});
test('hay rutina para toda combinación y evita la zona lesionada', () => {
  for (const objetivo in C.OBJETIVOS) for (const lugar of ['gym', 'casa']) for (const nivel of [1, 2, 3]) for (const dias of [2, 3, 4, 5, 6]) for (const lesiones of [[], ['rodilla'], ['espalda', 'hombro'], ['rodilla', 'espalda', 'hombro', 'muneca']]) {
    const plan = C.rutina(EJERCICIOS, { ...base, objetivo, lugar, nivel, dias, lesiones });
    assert.equal(plan.length, dias);
    for (const d of plan) { assert.ok(d.items.length >= 3, `${lugar} ${nivel} ${dias} ${lesiones} ${d.nombre}: ${d.items.length}`); for (const x of d.items) { assert.ok(!EJ[x.id].evita.some(z => lesiones.includes(z))); assert.ok(x.reps || x.seg || x.min); if (lugar === 'casa') assert.ok(!EJ[x.id].maquina); } assert.equal(new Set(d.items.map(x => x.id)).size, d.items.length); }
  }
});
test('cada máquina tiene reemplazo', () => { for (const e of EJERCICIOS.filter(x => x.maquina)) assert.ok(C.alternativas(EJERCICIOS, { ...base, nivel: 1 }, e.id).length >= 1, e.id); });
test('mejor técnica gasta más', () => {
  const k = e => C.caloriasEntreno({ peso: 70, lugar: 'gym', esfuerzo: e, minFuerza: 45, cardio: [{ met: 5, min: 10 }] }).kcal;
  assert.ok(k(1) < k(2) && k(2) < k(3)); assert.ok(k(2) > 200 && k(2) < 450);
});
test('récords', () => {
  const w = (id, kg, reps) => ({ id, fecha: '2026-01-01', ej: [{ id: 'prensa', sets: [{ kg, reps }] }] });
  assert.equal(C.marcas([w('a', 50, 10), w('b', 60, 8)]).prensa.kg, 60);
  assert.equal(C.marcas([{ ...w('a', 50, 10), id: undefined }]).prensa.kg, 50);
  assert.ok(C.supera({ t: 'kg', kg: 60, reps: 9 }, { t: 'kg', kg: 60, reps: 8 }));
});
test('fechas', () => { assert.equal(C.sumaDias('2026-12-31', 1), '2027-01-01'); assert.equal(C.sumaDias('2026-03-01', -1), '2026-02-28'); });

test('1RM, progresión, discos y calentamiento', () => {
  assert.equal(C.unRM(100, 1), 100); assert.equal(Math.round(C.unRM(60, 10)), 80); assert.equal(C.unRM(40, 20), null); assert.equal(C.unRM(0, 5), null);
  const s = (kg, ...r) => r.map(reps => ({ kg, reps }));
  assert.equal(C.progresion(s(40, 12, 12, 12), 3, 12, 'pecho'), 42.5); assert.equal(C.progresion(s(80, 12, 12, 13), 3, 12, 'cuad'), 85); assert.equal(C.progresion(s(7, 12, 12, 12), 3, 12, 'biceps'), 8);
  assert.equal(C.progresion(s(40, 12, 12, 10), 3, 12, 'pecho'), null); assert.equal(C.progresion(s(40, 12, 12), 3, 12, 'pecho'), null); assert.equal(C.progresion([], 3, 12, 'pecho'), null);
  for (const kg of [20, 42.5, 67.5, 100, 142.5]) assert.equal(C.discos(kg).lado.reduce((a, b) => a + b, 0) * 2 + 20, kg);
  assert.equal(C.discos(15), null); assert.equal(C.discos(61).falta, 1); assert.ok(C.calentamiento(60).every(x => x.kg < 60));
});
test('el calentamiento no cuenta como récord ni como serie', () => {
  const w = { fecha: '2026-01-01', ts: 1, ej: [{ id: 'press_banca', sets: [{ kg: 90, reps: 5, cal: 1 }, { kg: 50, reps: 10 }] }] };
  assert.equal(C.marcas([w]).press_banca.kg, 50); assert.deepEqual(C.seriesPorZona([w], EJ), { pecho: 1, hombro: .5, triceps: .5 }); assert.equal(C.historial([w], 'press_banca')[0].kg, 50);
});
test('todo ejercicio de fuerza tiene su músculo principal', () => { for (const e of EJERCICIOS) { const m = C.musculos(e); if (e.zona === 'cardio') assert.deepEqual(m, {}); else assert.equal(m[e.zona], 1, e.id); } });
test('peso meta: fecha posible y límites de cuidado', () => {
  const p = { ...base, objetivo: 'grasa' }, c = C.camino(p, 63, '2026-01-01');
  assert.ok(c.sem > 10 && c.sem < 60 && c.fecha > '2026-03-01'); assert.ok(c.ritmo < p.peso * .01);
  assert.equal(C.camino(p, 45, '2026-01-01'), null); assert.equal(C.camino({ ...p, edad: 16 }, 63, '2026-01-01'), null); assert.equal(C.camino({ ...p, salud: ['alimentaria'] }, 63, '2026-01-01'), null); assert.equal(C.camino({ ...p, objetivo: 'musculo' }, 63, '2026-01-01'), null);
  assert.ok(C.camino({ ...p, objetivo: 'musculo' }, 73, '2026-01-01').sem > 5);
});
test('ritmo real de peso', () => {
  const l = [0, 7, 14, 21].map(d => ({ fecha: C.sumaDias('2026-01-01', d), kg: 70 - d / 7 * .5 }));
  assert.ok(Math.abs(C.ritmoReal(l, '2026-01-25') + .5) < .01); assert.equal(C.ritmoReal(l.slice(0, 2), '2026-01-25'), null);
});
test('alimentos con valores coherentes', () => {
  for (const a of Object.values(ALIMENTOS)) { assert.ok(a.kcal >= 0 && a.gr > 0 && a.p + a.c + a.g <= 101, a.n); if (!/cerveza|vino|pisco/i.test(a.n)) assert.ok(Math.abs(4 * a.p + 4 * a.c + 9 * a.g - a.kcal) <= Math.max(16, a.kcal * .16), a.n); }
  assert.equal(new Set(Object.values(ALIMENTOS).map(a => a.n)).size, Object.keys(ALIMENTOS).length);
});

const SIN = { salud: [], lesiones: [] };
test('pulmones: calentamiento, descanso, nivel y permiso médico', () => {
  const asma = { ...base, nivel: 3, salud: ['asma'] }, epoc = { ...base, nivel: 3, salud: ['epoc'] };
  assert.equal(C.nivelSeguro(asma), 3); assert.equal(C.nivelSeguro(epoc), 1); assert.equal(C.cuidados(asma).medico, false); assert.equal(C.cuidados(epoc).medico, true);
  for (const lugar of ['gym', 'casa']) for (const p of [asma, epoc]) for (const d of C.rutina(EJERCICIOS, { ...p, lugar })) {
    const x = d.items[0]; assert.equal(x.min, 10); assert.ok(x.cal && EJ[x.id].zona === 'cardio' && !EJ[x.id].fuerte, x.id);
  }
  for (const s of ['epoc', 'pulmon', 'ahogo', 'pecho', 'desmayo']) for (const d of C.rutina(EJERCICIOS, { ...base, nivel: 3, lugar: 'casa', salud: [s] })) assert.ok(d.items.every(x => !EJ[x.id].fuerte), s);
  assert.equal(C.dosisDe(epoc).desc, C.dosis(base.objetivo, 1).desc + 30);
  for (const s of ['asma', 'epoc', 'pulmon', 'ahogo', 'pecho', 'desmayo']) assert.ok(C.metas({ ...base, salud: [s] }).avisos.length, s);
});
test('con EPOC no hay recorte en peso normal y las comidas van más parejas', () => {
  const p = { ...base, peso: 62, objetivo: 'grasa', salud: ['epoc'] }, m = C.metas(p); assert.ok(m.frenado && m.kcal >= m.gasto - 10);
  const r = C.repartoDe(p); assert.ok(r.a < C.REPARTO.a && r.s > C.REPARTO.s); assert.ok(Math.abs(Object.values(r).reduce((a, b) => a + b) - 1) < 1e-9); assert.equal(C.repartoDe(base), C.REPARTO);
});
test('sin condiciones, la rutina y las metas no cambian', () => {
  const p = { ...base, ...SIN, nivel: 3, objetivo: 'musculo' }; assert.deepEqual(C.dosisDe(p), { ...C.dosis('musculo', 3), extra: 0 });
  assert.ok(C.rutina(EJERCICIOS, p).every(d => d.items.every(x => !x.cal && (!x.seg || x.desc <= 60))));
});
test('el análisis de Claude solo puede hacer el plan más prudente', () => {
  const loco = { nivel_max: 3, sin_impacto: false, evitar_zonas: ['rodilla', 'cabeza', 'constructor', '<b>'], quitar: ['prensa', 'noexiste', 5, 'prensa'], calentamiento_min: 900, descanso_extra_s: -40, comidas_parejas: 'si', sin_recorte: 1, medico_antes: false };
  const aj = C.ajustesSeguros(loco, EJERCICIOS); assert.deepEqual(aj, { evita: ['rodilla'], quita: ['prensa'], calienta: 15 });
  for (const r of [null, {}, { nivel_max: 'x', quitar: 'prensa', evitar_zonas: null }, { nivel_max: 0 }]) assert.deepEqual(C.ajustesSeguros(r, EJERCICIOS), {});
  for (const s of ['corazon', 'epoc', 'embarazo', 'pecho']) { const a = C.cuidados({ ...base, salud: [s] }), b = C.cuidados({ ...base, salud: [s], cuidado: { aj: C.ajustesSeguros({ nivel_max: 3, medico_antes: false }, EJERCICIOS) } }); assert.deepEqual(a, b); }
  const p = { ...base, nivel: 3, objetivo: 'grasa', cuidado: { aj: { nivel: 2, quita: ['prensa'], sinRecorte: true } } }; assert.equal(C.nivelSeguro(p), 2); assert.ok(C.metas(p).frenado); assert.ok(C.rutina(EJERCICIOS, p).every(d => d.items.every(x => x.id !== 'prensa')));
  assert.equal(C.nivelSeguro({ ...p, nivel: 1 }), 1);
});
test('la rutina no falla aunque se quite casi todo', () => {
  for (const lugar of ['gym', 'casa']) for (const quita of [[], EJERCICIOS.filter(e => e.lugar === lugar).map(e => e.id).slice(0, 25), EJERCICIOS.map(e => e.id)]) for (const dias of [2, 4, 6]) {
    const p = { ...base, lugar, dias, nivel: 3, salud: ['epoc'], lesiones: ['rodilla', 'espalda', 'hombro', 'muneca'], cuidado: { aj: { quita } } };
    for (const d of C.rutina(EJERCICIOS, p)) for (const x of d.items) assert.ok(!quita.includes(x.id));
  }
});
test('la firma de salud cambia solo con las respuestas de salud', () => {
  const p = { ...base, salud: ['asma', 'presion'], saludOtra: 'apnea ' }; assert.equal(C.firmaSalud(p), C.firmaSalud({ ...p, peso: 90, salud: ['presion', 'asma'], saludOtra: 'apnea' })); assert.notEqual(C.firmaSalud(p), C.firmaSalud({ ...p, salud: ['asma'] }));
});
