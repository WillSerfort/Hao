/* Guardado. Todo se escribe primero en este navegador y, si la página corre dentro de Claude,
   se sincroniza con el espacio privado de cada persona (data/users/<id>/…), que nadie más puede leer. */
const ALMACEN = (() => {
  const CL = 'platoypesa.v1', COLS = ['perfil', 'comidas', 'agua', 'entrenos', 'pesos', 'recetas', 'favoritas', 'alimentos', 'rutinas', 'actividad'];
  const lee = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } };
  const guarda = (k, v) => { try { v === undefined ? localStorage.removeItem(k) : localStorage.setItem(k, JSON.stringify(v)); return true; } catch { return false; } };
  let D = lee(CL, null) || { uid: null, docs: {}, cola: {} }, oyentes = [], db = null, uid = null, ocupado = false, estado = 'local', reloj = 0;
  const avisa = (origen = 'propio') => oyentes.forEach(f => f(origen));
  const persiste = () => guarda(CL, D);

  const lista = col => Object.entries(D.docs).filter(([k]) => k.startsWith(col + '/')).map(([k, v]) => ({ id: k.slice(col.length + 1), ...v }));
  const uno = (col, id) => D.docs[col + '/' + id];
  function pon(col, id, data) { const k = col + '/' + id, v = JSON.parse(JSON.stringify(data)); delete v.id; D.docs[k] = v; D.cola[k] = v; persiste(); avisa(); vacia(); }
  function quita(col, id) { const k = col + '/' + id; delete D.docs[k]; D.cola[k] = null; persiste(); avisa(); vacia(); }

  const ruta = k => { const i = k.indexOf('/'); return `data/users/${uid}/listas/${k.slice(0, i)}/${k.slice(i + 1)}`; };
  async function vacia() {
    if (!db || ocupado || estado === 'sololocal') return;
    ocupado = true;
    try {
      for (let k; (k = Object.keys(D.cola)[0]);) {
        const v = D.cola[k];
        try { v === null ? await db.doc(ruta(k)).delete() : await db.doc(ruta(k)).set(v); }
        catch (e) {
          if (e && e.code === 'unavailable') { clearTimeout(reloj); reloj = setTimeout(vacia, 20000 + Math.random() * 5000); }
          else estado = 'sololocal';       // sin permiso para guardar en línea: queda en este dispositivo
          break;
        }
        if (D.cola[k] === v) delete D.cola[k];
        persiste();
      }
    } finally { ocupado = false; }
    avisa('estado');
  }

  async function conecta() {
    if (!window.claude?.use) return;
    try {
      const [d, u] = await Promise.all([claude.use('db'), claude.use('user')]);
      const id = u && await u.id();
      if (!d || !id) return;
      if (D.uid && D.uid !== id) { D = { uid: id, docs: {}, cola: {} }; guarda(CL + '.sesion'); guarda(CL + '.fotos'); }
      D.uid = uid = id; persiste();
      const corte = sumaDias(fechaISO(), -120);
      for (const col of COLS) {
        let q = d.collection(`data/users/${uid}/listas/${col}`);
        if (['comidas', 'agua', 'actividad'].includes(col)) q = q.where('fecha', '>=', corte);
        q.onSnapshot(s => {
          const firme = !s.metadata.fromCache;
          if (firme) for (const k in D.docs) if (k.startsWith(col + '/') && !(k in D.cola)) delete D.docs[k];
          for (const x of s.docs) { const k = col + '/' + x.id; if (!(k in D.cola)) D.docs[k] = JSON.parse(JSON.stringify(x.data())); }
          persiste(); avisa('nube');
        }, () => { estado = 'sololocal'; avisa('estado'); });
      }
      db = d; estado = 'nube'; avisa('estado'); vacia();
    } catch { /* se sigue en modo local */ }
  }

  const caja = n => ({ lee: d => lee(CL + '.' + n, d), pon: v => guarda(CL + '.' + n, v) });
  const fotos = { caja: caja('fotos'), de: id => (fotos.m ??= fotos.caja.lee({}))[id], pon(id, url) { fotos.de(id); const e = [...Object.entries(fotos.m), [id, url]].slice(-40); fotos.m = Object.fromEntries(e); fotos.caja.pon(fotos.m); } };
  function borraTodo() { for (const k in D.docs) D.cola[k] = null; D.docs = {}; fotos.m = {}; fotos.caja.pon(undefined); caja('sesion').pon(undefined); caja('borrador').pon(undefined); persiste(); avisa(); vacia(); }
  return { lista, uno, pon, quita, conecta, borraTodo, fotos, sesion: caja('sesion'), borrador: caja('borrador'), on: f => oyentes.push(f), get estado() { return estado; }, get pendientes() { return Object.keys(D.cola).length; } };
})();
