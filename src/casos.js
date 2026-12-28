/* ══ umh8789 · «Mis casos y trabajos» y test. La guía evalúa con un examen test en línea (5 opciones, factor de corrección 0,25) y/o trabajos sobre el contenido teórico,
   y usa el estudio de casos como metodología. Un caso por tipo (consentimiento, secreto y documentación, responsabilidad, maltrato y violencia).
   Se guarda en este navegador; las comprobaciones son de forma y la nota la pone el profesorado. ══ */
const TIPOS_CASO = {
  ci: {n: _('Consentimiento y autonomía', 'Consent and autonomy', 'Consentimento e autonomia'),
    fict: _('Caso ficticio: una chica de 16 años, capaz, con apendicitis aguda, se niega a operarse por miedo a la anestesia. Su madre quiere que se opere ya; el padre, separado, no contesta al teléfono. El cirujano duda de quién debe firmar y de si puede esperar unas horas.', 'Fictional case: a competent 16-year-old girl with acute appendicitis refuses surgery for fear of anaesthesia. Her mother wants the operation now; the separated father does not answer the phone. The surgeon is unsure who must sign and whether he can wait a few hours.', 'Caso fictício: uma rapariga de 16 anos, capaz, com apendicite aguda, recusa ser operada por medo da anestesia. A mãe quer que seja operada já; o pai, separado, não atende o telefone. O cirurgião tem dúvidas sobre quem deve assinar e se pode esperar umas horas.')},
  sec: {n: _('Secreto y documentación', 'Confidentiality and records', 'Sigilo e documentação'),
    fict: _('Caso ficticio: un conductor profesional con apneas del sueño graves sin tratar sigue trabajando y se ha dormido dos veces al volante. Se niega a avisar a su empresa. Su mujer pide al médico una copia de toda la historia clínica para un juicio de divorcio.', 'Fictional case: a professional driver with severe untreated sleep apnoea keeps working and has fallen asleep at the wheel twice. He refuses to tell his employer. His wife asks the doctor for a copy of the whole medical record for divorce proceedings.', 'Caso fictício: um motorista profissional com apneias do sono graves sem tratamento continua a trabalhar e adormeceu duas vezes ao volante. Recusa avisar a empresa. A mulher pede ao médico uma cópia de toda a história clínica para um processo de divórcio.')},
  resp: {n: _('Responsabilidad profesional', 'Professional liability', 'Responsabilidade profissional'),
    fict: _('Caso ficticio: tras una artroscopia de rodilla en un hospital público, un paciente sufre una infección grave. El consentimiento firmado recogía el riesgo de infección. El paciente pide una indemnización y quiere denunciar al cirujano.', 'Fictional case: after knee arthroscopy in a public hospital, a patient develops a serious infection. The signed consent mentioned infection risk. The patient claims compensation and wants to sue the surgeon.', 'Caso fictício: após uma artroscopia do joelho num hospital público, um doente sofre uma infeção grave. O consentimento assinado referia o risco de infeção. O doente pede uma indemnização e quer denunciar o cirurgião.')},
  mt: {n: _('Maltrato y violencia', 'Abuse and violence', 'Maus-tratos e violência'),
    fict: _('Caso ficticio: un niño de 3 años llega a urgencias con una fractura de fémur. Los padres dicen que se cayó del sofá; el relato cambia entre la madre y el padre. La radiografía muestra además una fractura costal antigua.', 'Fictional case: a 3-year-old boy arrives at the emergency department with a femur fracture. The parents say he fell off the sofa; the account differs between mother and father. The X-ray also shows an old rib fracture.', 'Caso fictício: uma criança de 3 anos chega à urgência com uma fratura do fémur. Os pais dizem que caiu do sofá; o relato muda entre a mãe e o pai. A radiografia mostra ainda uma fratura costal antiga.')}
};
const SECC_CASO = [
  ['pres', 'Caso', 'Qué ha pasado, quién está implicado y qué se pide al médico.', 40],
  ['diag', 'Problema ético y legal', 'Qué principios entran en conflicto y qué preguntas legales plantea.', 40],
  ['estadio', 'Normas aplicables', 'Qué dicen la Ley 41/2002, el Código de Deontología Médica u otras normas, con su artículo.', 30],
  ['comite', 'Actuación del médico', 'Qué debe hacer, en qué orden y por qué.', 60],
  ['seg', 'Documentación', 'Qué se anota en la historia, qué parte o comunicación se emite y a quién.', 40],
  ['refs', 'Bibliografía', 'Una referencia por línea: leyes, códigos y textos que apoyan tu respuesta.', 0]
];
function chkCaso(X) {
  const refs = String(X.refs || '').split('\n').filter(l => l.trim().length > 15).length;
  return [...SECC_CASO.filter(s => s[3]).map(([k, n, , m]) => [wcnt(X[k]) >= m, t('{0}: al menos {1} palabras', t(n), m)]), [refs >= 2, t('Al menos dos referencias')]];
}
function pintaCasos() {
  const S0 = S.casos || (S.casos = {tipo: 'ci', d: {ci: {}, sec: {}, resp: {}, mt: {}}}), box = $('casoBox'), X = S0.d[S0.tipo], TC = TIPOS_CASO[S0.tipo];
    box.innerHTML = `<p>${esc(t('La guía evalúa con test y/o trabajos, y trabaja con estudio de casos. Prepara aquí uno de cada tipo, del dilema a la actuación.'))}</p>
    <div class="fa-ctl"><span>${esc(t('Tipo de caso'))}</span>${segB('tipo', Object.keys(TIPOS_CASO).map(k => [k, L(TIPOS_CASO[k].n)]), S0.tipo, t('Tipo de caso'))}</div>
    <details class="fa-det"><summary>${esc(t('¿Aún no tienes un caso? Practica con uno ficticio'))}</summary><p class="fa-pre-w">${esc(L(TC.fict))}</p><button class="btn btn-ghost btn-sm" type="button" id="csFict">${esc(t('Usar este caso para practicar'))}</button></details>
    ${SECC_CASO.map(([k, n, ayuda]) => `<div class="field"><label for="cs-${k}">${esc(t(n))}</label><p class="help">${esc(t(ayuda))}</p><textarea class="fa-ta" id="cs-${k}" data-f="${k}" rows="${k === 'comite' ? 6 : 3}">${esc(X[k] || '')}</textarea></div>`).join('')}
    <div id="csChk" role="status"></div><div class="actions"><button class="btn btn-primary" type="button" id="csWord">${ico('download')}${esc(t('Descargar los cuatro casos en Word'))}</button></div>
    <p class="help">${esc(t('Las comprobaciones son de forma. Los casos ficticios sirven para practicar: la nota la pone el profesorado con los trabajos que plantee.'))}</p>`;
  const chk = () => { const C = chkCaso(X); $('csChk').innerHTML = `<p class="help">${esc(t('{0} de {1} comprobaciones', C.filter(c => c[0]).length, C.length))}</p><ul class="fa-tareas">${C.map(([ok, txt]) => `<li class="${ok ? 'v-bien' : ''}">${ok ? '✓' : '○'} ${esc(txt)}</li>`).join('')}</ul>`; }; chk();
  box.querySelectorAll('button[data-k="tipo"]').forEach(b => b.onclick = () => { S0.tipo = b.dataset.v; guarda(); pintaCasos(); box.querySelector(`button[data-k="tipo"][data-v="${S0.tipo}"]`).focus(); });
  box.querySelectorAll('[data-f]').forEach(i => i.oninput = () => { X[i.dataset.f] = i.value; guarda(); chk(); });
  $('csFict').onclick = () => { if (String(X.pres || '').trim()) return toast(t('El caso ya tiene texto: bórralo si quieres usar el ficticio.'), 6000); X.pres = L(TC.fict); $('cs-pres').value = X.pres; guarda(); chk(); toast(t('Caso ficticio puesto')); };
  $('csWord').onclick = async () => {
    const pend = '*' + t('Pendiente') + '*', md0 = Object.keys(TIPOS_CASO).map(k => { const Y = S0.d[k]; return `## ${t('Caso')}: ${L(TIPOS_CASO[k].n).toLowerCase()}\n\n` + SECC_CASO.map(([s, n]) => `### ${t(n)}\n\n${String(Y[s] || '').trim() || pend}`).join('\n\n'); }).join('\n\n');
    dl('umh8789_casos.docx', await wordDeMarkdown(md0, {titulo: t('Mis casos y trabajos'), kicker: 'UMH 8789', pie: 'umh8789 · UMH 8789'}), 'application/vnd.openxmlformats-officedocument.wordprocessingml.document');
    registro({v: 'casos', n: Object.values(S0.d).filter(Y => chkCaso(Y).every(c => c[0])).length});
  };
}

