/* ══ Retos de los 8 laboratorios de umh8789: se GENERAN y se CORRIGEN por código (lógica pura, sin DOM; se prueba en Node: tests/retos_test.cjs).
   Un reto guarda DATOS, no frases: el enunciado es una referencia a LABS[lab].retos[plantilla] y sus huecos ({0}, {1}…) son números,
   textos {es,en,pt} o plantillas anidadas {t, a}. La interfaz lo traduce al pintar, en el idioma del momento.
   Misma semilla → mismo reto (el profesorado puede reproducir cualquier variante). ══ */

/* semilla a partir de un texto (FNV-1a de 32 bits) */
function hashStr(s) { let h = 0x811c9dc5; for (const c of String(s)) { h ^= c.codePointAt(0); h = Math.imul(h, 0x01000193) >>> 0; } return h >>> 0; }
const elige = (r, a) => a[Math.floor(r() * a.length)];
function mezcla(a, r) { const b = a.slice(); for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; }
/* opción múltiple: la correcta y los distractores, mezclados; devuelve {opc, ok} */
function om(r, buena, malas) { const o = mezcla([buena, ...malas], r); return {opc: o, ok: o.indexOf(buena)}; }
const entre = (r, a, b, paso = 1) => a + Math.floor(r() * (Math.floor((b - a) / paso) + 1)) * paso;

/* formato de números dentro de los retos: cadenas ya con la coma o el punto de cada idioma, para que la interfaz no redondee */
const fx = (x, d = 1) => { const s = Number(x).toFixed(d); return {es: s.replace('.', ','), en: s, pt: s.replace('.', ',')}; };
const nfr = (x, d = 1) => Math.abs(x - Math.round(x)) < 1e-9 ? Math.round(x) : fx(x, d);
const sg = x => { const s = (x > 0 ? '+' : x < 0 ? '−' : '') + Math.abs(x).toFixed(2); return {es: s.replace('.', ','), en: s, pt: s.replace('.', ',')}; };
const num2 = x => { const s = String(+Number(x).toPrecision(6)); return {es: s.replace('.', ','), en: s, pt: s.replace('.', ',')}; };

/* plantillas de post-test de cada laboratorio (la «pre» es el reto de predicción, siempre el primero) */
const PLANTILLAS = {bioetica: ['principio', 'autor', 'afirma'], consentimiento: ['quien', 'forma', 'afirma'], secreto: ['decide', 'alcance', 'afirma'], historia: ['conserva', 'acceso', 'afirma'],
  responsabilidad: ['tipo', 'oblig', 'afirma'], instrucciones: ['aplica', 'forma', 'afirma'], maltrato: ['tipo', 'actua', 'afirma'], violencia: ['actua', 'primero', 'afirma']};
/* tema del programa que trabaja cada plantilla */
const _T = (lab, tema) => Object.fromEntries(['pre', ...PLANTILLAS[lab]].map(p => [p, tema]));
const TEMA_PL = {bioetica: _T('bioetica', '1.1'), consentimiento: _T('consentimiento', '2.1'), secreto: _T('secreto', '2.1'), historia: _T('historia', '2.1'), responsabilidad: _T('responsabilidad', '2.1'), instrucciones: _T('instrucciones', '2.1'), maltrato: _T('maltrato', '3.1'), violencia: _T('violencia', '3.1')};

const tpl = (t, ...a) => ({t, a});                        // plantilla anidada: se rellena al pintar
const VF = v => v ? LABS.meta.vf.v : LABS.meta.vf.f;
function deBanco(r, banco, cats, n = 4, por = null) {
  const x = elige(r, banco), otras = mezcla(Object.keys(cats).filter(k => k !== String(x.k)), r).slice(0, n - 1);
  return {tipo: 'om', ...om(r, cats[x.k], otras.map(k => cats[k])), a: [x.txt], solA: [x.txt, cats[x.k], por ? x[por] : ''], clave: [cats[x.k]], data: {i: banco.indexOf(x), k: x.k}};
}
const deAfirma = (r, lista) => { const x = elige(r, lista); return {tipo: 'vf', ok: x.v, a: [x.txt], solA: [x.txt, VF(x.v), x.por], clave: [], data: {i: lista.indexOf(x)}}; };
const deDic = (r, dic, k, n = 4) => ({tipo: 'om', ...om(r, dic[k], mezcla(Object.keys(dic).filter(x => String(x) !== String(k)), r).slice(0, n - 1).map(x => dic[x])), clave: [dic[k]]});

