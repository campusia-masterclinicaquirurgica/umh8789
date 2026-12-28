/* ══ umh8789 · los ocho simuladores. Dibujos en SVG a mano; los cálculos salen de src/nucleo.js ══ */
const SIM = {};
const CL = {rojo: '#BD2A34', rosa: '#E7A9AD', azul: '#1D6A9C', verde: '#2B7157', ambar: '#A66A00', gris: '#5F5759', tinta: '#1F1B1C', claro: '#E9E2E1', morado: '#6A4C93'};
const r1 = v => Math.round(v * 10) / 10;
const esc1 = (lo, hi, a, b) => v => a + (v - lo) / (hi - lo) * (b - a);
const dec = (v, d = 2) => isFinite(v) ? v.toLocaleString(locale(), {minimumFractionDigits: d, maximumFractionDigits: d}) : '∞';
const por = (v, d = 1) => dec(v * 100, d) + ' %';
const pval = p => p < 0.001 ? '< ' + dec(0.001, 3) : dec(p, 3);
const lectura = pares => `<div class="fa-read">${pares.map(([k, v]) => `<div><small>${esc(k)}</small><b>${v}</b></div>`).join('')}</div>`;
const sl = (id, k, v, min, max, step, lbl, unidad = '') => `<label>${esc(lbl)} <output id="o-${id}-${k}">${fmtN(v)} ${unidad}</output><input type="range" data-k="${k}" min="${min}" max="${max}" step="${step}" value="${v}" aria-label="${esc(lbl)}"></label>`;
const segB = (k, ops, val, et = '') => `<div class="seg" role="group"${et ? ` aria-label="${esc(et)}"` : ''}>${ops.map(([v, txt]) => `<button type="button" data-k="${k}" data-v="${v}" aria-pressed="${String(val) === String(v)}">${esc(txt)}</button>`).join('')}</div>`;
const svgT = (w, h, tit, dentro) => `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(tit)}"><title>${esc(tit)}</title>${dentro}</svg>`;
/* enlaza controles: los deslizadores repintan solo lo calculado; los botones, todo el simulador */
function enlaza(id, box, recalcula) {
  const Sm = lab(id).sim;
  box.querySelectorAll('input[type=range][data-k]').forEach(i => i.oninput = () => { Sm[i.dataset.k] = +i.value; recalcula(); experimento(id); });
  box.querySelectorAll('button[data-k][data-v]').forEach(b => b.onclick = () => { const {k, v} = b.dataset; Sm[k] = isNaN(+v) ? v : +v; experimento(id); pintaSim(id); const q = $('sim-' + id).querySelector(`[data-k="${k}"][data-v="${v}"]`); if (q) q.focus({preventScroll: true}); });
}
const salida = (id, k, v, u = '') => { const o = $('o-' + id + '-' + k); if (o) o.textContent = (typeof v === 'string' ? v : fmtN(v)) + (u ? ' ' + u : ''); };
const ini = (Sm, o) => { Object.keys(o).forEach(k => { if (Sm[k] === undefined) Sm[k] = o[k]; }); return Sm; };

const barra = (v, c, et) => `<div class="fa-bar" style="--c:${c}" role="img" aria-label="${esc(et + ': ' + por(v, 0))}"><span style="width:${Math.max(0.5, v * 100)}%"></span></div>`;
const sn = () => [[1, t('sí')], [0, t('no')]];
const fila = (Sm, et, k, ops) => `<div class="fa-ctl"><span>${esc(et)}</span>${segB(k, ops, Sm[k], et)}</div>`;
const big = (c, txt, id = '') => `<div class="fa-big" style="--c:${c}"${id ? ` id="${id}"` : ''} aria-live="polite">${esc(txt)}</div>`;
const simBanco = (id, ico0, tit, dic, extra) => ({pinta(box) {
  const B = LABS[id], Sm = ini(lab(id).sim, {i: 0}), banco = B[extra && extra.banco || 'banco'], x = banco[Sm.i], D = B[dic];
  box.innerHTML = `<h3>${ico(ico0)} ${esc(t(tit))}</h3>${fila(Sm, t('Situación'), 'i', banco.map((b, j) => [j, L(b.txt)]))}${big(CL.azul, L(D[x.k]))}<div class="fa-fb ok">${esc(L(x.por))}</div>${extra && extra.help ? `<p class="help">${esc(t(extra.help))}</p>` : ''}`;
  enlaza(id, box, () => {});
}});

