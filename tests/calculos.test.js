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