const preDe = lab => r => { const O = LABS[lab].preOp; return {tipo: 'om', ...om(r, O[0], O.slice(1)), clave: [O[0]]}; };
const numR = (v, d, a, solA, unidad = '', tolAbs) => ({tipo: 'num', ok: v, tolAbs: tolAbs !== undefined ? tolAbs : 0.5 * 10 ** -d + 1e-9, unidad, a, solA, numeros: [v], data: {}});
const fijo = (r, dic, k, n = 4) => ({...deDic(r, dic, k, n), a: [], solA: [dic[k]], data: {}});
const GEN = {
  bioetica: {pre: preDe('bioetica'), principio: r => deBanco(r, LABS.bioetica.banco, LABS.bioetica.pri, 4, 'por'), autor: r => fijo(r, LABS.bioetica.autor, 'bc'), afirma: r => deAfirma(r, LABS.bioetica.afirma)},
  consentimiento: {
    pre: preDe('consentimiento'),
    quien: r => { const C = LABS.consentimiento, edad = elige(r, [10, 14, 16, 17, 30, 80]), capaz = r() < 0.7, grave = r() < 0.5, k = quienConsiente({edad, capaz, grave}), q = tpl(C.caso, C.edadT[edad], capaz ? C.cap.si : C.cap.no, grave ? C.rg.si : C.rg.no);
      return {...deDic(r, C.quien, k, 4), a: [q], solA: [q, C.quien[k]], data: {edad, capaz, grave, k}}; },
    forma: r => deBanco(r, LABS.consentimiento.banco, LABS.consentimiento.forma, 3, 'por'),
    afirma: r => deAfirma(r, LABS.consentimiento.afirma)
  },
  secreto: {pre: preDe('secreto'), decide: r => deBanco(r, LABS.secreto.banco, LABS.secreto.dec, 3, 'por'), alcance: r => fijo(r, LABS.secreto.alcance, 'todos'), afirma: r => deAfirma(r, LABS.secreto.afirma)},
  historia: {
    pre: preDe('historia'),
    conserva: r => { const y = entre(r, 2015, 2026), v = conservarHasta(y); return {tipo: 'num', ok: v, tolAbs: 0.01, unidad: '', a: [y], solA: [y, v], numeros: [v], data: {y}}; },
    acceso: r => deBanco(r, LABS.historia.banco, LABS.historia.acc, 4, 'por'),
    afirma: r => deAfirma(r, LABS.historia.afirma)
  },
  responsabilidad: {pre: preDe('responsabilidad'), tipo: r => deBanco(r, LABS.responsabilidad.banco, LABS.responsabilidad.tipo, 4, 'por'), oblig: r => fijo(r, LABS.responsabilidad.oblig, 'medios'), afirma: r => deAfirma(r, LABS.responsabilidad.afirma)},
  instrucciones: {pre: preDe('instrucciones'), aplica: r => deBanco(r, LABS.instrucciones.banco, LABS.instrucciones.ap, 4, 'por'), forma: r => fijo(r, LABS.instrucciones.forma, 'escrito'), afirma: r => deAfirma(r, LABS.instrucciones.afirma)},
  maltrato: {pre: preDe('maltrato'), tipo: r => deBanco(r, LABS.maltrato.banco, LABS.maltrato.tipo, 4, 'por'), actua: r => fijo(r, LABS.maltrato.act, 'comunicar'), afirma: r => deAfirma(r, LABS.maltrato.afirma)},
  violencia: {pre: preDe('violencia'), actua: r => deBanco(r, LABS.violencia.banco, LABS.violencia.act, 4, 'por'), primero: r => fijo(r, LABS.violencia.primero, 'asistir'), afirma: r => deAfirma(r, LABS.violencia.afirma)}
};

/* reto completo a partir de laboratorio, plantilla y semilla */
function nuevoReto(lab, pl, seed) {
  const s = seed >>> 0, g = GEN[lab][pl](prng(s), s);
  return {id: `${lab}.${pl}#${s}`, lab, pl, seed: s, pre: pl === 'pre', tema: g.tema || TEMA_PL[lab][pl], tipo: g.tipo, a: g.a || [], opc: g.opc, ok: g.ok,
    tolAbs: g.tolAbs, tolRel: g.tolRel, unidad: g.unidad || '', pares: g.pares, orden: g.orden, pistaA: g.pistaA || g.a || [], solA: g.solA || g.a || [],
    clave: g.clave || [], numeros: g.numeros || [], data: g.data || {}};
}
/* corrección: el código decide; devuelve si es correcta y la puntuación con la penalización del programa (para el simulacro) */
function corrige(reto, resp) { const p = puntuaItem(reto, resp); return {ok: p === 1, p}; }

/* siguiente plantilla dentro de un laboratorio: primero las que tocan repaso (Leitner), luego la caja más baja y la más antigua;
   nunca la misma dos veces seguidas (práctica intercalada). Devuelve también el motivo, para enseñarlo. */