/* ── TEST DE RESPUESTA MÚLTIPLE: 20 preguntas de los ocho laboratorios; acierto +1, fallo −0,25 (factor de corrección de la guía), en blanco 0; nota sobre 10 ── */
const N_SIM = 20;
function preguntasSimulacro(seed) {
  const r = prng(seed), pool = [];
  MISIONES.forEach(m => ['pre', ...PLANTILLAS[m.id]].forEach(pl => pool.push([m.id, pl])));
  const out = []; let k = 0;
  while (out.length < N_SIM && k < 400) { const [lab, pl] = pool[Math.floor(r() * pool.length)], q = nuevoReto(lab, pl, Math.floor(r() * 1e9)); k++;
    if ((q.tipo === 'om' || q.tipo === 'vf') && !out.some(x => x.pl === q.pl && JSON.stringify(x.a) === JSON.stringify(q.a))) out.push(q); }
  return out;
}
const puntoSim = (q, resp) => resp === undefined || resp === null ? 0 : (q.tipo === 'vf' ? resp === q.ok : resp === q.ok) ? 1 : -0.25;
function notaSimulacro(qs, R) { const ac = qs.filter((q, i) => puntoSim(q, R[i]) === 1).length, resp = qs.filter((q, i) => R[i] !== undefined && R[i] !== null).length; return {ac, fa: resp - ac, bl: qs.length - resp, nota: Math.max(0, (ac - 0.25 * (resp - ac)) / qs.length * 10)}; }
function pintaSimulacro() {
  const X = S.simul || (S.simul = {seed: 0, R: {}, fin: false}), box = $('simBox');
  if (!X.seed) { box.innerHTML = `<p>${esc(t('20 preguntas de los ocho laboratorios. Cada acierto suma 1, cada fallo resta 0,25 (el factor de corrección de la guía) y en blanco no cuenta. Nota sobre 10.'))}</p><p class="help">${esc(t('En la asignatura, el test tiene 5 opciones por pregunta; aquí las preguntas tienen de 2 a 4.'))}</p><div class="actions"><button class="btn btn-primary" type="button" id="simEmp">${esc(t('Empezar un test'))}</button></div>`;
    $('simEmp').onclick = () => { X.seed = Math.floor(Math.random() * 1e9) + 1; X.R = {}; X.fin = false; guarda(); pintaSimulacro(); }; return; }
  const qs = preguntasSimulacro(X.seed), V = LABS.meta.vf;
  const ops = (q, i) => q.tipo === 'vf' ? [[true, V.v], [false, V.f]] : q.opc.map((o, j) => [j, o]);
  box.innerHTML = `${X.fin ? (() => { const n = notaSimulacro(qs, X.R); return `<div class="fa-big" style="--c:${n.nota >= 5 ? '#2B7157' : '#BD2A34'}" aria-live="polite">${esc(t('Nota: {0} sobre 10', dec(n.nota, 2)))}</div><p class="help">${esc(t('{0} aciertos, {1} fallos y {2} en blanco.', n.ac, n.fa, n.bl))}</p>`; })() : `<p class="help">${esc(t('Contestadas: {0} de {1}', Object.keys(X.R).length, qs.length))}</p>`}
    <ol class="fa-sim">${qs.map((q, i) => `<li><p>${esc(enunciado(q))}</p><div class="fa-opc" role="group" aria-label="${esc(t('Pregunta {0}', i + 1))}">${ops(q, i).map(([v, o], j) => { const sel = X.R[i] === v, bien = X.fin && v === q.ok; return `<button type="button" data-q="${i}" data-v="${v}" aria-pressed="${sel}" ${X.fin ? 'disabled' : ''} class="${bien ? 'fa-bien' : X.fin && sel ? 'fa-mal' : ''}"><span class="fa-let">${'ABCDE'[j]}</span><span>${esc(cap(rt(o)))}</span></button>`; }).join('')}</div>${X.fin ? `<p class="help">${esc(solucion(q))}</p>` : ''}</li>`).join('')}</ol>
    <div class="actions">${X.fin ? `<button class="btn btn-primary" type="button" id="simOtro">${esc(t('Hacer otro test'))}</button>` : `<button class="btn btn-primary" type="button" id="simFin">${esc(t('Terminar y corregir'))}</button>`}</div>`;
  box.querySelectorAll('[data-q]').forEach(b => b.onclick = () => { const i = +b.dataset.q, v = b.dataset.v === 'true' ? true : b.dataset.v === 'false' ? false : +b.dataset.v; X.R[i] = X.R[i] === v ? null : v; if (X.R[i] === null) delete X.R[i]; guarda(); pintaSimulacro(); box.querySelector(`[data-q="${i}"][data-v="${b.dataset.v}"]`).focus(); });
  if ($('simFin')) $('simFin').onclick = () => { X.fin = true; guarda(); registro({v: 'simulacro', n: Math.round(notaSimulacro(qs, X.R).nota * 100) / 100}); pintaSimulacro(); window.scrollTo(0, 0); };
  if ($('simOtro')) $('simOtro').onclick = () => { X.seed = Math.floor(Math.random() * 1e9) + 1; X.R = {}; X.fin = false; guarda(); pintaSimulacro(); };
}