/* 1 · bioética */
SIM.bioetica = simBanco('bioetica', 'scale', 'Dilemas', 'pri');

/* 2 · consentimiento */
SIM.consentimiento = {pinta(box) {
  const C = LABS.consentimiento, Sm = ini(lab('consentimiento').sim, {edad: 17, capaz: 1, grave: 1, f: 0}), k = quienConsiente({edad: Sm.edad, capaz: !!Sm.capaz, grave: !!Sm.grave}), x = C.banco[Sm.f];
  box.innerHTML = `<h3>${ico('doc')} ${esc(t('¿Quién consiente?'))}</h3>${fila(Sm, t('Edad'), 'edad', [10, 14, 16, 17, 30, 80].map(e => [e, L(C.edadT[e])]))}${fila(Sm, t('Capaz de entender y decidir'), 'capaz', sn())}${fila(Sm, t('Riesgo grave para su vida o su salud'), 'grave', sn())}
    ${big(k === 'paciente' || k === 'menor' ? CL.verde : CL.azul, L(C.quien[k]))}<p class="help">${esc(t('Art. 9 de la Ley 41/2002 (reforma de 2015). Simplificado: ensayos clínicos y reproducción asistida siguen la mayoría de edad.'))}</p>
    <h3>${ico('form')} ${esc(t('¿Cómo?'))}</h3>${fila(Sm, t('Procedimiento'), 'f', C.banco.map((b, j) => [j, L(b.txt)]))}${big(CL.morado, L(C.forma[x.k]))}<div class="fa-fb ok">${esc(L(x.por))}</div>`;
  enlaza('consentimiento', box, () => {});
}};

/* 3 · secreto */
SIM.secreto = simBanco('secreto', 'key', 'Situaciones', 'dec');

/* 4 · historia clínica */
SIM.historia = {pinta(box) {
  const H = LABS.historia, Sm = ini(lab('historia').sim, {y: 3, i: 0}), x = H.banco[Sm.i];
  box.innerHTML = `<h3>${ico('folder')} ${esc(t('Conservación'))}</h3><div class="fa-ctl">${sl('historia', 'y', Sm.y, 0, 20, 1, t('Años desde el alta'))}</div><div id="hc-out" aria-live="polite"></div>
    <h3>${ico('users')} ${esc(t('Acceso'))}</h3>${fila(Sm, t('Quién lo pide'), 'i', H.banco.map((b, j) => [j, L(b.txt)]))}${big(x.k === 'no' ? CL.rojo : CL.azul, L(H.acc[x.k]))}<div class="fa-fb ok">${esc(L(x.por))}</div>`;
  const pinta = () => { $('hc-out').innerHTML = big(Sm.y < ANIOS_HC ? CL.rojo : CL.verde, Sm.y < ANIOS_HC ? t('Debe conservarse: faltan {0} años para el mínimo legal', ANIOS_HC - Sm.y) : t('Cumplido el mínimo de 5 años: se conserva si hace falta para la asistencia, la justicia o la investigación')); };
  enlaza('historia', box, () => { salida('historia', 'y', Sm.y); pinta(); }); pinta();
}};

/* 5 · responsabilidad */
SIM.responsabilidad = simBanco('responsabilidad', 'shield', 'Casos', 'tipo');

/* 6 · instrucciones previas */
SIM.instrucciones = simBanco('instrucciones', 'form', 'Instrucciones previas', 'ap', {help: 'Art. 11.3 de la Ley 41/2002: no se aplican las contrarias al ordenamiento jurídico, a la «lex artis» ni las que no se correspondan con el supuesto previsto.'});

/* 7 · maltrato infantil */
SIM.maltrato = simBanco('maltrato', 'eye', 'Indicadores', 'tipo', {help: 'Un indicador orienta; el diagnóstico se apoya en el conjunto y en la discordancia entre la lesión y el relato.'});

/* 8 · violencia */
SIM.violencia = simBanco('violencia', 'hand', 'En urgencias', 'act', {help: 'Teléfono 016: atención a víctimas de violencia contra las mujeres (España).'});