function eligePlantilla(lab, cajas, ultima, ahora = Date.now()) {
  const pls = PLANTILLAS[lab], est = pls.map((pl, i) => { const c = cajas[lab + '.' + pl]; return {pl, i, nueva: !c, toca: tocaRepasar(c, ahora), caja: c ? c.caja : 0, ts: c ? c.ts : 0}; });
  const cand = est.filter(e => e.pl !== ultima || pls.length === 1);
  cand.sort((a, b) => (b.toca - a.toca) || (a.caja - b.caja) || (a.ts - b.ts) || (a.i - b.i));
  const e = cand[0]; return {pl: e.pl, motivo: e.nueva ? 'nueva' : e.toca ? 'toca_repaso' : 'menor_caja'};
}
/* repasos pendientes en todos los laboratorios (plantillas ya vistas a las que les toca según su caja) */
const pendientesRepaso = (cajas, ahora = Date.now()) => Object.keys(cajas).filter(k => tocaRepasar(cajas[k], ahora)).sort((a, b) => cajas[a].caja - cajas[b].caja || cajas[a].ts - cajas[b].ts);

/* pre/post por laboratorio: pre = reto de predicción; post = primeros 3 retos de práctica. Solo cuentan los laboratorios con los dos. */
function prePost(labs) {
  const pares = Object.keys(labs || {}).map(k => labs[k]).filter(l => l && l.pre && l.post && l.post.length).map(l => ({pre: l.pre.ok ? 1 : 0, post: media(l.post.slice(0, 3).map(x => x.ok ? 1 : 0))}));
  if (!pares.length) return {n: 0, pre: null, post: null, g: null};
  const pre = media(pares.map(x => x.pre)), post = media(pares.map(x => x.post));
  return {n: pares.length, pre: redondea(pre * 100, 0), post: redondea(post * 100, 0), g: gananciaNorm(pre * 100, post * 100, 100)};
}

/* ── registro exportado y panel del profesorado ── */
const ESQUEMA = 'umh8789-registro';
const DICCIONARIO = [
  ['esquema', 'texto', 'Siempre «umh8789-registro»'], ['version', 'entero', 'Versión del formato'], ['app', 'texto', 'Identificador de la app (umh8789)'],
  ['pid', 'texto', 'Seudónimo aleatorio creado en el navegador; no identifica a la persona'], ['dia', 'fecha', 'Día de la exportación (AAAA-MM-DD), sin hora'], ['idioma', 'texto', 'Idioma de la interfaz (es, en, pt)'],
  ['eventos[].t', 'entero', 'Segundos desde el primer evento registrado'], ['eventos[].v', 'texto', 'Tipo: respuesta, pista, solucion, tutor, explicacion, experimento, casos (descarga de los casos clínicos), simulacro (simulacro de test terminado)'],
  ['eventos[].lab', 'texto', 'Laboratorio (bioetica, consentimiento, secreto, historia, responsabilidad, instrucciones, maltrato, violencia)'], ['eventos[].pl', 'texto', 'Plantilla del reto (pre = predicción)'],
  ['eventos[].tema', 'texto', 'Tema del programa (1.1–3.1)'], ['eventos[].ok', 'lógico', 'Respuesta correcta (solo en «respuesta»)'], ['eventos[].pre', 'lógico', 'Es el reto de predicción (pre-test)'],
  ['eventos[].ms', 'entero', 'Milisegundos desde que se mostró el reto hasta la respuesta'], ['eventos[].pistas', 'entero', 'Pistas vistas antes de responder'],
  ['eventos[].conf', 'entero', 'Confianza declarada en la predicción (1 = poca, 3 = mucha)'], ['eventos[].conceptos', 'entero', 'Conceptos clave detectados en la explicación (no se exporta el texto salvo que la persona lo marque)'],
  ['eventos[].texto', 'texto', 'Solo si la persona lo autoriza: texto de su explicación'], ['eventos[].n', 'entero', 'En «busqueda», resultados que dio PubMed (no se exporta la ecuación); en «informe», ecuaciones incluidas; en «proyecto» e «importa617», apartados'], ['resumen.pre', 'número', '% de acierto en las predicciones (laboratorios con pre y post)'],
  ['resumen.post', 'número', '% de acierto en los 3 primeros retos de práctica de esos laboratorios'], ['resumen.g', 'número', 'Ganancia normalizada de Hake: (post − pre) / (100 − pre)'],
  ['resumen.dominio', 'objeto', 'Probabilidad de dominio (BKT con olvido) por tema al exportar']
];
function validaRegistro(j) { return !!(j && j.esquema === ESQUEMA && Array.isArray(j.eventos) && typeof j.pid === 'string'); }
const pearson = (x, y) => { const n = x.length; if (n < 3) return null; const mx = media(x), my = media(y); let sxy = 0, sx = 0, sy = 0; for (let i = 0; i < n; i++) { sxy += (x[i] - mx) * (y[i] - my); sx += (x[i] - mx) ** 2; sy += (y[i] - my) ** 2; } return sx && sy ? redondea(sxy / Math.sqrt(sx * sy), 2) : null; };
/* agrega los registros de varios estudiantes: dificultad (p) y discriminación (correlación ítem-resto) por plantilla, dominio por tema y propuestas */
function agrega(regs) {
  const ok = regs.filter(validaRegistro), por = {}, est = [];
  ok.forEach(j => { const resp = j.eventos.filter(e => e.v === 'respuesta'), m = {}; resp.forEach(e => { const k = e.lab + '.' + e.pl; (m[k] = m[k] || []).push(e.ok ? 1 : 0); }); est.push({m, todos: resp.map(e => e.ok ? 1 : 0)}); });
  const claves = [...new Set(est.flatMap(e => Object.keys(e.m)))].sort();
  claves.forEach(k => {
    const con = est.filter(e => e.m[k]), it = con.map(e => media(e.m[k])), resto = con.map(e => { const o = Object.keys(e.m).filter(x => x !== k).flatMap(x => e.m[x]); return o.length ? media(o) : null; });
    const v = it.map((x, i) => [x, resto[i]]).filter(x => x[1] !== null);
    por[k] = {n: con.length, intentos: con.reduce((s, e) => s + e.m[k].length, 0), p: con.length ? redondea(media(it), 2) : null, disc: pearson(v.map(x => x[0]), v.map(x => x[1]))};
  });
  const res = ok.map(j => j.resumen || {}), num = a => a.filter(x => typeof x === 'number');
  const dom = {}; ok.forEach(j => Object.entries((j.resumen || {}).dominio || {}).forEach(([t, p]) => (dom[t] = dom[t] || []).push(p)));
  const domM = {}; Object.keys(dom).sort().forEach(t => domM[t] = redondea(media(dom[t]), 2));
  const propuestas = [];
  Object.entries(por).forEach(([k, x]) => {
    if (x.n >= 3 && x.p !== null && x.p < 0.3) propuestas.push({tipo: 'dificil', k, v: x.p});
    if (x.n >= 5 && x.p !== null && x.p > 0.95) propuestas.push({tipo: 'facil', k, v: x.p});
    if (x.n >= 5 && x.disc !== null && x.disc < 0.1) propuestas.push({tipo: 'discrimina', k, v: x.disc});
  });
  Object.entries(domM).forEach(([t, p]) => { if (dom[t].length >= 3 && p < 0.4) propuestas.push({tipo: 'tema', k: t, v: p}); });
  const pre = num(res.map(x => x.pre)), post = num(res.map(x => x.post)), g = num(res.map(x => x.g));
  return {n: ok.length, descartados: regs.length - ok.length, pre: pre.length ? redondea(media(pre), 1) : null, post: post.length ? redondea(media(post), 1) : null,
    g: g.length ? redondea(media(g), 2) : null, nG: g.length, items: por, dominio: domM, propuestas};
}

/* ¿un labs.json cargado por el profesorado tiene la misma forma que el original? (mismas claves y textos en los tres idiomas) */
function validaLabs(nuevo, base = LABS) {
  const errores = [];
  const recorre = (a, b, ruta) => {
    if (errores.length > 20) return;
    if (b && typeof b === 'object' && !Array.isArray(b) && 'es' in b && typeof b.es === 'string') {
      ['es', 'en', 'pt'].forEach(l => { if (!a || typeof a[l] !== 'string' || !a[l].trim()) errores.push(ruta + '.' + l); });
      const hu = s => [...new Set(String(s).match(/\{\d+\}/g) || [])].sort().join();
      if (a && ['es', 'en', 'pt'].some(l => typeof a[l] === 'string' && a[l].trim() && hu(a[l]) !== hu(b.es))) errores.push(ruta + ' {n}'); return;
    }
    if (Array.isArray(b)) { if (!Array.isArray(a) || a.length !== b.length) { errores.push(ruta + '[]'); return; } b.forEach((x, i) => recorre(a[i], x, ruta + '[' + i + ']')); return; }
    if (b && typeof b === 'object') { if (!a || typeof a !== 'object') { errores.push(ruta); return; } Object.keys(b).forEach(k => recorre(a[k], b[k], ruta ? ruta + '.' + k : k)); return; }
    if (typeof a !== typeof b) errores.push(ruta);
  };
  recorre(nuevo, base, ''); return errores;
}

if (typeof module !== 'undefined') module.exports = {hashStr, mezcla, om, PLANTILLAS, TEMA_PL, GEN, nuevoReto, corrige, eligePlantilla, pendientesRepaso, prePost, ESQUEMA, DICCIONARIO, validaRegistro, agrega, validaLabs, pearson};
