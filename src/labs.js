/* ══ Textos de los laboratorios: el «JSON del profesorado».
   Todo el texto docente de los 8 laboratorios vive aquí, en español, inglés y portugués. El profesorado puede descargarlo desde el panel
   («labs.json»), corregirlo y volver a cargarlo sin tocar el código: la app lo valida y lo guarda en este navegador.
   Huecos {0}, {1}…: los rellena el código con los datos de cada reto.
   Todo lo que no es literal de la guía UMH es una PROPUESTA pendiente de revisión por el profesorado (meta.aviso). Los pacientes y casos de los laboratorios son FICTICIOS. ══ */
const _ = (es, en, pt) => ({es, en, pt});
const _c = (id, txt, es, en, pt) => ({id, txt, sin: {es: es.split('|'), en: en.split('|'), pt: pt.split('|')}});
const _VF = {enun: _('¿Verdadero o falso? {0}', 'True or false? {0}', 'Verdadeiro ou falso? {0}'), pistas: [_('Busca un ejemplo que contradiga la frase.', 'Look for an example that contradicts the statement.', 'Procure um exemplo que contradiga a frase.')], sol: _('{1}. {2}', '{1}. {2}', '{1}. {2}')};
const _CL = (es, en, pt, pes, pen, ppt) => ({enun: _(es, en, pt), pistas: [_(pes, pen, ppt)], sol: _('{1}. {2}', '{1}. {2}', '{1}. {2}')});
const LABS = {
  meta: {
    version: 1,
    aviso: _('Contenido docente propuesto por el equipo de desarrollo, pendiente de revisión por el profesorado. Los pacientes y casos de los laboratorios son ficticios.', 'Teaching content proposed by the development team, pending review by the teaching staff. The patients and cases in the labs are fictional.', 'Conteúdo didático proposto pela equipa de desenvolvimento, pendente de revisão pelos docentes. Os doentes e casos dos laboratórios são fictícios.'),
    modelo: _('Para aprender: no sustituye al texto oficial de las normas, al asesoramiento jurídico ni al criterio de tu tutor.', 'For learning: it does not replace the official text of the rules, legal advice or your tutor’s judgement.', 'Para aprender: não substitui o texto oficial das normas, o aconselhamento jurídico nem o critério do seu tutor.'),
    vf: {v: _('Verdadero', 'True', 'Verdadeiro'), f: _('Falso', 'False', 'Falso')}
  },



  /* ── 1 · Bioética ── */
  bioetica: {
    ciclo: {
      experimenta: _('Elige un dilema clínico y mira qué principio de la bioética está en juego.', 'Choose a clinical dilemma and see which principle of bioethics is at stake.', 'Escolha um dilema clínico e veja que princípio da bioética está em jogo.'),
      explica: _('Explica los cuatro principios y qué hacer cuando chocan entre sí.', 'Explain the four principles and what to do when they clash.', 'Explique os quatro princípios e o que fazer quando entram em conflito.'),
      conceptos: [
        _c('aut', _('autonomía: decide el paciente', 'autonomy: the patient decides', 'autonomia: decide o doente'), 'autonom|decide|voluntad', 'autonom|decide|wish', 'autonom|decide|vontade'),
        _c('ben', _('beneficencia: hacer el bien', 'beneficence: do good', 'beneficência: fazer o bem'), 'beneficen|bien|benefic', 'beneficen|good|benefit', 'beneficen|bem|benefic'),
        _c('nomal', _('no maleficencia: no dañar', 'non-maleficence: do no harm', 'não maleficência: não causar dano'), 'no maleficen|no danar|dano', 'non.malefic|no harm|harm', 'nao malefic|nao causar dano|dano'),
        _c('jus', _('justicia: reparto equitativo', 'justice: fair distribution', 'justiça: distribuição equitativa'), 'justicia|equidad|recursos|reparto', 'justice|equit|resource|fair', 'justica|equidade|recursos')
      ]
    },
    pri: {autonomia: _('Autonomía', 'Autonomy', 'Autonomia'), beneficencia: _('Beneficencia', 'Beneficence', 'Beneficência'), nomaleficencia: _('No maleficencia', 'Non-maleficence', 'Não maleficência'), justicia: _('Justicia', 'Justice', 'Justiça')},
    banco: [
      {k: 'autonomia', txt: _('Un adulto capaz rechaza una transfusión aunque el médico la considera necesaria', 'A competent adult refuses a transfusion although the doctor thinks it necessary', 'Um adulto capaz recusa uma transfusão embora o médico a considere necessária'), por: _('Respeto a la decisión informada del paciente.', 'Respect for the patient’s informed decision.', 'Respeito pela decisão informada do doente.')},
      {k: 'justicia', txt: _('Decidir a quién va el único hueco libre en la UCI', 'Deciding who gets the only free ICU bed', 'Decidir a quem vai a única vaga livre nos cuidados intensivos'), por: _('Reparto de recursos escasos.', 'Distribution of scarce resources.', 'Distribuição de recursos escassos.')},
      {k: 'nomaleficencia', txt: _('No pedir una prueba con radiación que no cambiará el tratamiento', 'Not ordering a radiation test that will not change treatment', 'Não pedir um exame com radiação que não mudará o tratamento'), por: _('Evitar un daño sin beneficio.', 'Avoiding harm without benefit.', 'Evitar um dano sem benefício.')},
      {k: 'beneficencia', txt: _('Recomendar con claridad la vacuna que más protege al paciente', 'Clearly recommending the vaccine that best protects the patient', 'Recomendar com clareza a vacina que mais protege o doente'), por: _('Buscar el bien del paciente.', 'Seeking the patient’s good.', 'Procurar o bem do doente.')},
      {k: 'nomaleficencia', txt: _('Retirar un tratamiento fútil que solo prolonga el sufrimiento', 'Withdrawing a futile treatment that only prolongs suffering', 'Retirar um tratamento fútil que só prolonga o sofrimento'), por: _('No causar daño innecesario.', 'Not causing unnecessary harm.', 'Não causar dano desnecessário.')}
    ],
    autor: {bc: _('Beauchamp y Childress', 'Beauchamp and Childress', 'Beauchamp e Childress'), hip: _('Hipócrates', 'Hippocrates', 'Hipócrates'), kant: _('Kant', 'Kant', 'Kant'), nur: _('El Tribunal de Núremberg', 'The Nuremberg Tribunal', 'O Tribunal de Nuremberga')},
    preOp: [_('Autonomía', 'Autonomy', 'Autonomia'), _('Beneficencia', 'Beneficence', 'Beneficência'), _('No maleficencia', 'Non-maleficence', 'Não maleficência'), _('Justicia', 'Justice', 'Justiça')],
    afirma: [
      {v: true, txt: _('Los principios pueden entrar en conflicto y entonces hay que ponderarlos en el caso concreto.', 'Principles can conflict and must then be weighed in the specific case.', 'Os princípios podem entrar em conflito e então é preciso ponderá-los no caso concreto.'), por: _('No hay una jerarquía fija universal.', 'There is no fixed universal hierarchy.', 'Não há hierarquia fixa universal.')},
      {v: false, txt: _('El principio de beneficencia permite imponer un tratamiento a un adulto capaz que lo rechaza.', 'Beneficence allows imposing a treatment on a competent adult who refuses it.', 'O princípio da beneficência permite impor um tratamento a um adulto capaz que o recusa.'), por: _('Prevalece su autonomía.', 'Their autonomy prevails.', 'Prevalece a sua autonomia.')},
      {v: true, txt: _('La deontología son las normas de la profesión; la ley obliga a todos.', 'Deontology is the profession’s rules; the law binds everyone.', 'A deontologia são as normas da profissão; a lei obriga todos.'), por: _('El Código de Deontología Médica lo aprueba la Organización Médica Colegial.', 'The Code of Medical Deontology is approved by the Medical Colleges Organisation.', 'O Código de Deontologia Médica é aprovado pela Organização Médica Colegial.')},
      {v: false, txt: _('El principio de justicia se refiere solo a los juicios en los tribunales.', 'The justice principle refers only to court trials.', 'O princípio da justiça refere-se só aos julgamentos nos tribunais.'), por: _('Trata del reparto equitativo de beneficios y cargas.', 'It concerns the fair distribution of benefits and burdens.', 'Trata da distribuição equitativa de benefícios e encargos.')}
    ],
    retos: {
      pre: {enun: _('Un adulto capaz y bien informado rechaza una transfusión que el médico considera necesaria. ¿Qué principio está en juego en primer lugar?', 'A competent, well-informed adult refuses a transfusion that the doctor considers necessary. Which principle is primarily at stake?', 'Um adulto capaz e bem informado recusa uma transfusão que o médico considera necessária. Que princípio está em jogo em primeiro lugar?'),
        pistas: [_('¿Quién decide sobre su cuerpo?', 'Who decides about their body?', 'Quem decide sobre o seu corpo?')], sol: _('Autonomía.', 'Autonomy.', 'Autonomia.')},
      principio: _CL('¿Qué principio está en juego? {0}', 'Which principle is at stake? {0}', 'Que princípio está em jogo? {0}', 'Autonomía, beneficencia, no maleficencia o justicia.', 'Autonomy, beneficence, non-maleficence or justice.', 'Autonomia, beneficência, não maleficência ou justiça.'),
      autor: {enun: _('¿Quiénes formularon los cuatro principios de la ética biomédica?', 'Who formulated the four principles of biomedical ethics?', 'Quem formulou os quatro princípios da ética biomédica?'),
        pistas: [_('Es un libro de 1979 de la bibliografía de la guía.', 'It is a 1979 book in the guide’s reading list.', 'É um livro de 1979 da bibliografia da guia.')], sol: _('{0}.', '{0}.', '{0}.')},
      afirma: _VF
    }
  },

  /* ── 2 · Consentimiento informado ── */
  consentimiento: {
    ciclo: {
      experimenta: _('Cambia la edad, la capacidad y si hay riesgo grave y mira quién presta el consentimiento; mira también cuándo debe ser por escrito.', 'Change age, capacity and whether there is serious risk and see who gives consent; see also when it must be in writing.', 'Mude a idade, a capacidade e se há risco grave e veja quem presta o consentimento; veja também quando deve ser por escrito.'),
      explica: _('Explica quién consiente según la edad y la capacidad, cuándo hace falta el escrito y cuándo se puede actuar sin consentimiento.', 'Explain who consents depending on age and capacity, when writing is required and when one may act without consent.', 'Explique quem consente conforme a idade e a capacidade, quando é preciso por escrito e quando se pode atuar sem consentimento.'),
      conceptos: [
        _c('16', _('mayoría de edad sanitaria a los 16', 'healthcare age of majority at 16', 'maioridade sanitária aos 16'), '16|dieciseis', '16|sixteen', '16|dezasseis'),
        _c('grave', _('riesgo grave: decide el representante', 'serious risk: the representative decides', 'risco grave: decide o representante'), 'grave|representante', 'serious|representative', 'grave|representante'),
        _c('esc', _('por escrito en cirugía y técnicas invasivas', 'in writing for surgery and invasive procedures', 'por escrito em cirurgia e técnicas invasivas'), 'escrito|cirug|invasiv', 'writing|written|surgery|invasive', 'escrito|cirurg|invasiv'),
        _c('urg', _('excepción: riesgo inmediato grave', 'exception: immediate serious risk', 'exceção: risco imediato grave'), 'urgenc|inmediato|excepcion', 'emergenc|immediate|exception', 'urgenc|imediato|excec')
      ]
    },
    quien: {paciente: _('El propio paciente', 'The patient', 'O próprio doente'), familia: _('Por representación: su representante legal o las personas vinculadas de hecho', 'By representation: the legal representative or de facto related persons', 'Por representação: o representante legal ou as pessoas ligadas de facto'), menor: _('El menor, que ya tiene 16 años', 'The minor, who is already 16', 'O menor, que já tem 16 anos'), repOido: _('El representante legal, después de oír al menor', 'The legal representative, after hearing the minor', 'O representante legal, depois de ouvir o menor'), rep: _('El representante legal', 'The legal representative', 'O representante legal')},
    forma: {escrito: _('Por escrito', 'In writing', 'Por escrito'), verbal: _('Verbal, anotado en la historia', 'Verbal, recorded in the record', 'Verbal, registado na história'), no: _('Sin consentimiento: urgencia con riesgo inmediato grave', 'No consent: emergency with immediate serious risk', 'Sem consentimento: urgência com risco imediato grave')},
    banco: [
      {k: 'escrito', txt: _('Una colecistectomía laparoscópica', 'A laparoscopic cholecystectomy', 'Uma colecistectomia laparoscópica'), por: _('Intervención quirúrgica.', 'Surgical procedure.', 'Intervenção cirúrgica.')},
      {k: 'escrito', txt: _('Una colonoscopia con posible polipectomía', 'A colonoscopy with possible polypectomy', 'Uma colonoscopia com possível polipectomia'), por: _('Procedimiento invasivo.', 'Invasive procedure.', 'Procedimento invasivo.')},
      {k: 'verbal', txt: _('Una analítica de sangre de rutina', 'A routine blood test', 'Uma análise de sangue de rotina'), por: _('La regla general es verbal.', 'The general rule is verbal.', 'A regra geral é verbal.')},
      {k: 'verbal', txt: _('Recetar paracetamol para una lumbalgia', 'Prescribing paracetamol for back pain', 'Receitar paracetamol para uma lombalgia'), por: _('Sin riesgo notorio.', 'No notable risk.', 'Sem risco notório.')},
      {k: 'no', txt: _('Paciente inconsciente con una hemorragia que amenaza su vida y sin familiares localizables', 'Unconscious patient with life-threatening bleeding and no relatives available', 'Doente inconsciente com uma hemorragia que ameaça a vida e sem familiares localizáveis'), por: _('Se actúa y se consulta en cuanto sea posible.', 'One acts and consults as soon as possible.', 'Atua-se e consulta-se assim que possível.')}
    ],
    edadT: {10: _('10 años', '10 years', '10 anos'), 14: _('14 años', '14 years', '14 anos'), 16: _('16 años', '16 years', '16 anos'), 17: _('17 años', '17 years', '17 anos'), 30: _('30 años', '30 years', '30 anos'), 80: _('80 años', '80 years', '80 anos')},
    caso: _('Paciente de {0}; {1}; {2}', 'Patient aged {0}; {1}; {2}', 'Doente de {0}; {1}; {2}'),
    cap: {si: _('capaz de entender y decidir', 'able to understand and decide', 'capaz de entender e decidir'), no: _('sin capacidad para decidir', 'without capacity to decide', 'sem capacidade para decidir')},
    rg: {si: _('la intervención tiene un riesgo grave para su vida o su salud', 'the procedure carries serious risk to life or health', 'a intervenção tem um risco grave para a vida ou a saúde'), no: _('intervención sin riesgo grave', 'procedure without serious risk', 'intervenção sem risco grave')},
    preOp: [_('El representante legal, después de oír al menor', 'The legal representative, after hearing the minor', 'O representante legal, depois de ouvir o menor'), _('El menor, porque ya tiene 16 años', 'The minor, because he is already 16', 'O menor, porque já tem 16 anos'), _('El médico, por ser urgente', 'The doctor, because it is urgent', 'O médico, por ser urgente'), _('Hace falta un juez', 'A judge is needed', 'É preciso um juiz')],
    afirma: [
      {v: true, txt: _('La regla general del consentimiento es verbal; por escrito en cirugía, técnicas invasivas y procedimientos con riesgo notorio.', 'Consent is verbal as a rule; in writing for surgery, invasive techniques and procedures with notable risk.', 'A regra geral do consentimento é verbal; por escrito em cirurgia, técnicas invasivas e procedimentos com risco notório.'), por: _('Art. 8.2 de la Ley 41/2002.', 'Art. 8.2 of Law 41/2002.', 'Art. 8.2 da Lei 41/2002.')},
      {v: false, txt: _('Un paciente que ha firmado el consentimiento ya no puede revocarlo.', 'A patient who signed consent can no longer revoke it.', 'Um doente que assinou o consentimento já não pode revogá-lo.'), por: _('Puede revocarlo libremente por escrito en cualquier momento.', 'They may freely revoke it in writing at any time.', 'Pode revogá-lo livremente por escrito a qualquer momento.')},
      {v: true, txt: _('El paciente tiene derecho a no ser informado, salvo que eso ponga en riesgo a terceros o a la salud pública.', 'The patient has the right not to be informed, unless that endangers others or public health.', 'O doente tem direito a não ser informado, salvo se isso puser em risco terceiros ou a saúde pública.'), por: _('Art. 9.1.', 'Art. 9.1.', 'Art. 9.1.')},
      {v: false, txt: _('A los 14 años un menor maduro puede negarse por sí solo a una cirugía de riesgo vital.', 'At 14 a mature minor can by himself refuse life-saving surgery.', 'Aos 14 anos um menor maduro pode recusar sozinho uma cirurgia de risco vital.'), por: _('Decide el representante legal, oyendo al menor.', 'The legal representative decides, hearing the minor.', 'Decide o representante legal, ouvindo o menor.')}
    ],
    retos: {
      pre: {enun: _('Un chico de 17 años, capaz, necesita una cirugía con riesgo grave para su vida. ¿Quién presta el consentimiento?', 'A 17-year-old boy, competent, needs surgery with serious risk to his life. Who gives consent?', 'Um rapaz de 17 anos, capaz, precisa de uma cirurgia com risco grave para a vida. Quem presta o consentimento?'),
        pistas: [_('Art. 9.4 de la Ley 41/2002, tras la reforma de 2015.', 'Art. 9.4 of Law 41/2002, after the 2015 reform.', 'Art. 9.4 da Lei 41/2002, após a reforma de 2015.')], sol: _('El representante legal, después de oír al menor.', 'The legal representative, after hearing the minor.', 'O representante legal, depois de ouvir o menor.')},
      quien: {enun: _('{0}. ¿Quién presta el consentimiento?', '{0}. Who gives consent?', '{0}. Quem presta o consentimento?'),
        pistas: [_('Edad, capacidad y riesgo grave.', 'Age, capacity and serious risk.', 'Idade, capacidade e risco grave.')], sol: _('{1}.', '{1}.', '{1}.')},
      forma: _CL('¿Cómo debe ser el consentimiento? {0}', 'How must consent be given? {0}', 'Como deve ser o consentimento? {0}', 'Verbal por regla; escrito si es cirugía, invasivo o de riesgo notorio.', 'Verbal as a rule; written if surgery, invasive or of notable risk.', 'Verbal por regra; escrito se for cirurgia, invasivo ou de risco notório.'),
      afirma: _VF
    }
  },

  /* ── 3 · Secreto profesional ── */
  secreto: {
    ciclo: {
      experimenta: _('Elige una situación y mira si hay que guardar el secreto, si la ley obliga a revelarlo o si hay una justa causa que lo permite.', 'Choose a situation and see whether confidentiality must be kept, the law requires disclosure or a just cause allows it.', 'Escolha uma situação e veja se é preciso guardar sigilo, se a lei obriga a revelá-lo ou se há justa causa que o permite.'),
      explica: _('Explica qué cubre el secreto, a quién obliga y cuáles son sus excepciones.', 'Explain what confidentiality covers, who it binds and what its exceptions are.', 'Explique o que cobre o sigilo, a quem obriga e quais são as suas exceções.'),
      conceptos: [
        _c('todo', _('todo lo conocido en la relación clínica', 'everything learnt in the clinical relationship', 'tudo o que se conhece na relação clínica'), 'todo|conocido|relacion clinica|confianza', 'everything|learnt|clinical relationship|trust', 'tudo|conhecido|relacao clinica|confianca'),
        _c('equipo', _('obliga a todo el equipo', 'binds the whole team', 'obriga toda a equipa'), 'equipo|todos|personal', 'team|everyone|staff', 'equipa|todos|pessoal'),
        _c('ley', _('excepciones legales', 'legal exceptions', 'exceções legais'), 'ley|denuncia|parte|declaracion obligatoria', 'law|report|notifiable', 'lei|denuncia|participacao|declaracao obrigatoria'),
        _c('terc', _('riesgo grave para terceros', 'serious risk to third parties', 'risco grave para terceiros'), 'tercero|riesgo grave|peligro', 'third part|serious risk|danger', 'terceiro|risco grave|perigo')
      ]
    },
    dec: {guarda: _('Se guarda el secreto', 'Confidentiality is kept', 'Guarda-se o sigilo'), obliga: _('Se revela porque la ley lo obliga', 'It is disclosed because the law requires it', 'Revela-se porque a lei obriga'), justa: _('Se puede revelar lo imprescindible por una justa causa', 'The essentials may be disclosed for a just cause', 'Pode revelar-se o imprescindível por justa causa')},
    banco: [
      {k: 'guarda', txt: _('El jefe de un paciente llama para saber por qué está de baja', 'A patient’s boss calls to ask why he is on sick leave', 'O chefe de um doente telefona para saber porque está de baixa'), por: _('No hay excepción que lo justifique.', 'No exception justifies it.', 'Não há exceção que o justifique.')},
      {k: 'obliga', txt: _('Atiendes heridas por arma blanca en urgencias', 'You treat knife wounds in the emergency department', 'Atende ferimentos por arma branca na urgência'), por: _('Parte de lesiones al juzgado.', 'Injury report to the court.', 'Participação de lesões ao tribunal.')},
      {k: 'obliga', txt: _('Diagnosticas un caso de sarampión', 'You diagnose a case of measles', 'Diagnostica um caso de sarampo'), por: _('Enfermedad de declaración obligatoria.', 'Notifiable disease.', 'Doença de declaração obrigatória.')},
      {k: 'justa', txt: _('Un paciente con epilepsia no controlada conduce un autobús escolar y se niega a dejarlo', 'A patient with uncontrolled epilepsy drives a school bus and refuses to stop', 'Um doente com epilepsia não controlada conduz um autocarro escolar e recusa deixar'), por: _('Riesgo grave para terceros.', 'Serious risk to others.', 'Risco grave para terceiros.')},
      {k: 'guarda', txt: _('La familia de una paciente adulta y capaz pide el resultado de su biopsia y ella no quiere que lo sepan', 'The family of a competent adult patient asks for her biopsy result and she does not want them to know', 'A família de uma doente adulta e capaz pede o resultado da biópsia e ela não quer que saibam'), por: _('Decide la paciente.', 'The patient decides.', 'Decide a doente.')}
    ],
    alcance: {todos: _('A todos los profesionales que acceden a la información del paciente', 'All professionals who access the patient’s information', 'Todos os profissionais que acedem à informação do doente'), medico: _('Solo al médico responsable', 'Only the doctor in charge', 'Só ao médico responsável'), publico: _('Solo a los profesionales de la sanidad pública', 'Only public health-service professionals', 'Só aos profissionais do serviço público de saúde'), vida: _('Solo mientras el paciente está vivo', 'Only while the patient is alive', 'Só enquanto o doente está vivo')},
    preOp: [_('Se revela porque la ley lo obliga', 'It is disclosed because the law requires it', 'Revela-se porque a lei obriga'), _('Se guarda el secreto', 'Confidentiality is kept', 'Guarda-se o sigilo'), _('Solo si el paciente lo autoriza', 'Only if the patient authorises it', 'Só se o doente autorizar'), _('Se publica en la prensa', 'It is published in the press', 'Publica-se na imprensa')],
    afirma: [
      {v: true, txt: _('El secreto médico se mantiene tras la muerte del paciente.', 'Medical confidentiality continues after the patient’s death.', 'O sigilo médico mantém-se após a morte do doente.'), por: _('Código de Deontología Médica.', 'Code of Medical Deontology.', 'Código de Deontologia Médica.')},
      {v: false, txt: _('Contar un caso con detalles que permiten reconocer al paciente es aceptable si se hace entre amigos.', 'Telling a case with details that identify the patient is acceptable among friends.', 'Contar um caso com pormenores que permitem reconhecer o doente é aceitável entre amigos.'), por: _('Es una revelación del secreto.', 'It is a breach of confidentiality.', 'É uma revelação do sigilo.')},
      {v: true, txt: _('Revelar un secreto con justa causa debe limitarse a lo imprescindible y a quien deba saberlo.', 'Disclosure for just cause must be limited to the essentials and to whoever must know.', 'Revelar um segredo por justa causa deve limitar-se ao imprescindível e a quem deve saber.'), por: _('Proporcionalidad.', 'Proportionality.', 'Proporcionalidade.')},
      {v: false, txt: _('El secreto profesional obliga solo a los médicos, no a enfermería ni al personal administrativo.', 'Confidentiality binds only doctors, not nurses or administrative staff.', 'O sigilo profissional obriga só os médicos, não a enfermagem nem o pessoal administrativo.'), por: _('Obliga a todo el que accede a la información.', 'It binds everyone who accesses the information.', 'Obriga todos os que acedem à informação.')}
    ],
    retos: {
      pre: {enun: _('En urgencias atiendes a un hombre con heridas por arma blanca. ¿Qué haces con el secreto profesional?', 'In the emergency department you treat a man with knife wounds. What happens to confidentiality?', 'Na urgência atende um homem com ferimentos por arma branca. O que faz com o sigilo profissional?'),
        pistas: [_('Parte de lesiones.', 'Injury report.', 'Participação de lesões.')], sol: _('Se revela porque la ley lo obliga: parte de lesiones al juzgado.', 'It is disclosed because the law requires it: injury report to the court.', 'Revela-se porque a lei obriga: participação de lesões ao tribunal.')},
      decide: _CL('¿Qué haces con el secreto? {0}', 'What do you do about confidentiality? {0}', 'O que faz com o sigilo? {0}', '¿Lo exige una ley o hay un riesgo grave para otros?', 'Does a law require it or is there serious risk to others?', 'Exige-o uma lei ou há risco grave para outros?'),
      alcance: {enun: _('¿A quién obliga el secreto profesional sanitario?', 'Whom does health-care confidentiality bind?', 'A quem obriga o sigilo profissional de saúde?'),
        pistas: [_('Piensa en quién ve la historia clínica.', 'Think of who sees the medical record.', 'Pense em quem vê a história clínica.')], sol: _('{0}.', '{0}.', '{0}.')},
      afirma: _VF
    }
  },

  /* ── 4 · Historia clínica ── */
  historia: {
    ciclo: {
      experimenta: _('Cambia los años desde el alta y mira si la historia debe conservarse; elige quién pide acceso y mira qué puede ver.', 'Change the years since discharge and see whether the record must be kept; choose who requests access and see what they may see.', 'Mude os anos desde a alta e veja se a história deve ser conservada; escolha quem pede acesso e veja o que pode ver.'),
      explica: _('Explica cuánto tiempo hay que conservar la historia, quién puede acceder y qué partes no se entregan.', 'Explain how long the record must be kept, who may access it and which parts are not handed over.', 'Explique quanto tempo é preciso conservar a história, quem pode aceder e que partes não se entregam.'),
      conceptos: [
        _c('5', _('mínimo 5 años desde el alta', 'at least 5 years from discharge', 'mínimo 5 anos desde a alta'), '5 anos|cinco anos|alta', '5 years|five years|discharge', '5 anos|cinco anos|alta'),
        _c('acc', _('derecho de acceso del paciente', 'patient’s right of access', 'direito de acesso do doente'), 'acceso|copia|derecho', 'access|copy|right', 'acesso|copia|direito'),
        _c('subj', _('anotaciones subjetivas y datos de terceros', 'subjective notes and third-party data', 'anotações subjetivas e dados de terceiros'), 'subjetiv|tercero', 'subjective|third', 'subjetiv|terceiro'),
        _c('fall', _('fallecidos: personas vinculadas', 'deceased: related persons', 'falecidos: pessoas ligadas'), 'fallec|vinculad|familia', 'deceased|related|family', 'falecid|ligad|familia')
      ]
    },
    acc: {total: _('Puede verla entera', 'May see all of it', 'Pode vê-la toda'), parcial: _('Puede verla, sin las anotaciones subjetivas ni los datos de terceros', 'May see it, without subjective notes or third-party data', 'Pode vê-la, sem as anotações subjetivas nem os dados de terceiros'), no: _('No puede acceder sin autorización', 'May not access it without authorisation', 'Não pode aceder sem autorização'), asist: _('Solo lo necesario para la asistencia que presta', 'Only what is needed for the care they provide', 'Só o necessário para a assistência que presta')},
    banco: [
      {k: 'parcial', txt: _('El propio paciente pide una copia de su historia', 'The patient asks for a copy of his record', 'O próprio doente pede uma cópia da sua história'), por: _('Art. 18.3 de la Ley 41/2002.', 'Art. 18.3 of Law 41/2002.', 'Art. 18.3 da Lei 41/2002.')},
      {k: 'no', txt: _('La empresa del paciente quiere ver el diagnóstico', 'The patient’s employer wants to see the diagnosis', 'A empresa do doente quer ver o diagnóstico'), por: _('Sin autorización del paciente, no.', 'Not without the patient’s authorisation.', 'Sem autorização do doente, não.')},
      {k: 'asist', txt: _('El cardiólogo que le atiende hoy en consulta', 'The cardiologist seeing him today in clinic', 'O cardiologista que o atende hoje na consulta'), por: _('Acceso para la asistencia.', 'Access for care.', 'Acesso para a assistência.')},
      {k: 'no', txt: _('Un médico del hospital que no le atiende, por curiosidad', 'A hospital doctor who is not treating him, out of curiosity', 'Um médico do hospital que não o atende, por curiosidade'), por: _('Acceso indebido.', 'Improper access.', 'Acesso indevido.')}
    ],
    preOp: [_('Sí, al menos 5 años desde el alta', 'Yes, at least 5 years from discharge', 'Sim, pelo menos 5 anos desde a alta'), _('No, basta con 1 año', 'No, 1 year is enough', 'Não, basta 1 ano'), _('Toda la vida del paciente, siempre', 'The whole of the patient’s life, always', 'Toda a vida do doente, sempre'), _('Solo hasta el alta', 'Only until discharge', 'Só até à alta')],
    afirma: [
      {v: true, txt: _('El paciente no puede exigir que le entreguen las anotaciones subjetivas del médico.', 'The patient cannot demand the doctor’s subjective notes.', 'O doente não pode exigir que lhe entreguem as anotações subjetivas do médico.'), por: _('El médico puede oponer esa reserva.', 'The doctor may withhold them.', 'O médico pode opor essa reserva.')},
      {v: false, txt: _('Pasados 5 años desde el alta hay que destruir la historia.', 'After 5 years from discharge the record must be destroyed.', 'Passados 5 anos desde a alta é preciso destruir a história.'), por: _('Es un mínimo; puede haber motivos para conservarla más.', 'It is a minimum; there may be reasons to keep it longer.', 'É um mínimo; pode haver motivos para a conservar mais.')},
      {v: true, txt: _('Los datos de la historia también deben conservarse a efectos judiciales y de investigación, según la ley.', 'Record data must also be kept for judicial and research purposes, as the law provides.', 'Os dados da história também devem ser conservados para efeitos judiciais e de investigação, segundo a lei.'), por: _('Art. 17.2.', 'Art. 17.2.', 'Art. 17.2.')},
      {v: false, txt: _('Cualquier familiar puede consultar la historia de un paciente vivo y capaz.', 'Any relative may consult the record of a living, competent patient.', 'Qualquer familiar pode consultar a história de um doente vivo e capaz.'), por: _('Solo con su autorización.', 'Only with their authorisation.', 'Só com a sua autorização.')}
    ],
    retos: {
      pre: {enun: _('Un paciente fue dado de alta hace 3 años. ¿Hay que conservar su historia clínica?', 'A patient was discharged 3 years ago. Must his medical record be kept?', 'Um doente teve alta há 3 anos. É preciso conservar a sua história clínica?'),
        pistas: [_('Art. 17.1 de la Ley 41/2002.', 'Art. 17.1 of Law 41/2002.', 'Art. 17.1 da Lei 41/2002.')], sol: _('Sí, al menos 5 años desde el alta.', 'Yes, at least 5 years from discharge.', 'Sim, pelo menos 5 anos desde a alta.')},
      conserva: {enun: _('Alta de un proceso asistencial en {0}. ¿Hasta qué año, como mínimo, hay que conservar esa documentación clínica?', 'Discharge from a care episode in {0}. Until which year, at least, must that clinical documentation be kept?', 'Alta de um processo assistencial em {0}. Até que ano, no mínimo, é preciso conservar essa documentação clínica?'),
        pistas: [_('Cinco años desde el alta.', 'Five years from discharge.', 'Cinco anos desde a alta.')], sol: _('{1}.', '{1}.', '{1}.')},
      acceso: _CL('¿Qué puede ver? {0}', 'What may they see? {0}', 'O que pode ver? {0}', '¿Es el paciente, alguien que le atiende o un tercero?', 'Is it the patient, someone treating him or a third party?', 'É o doente, alguém que o atende ou um terceiro?'),
      afirma: _VF
    }
  },

  /* ── 5 · Responsabilidad profesional ── */
  responsabilidad: {
    ciclo: {
      experimenta: _('Elige un caso y mira qué tipo de responsabilidad se exige y ante quién.', 'Choose a case and see which kind of liability applies and before whom.', 'Escolha um caso e veja que tipo de responsabilidade se exige e perante quem.'),
      explica: _('Explica qué es la «lex artis», por qué el médico tiene una obligación de medios y en qué se diferencian los tipos de responsabilidad.', 'Explain what «lex artis» is, why the doctor has an obligation of means and how the kinds of liability differ.', 'Explique o que é a «lex artis», porque o médico tem uma obrigação de meios e em que diferem os tipos de responsabilidade.'),
      conceptos: [
        _c('lex', _('«lex artis»', '«lex artis»', '«lex artis»'), 'lex artis|buena practica|diligencia', 'lex artis|good practice|diligence', 'lex artis|boa pratica|diligencia'),
        _c('medios', _('obligación de medios', 'obligation of means', 'obrigação de meios'), 'medios|no de resultado', 'means|not of result', 'meios|nao de resultado'),
        _c('dano', _('daño y relación causal', 'harm and causal link', 'dano e nexo causal'), 'dano|causal|nexo', 'harm|damage|causal', 'dano|causal|nexo'),
        _c('tipos', _('penal, civil, patrimonial, deontológica', 'criminal, civil, state, deontological', 'penal, civil, patrimonial, deontológica'), 'penal|civil|patrimonial|deontolog', 'criminal|civil|state|deontolog', 'penal|civil|patrimonial|deontolog')
      ]
    },
    tipo: {penal: _('Penal, ante un juzgado de lo penal', 'Criminal, before a criminal court', 'Penal, perante um tribunal criminal'), civil: _('Civil: indemnizar el daño (sanidad privada)', 'Civil: compensating the harm (private health care)', 'Civil: indemnizar o dano (saúde privada)'), patrimonial: _('Patrimonial de la Administración (sanidad pública)', 'State liability of the Administration (public health care)', 'Patrimonial da Administração (saúde pública)'), deonto: _('Deontológica, ante el Colegio de Médicos', 'Deontological, before the Medical College', 'Deontológica, perante a Ordem dos Médicos')},
    banco: [
      {k: 'penal', txt: _('Un médico opera bajo los efectos del alcohol y el paciente muere', 'A doctor operates under the influence of alcohol and the patient dies', 'Um médico opera sob efeito do álcool e o doente morre'), por: _('Imprudencia grave con resultado de muerte.', 'Gross negligence resulting in death.', 'Negligência grave com resultado de morte.')},
      {k: 'patrimonial', txt: _('Un paciente de un hospital público reclama una indemnización por una infección tras una cirugía mal indicada', 'A public hospital patient claims compensation for an infection after a wrongly indicated operation', 'Um doente de um hospital público reclama uma indemnização por uma infeção após uma cirurgia mal indicada'), por: _('Reclamación a la Administración sanitaria.', 'Claim against the health Administration.', 'Reclamação à Administração de saúde.')},
      {k: 'civil', txt: _('Una paciente de una clínica privada reclama daños por una lesión nerviosa durante una liposucción', 'A private clinic patient claims damages for nerve injury during liposuction', 'Uma doente de uma clínica privada reclama danos por uma lesão nervosa durante uma lipoaspiração'), por: _('Indemnización en la jurisdicción civil.', 'Compensation in the civil courts.', 'Indemnização na jurisdição civil.')},
      {k: 'deonto', txt: _('Un médico desacredita a un compañero ante sus pacientes', 'A doctor discredits a colleague in front of patients', 'Um médico desacredita um colega perante os seus doentes'), por: _('Falta al Código de Deontología.', 'Breach of the Code of Deontology.', 'Falta ao Código de Deontologia.')}
    ],
    oblig: {medios: _('De medios: poner los medios adecuados según la «lex artis»', 'Of means: providing adequate means according to «lex artis»', 'De meios: pôr os meios adequados segundo a «lex artis»'), resultado: _('De resultado: curar siempre al paciente', 'Of result: always curing the patient', 'De resultado: curar sempre o doente'), ninguna: _('Ninguna si el paciente firmó el consentimiento', 'None if the patient signed consent', 'Nenhuma se o doente assinou o consentimento'), libre: _('Hacer lo que le parezca, sin límite', 'Doing whatever he likes, without limit', 'Fazer o que lhe parecer, sem limite')},
    preOp: [_('Patrimonial de la Administración', 'State liability of the Administration', 'Patrimonial da Administração'), _('Civil contra el médico', 'Civil against the doctor', 'Civil contra o médico'), _('Penal en todo caso', 'Criminal in any case', 'Penal em todo o caso'), _('Ninguna: firmó el consentimiento', 'None: he signed consent', 'Nenhuma: assinou o consentimento')],
    afirma: [
      {v: true, txt: _('Haber firmado el consentimiento no exime de responsabilidad si hubo mala praxis.', 'Having signed consent does not exempt from liability if there was malpractice.', 'Ter assinado o consentimento não isenta de responsabilidade se houve má prática.'), por: _('El consentimiento cubre riesgos, no negligencias.', 'Consent covers risks, not negligence.', 'O consentimento cobre riscos, não negligências.')},
      {v: false, txt: _('Que el paciente no se cure prueba que el médico actuó mal.', 'The patient not recovering proves the doctor acted wrongly.', 'Que o doente não se cure prova que o médico atuou mal.'), por: _('La obligación es de medios.', 'The obligation is of means.', 'A obrigação é de meios.')},
      {v: true, txt: _('Una misma actuación puede dar lugar a responsabilidad penal y deontológica a la vez.', 'The same act can give rise to criminal and deontological liability at once.', 'Uma mesma atuação pode dar lugar a responsabilidade penal e deontológica ao mesmo tempo.'), por: _('Son vías distintas.', 'They are different channels.', 'São vias distintas.')},
      {v: false, txt: _('Sin daño para el paciente puede haber responsabilidad civil por indemnizar.', 'Without harm to the patient there can be civil liability to compensate.', 'Sem dano para o doente pode haver responsabilidade civil por indemnizar.'), por: _('La indemnización exige un daño.', 'Compensation requires harm.', 'A indemnização exige um dano.')}
    ],
    retos: {
      pre: {enun: _('Un paciente atendido en un hospital público reclama una indemnización por una complicación tras una cirugía mal indicada. ¿Qué vía de responsabilidad es?', 'A patient treated in a public hospital claims compensation for a complication after a wrongly indicated operation. Which liability route is it?', 'Um doente atendido num hospital público reclama uma indemnização por uma complicação após uma cirurgia mal indicada. Que via de responsabilidade é?'),
        pistas: [_('¿Quién presta el servicio?', 'Who provides the service?', 'Quem presta o serviço?')], sol: _('Patrimonial de la Administración.', 'State liability of the Administration.', 'Patrimonial da Administração.')},
      tipo: _CL('¿Qué tipo de responsabilidad es? {0}', 'Which kind of liability is it? {0}', 'Que tipo de responsabilidade é? {0}', 'Penal, civil, patrimonial o deontológica.', 'Criminal, civil, state or deontological.', 'Penal, civil, patrimonial ou deontológica.'),
      oblig: {enun: _('En general, ¿qué tipo de obligación tiene el médico con su paciente?', 'In general, what kind of obligation does the doctor have towards the patient?', 'Em geral, que tipo de obrigação tem o médico com o doente?'),
        pistas: [_('No puede garantizar la curación.', 'He cannot guarantee a cure.', 'Não pode garantir a cura.')], sol: _('{0}.', '{0}.', '{0}.')},
      afirma: _VF
    }
  },

  /* ── 6 · Instrucciones previas ── */
  instrucciones: {
    ciclo: {
      experimenta: _('Elige una instrucción previa y mira si se aplica o por qué no.', 'Choose an advance directive and see whether it applies or why not.', 'Escolha uma instrução prévia e veja se se aplica ou porque não.'),
      explica: _('Explica quién puede otorgar instrucciones previas, cómo, y cuándo no se aplican.', 'Explain who may make advance directives, how, and when they do not apply.', 'Explique quem pode outorgar instruções prévias, como, e quando não se aplicam.'),
      conceptos: [
        _c('mayor', _('mayor de edad, capaz y libre', 'adult, competent and free', 'maior de idade, capaz e livre'), 'mayor de edad|capaz|libre', 'adult|competent|free', 'maior de idade|capaz|livre'),
        _c('escr', _('por escrito y revocable', 'in writing and revocable', 'por escrito e revogável'), 'escrito|revoca|registro', 'writing|written|revoc|regist', 'escrito|revoga|registo'),
        _c('limite', _('límites: ley y «lex artis»', 'limits: law and «lex artis»', 'limites: lei e «lex artis»'), 'ordenamiento|lex artis|ley', 'legal order|lex artis|law', 'ordenamento|lex artis|lei'),
        _c('sup', _('que corresponda al supuesto previsto', 'must match the situation foreseen', 'que corresponda à situação prevista'), 'supuesto|previsto|situacion', 'foreseen|situation|case', 'situacao|prevista|caso')
      ]
    },
    ap: {aplica: _('Se aplica', 'It applies', 'Aplica-se'), ordenamiento: _('No se aplica: es contraria al ordenamiento jurídico', 'It does not apply: it is contrary to the law', 'Não se aplica: é contrária ao ordenamento jurídico'), lexartis: _('No se aplica: es contraria a la «lex artis»', 'It does not apply: it is contrary to «lex artis»', 'Não se aplica: é contrária à «lex artis»'), supuesto: _('No se aplica: no corresponde al supuesto previsto', 'It does not apply: it does not match the situation foreseen', 'Não se aplica: não corresponde à situação prevista')},
    banco: [
      {k: 'aplica', txt: _('Rechaza las transfusiones de sangre, por sus creencias', 'Refuses blood transfusions, for religious beliefs', 'Recusa transfusões de sangue, pelas suas crenças'), por: _('Rechazo de un tratamiento: se respeta.', 'Refusal of a treatment: it is respected.', 'Recusa de um tratamento: respeita-se.')},
      {k: 'aplica', txt: _('Nombra a su hermana como representante para hablar con los médicos', 'Names his sister as representative to speak with the doctors', 'Nomeia a irmã como representante para falar com os médicos'), por: _('La ley prevé el representante.', 'The law provides for a representative.', 'A lei prevê o representante.')},
      {k: 'ordenamiento', txt: _('Pide que se venda uno de sus riñones para pagar sus deudas', 'Asks that one of his kidneys be sold to pay his debts', 'Pede que um dos seus rins seja vendido para pagar dívidas'), por: _('El comercio de órganos está prohibido.', 'Organ trade is prohibited.', 'O comércio de órgãos é proibido.')},
      {k: 'lexartis', txt: _('Exige un tratamiento sin eficacia probada en lugar de cualquier otro', 'Demands an unproven treatment instead of any other', 'Exige um tratamento sem eficácia comprovada em vez de qualquer outro'), por: _('No se puede imponer al médico una mala práctica.', 'Bad practice cannot be imposed on the doctor.', 'Não se pode impor ao médico uma má prática.')},
      {k: 'supuesto', txt: _('Rechaza la ventilación mecánica si queda en estado vegetativo permanente, y ahora necesita unas horas de ventilación tras una cirugía', 'Refuses mechanical ventilation if left in a permanent vegetative state, and now needs a few hours of ventilation after surgery', 'Recusa ventilação mecânica se ficar em estado vegetativo permanente, e agora precisa de umas horas de ventilação após uma cirurgia'), por: _('La situación no es la prevista.', 'The situation is not the one foreseen.', 'A situação não é a prevista.')}
    ],
    forma: {escrito: _('Por escrito, y se puede revocar en cualquier momento', 'In writing, and it can be revoked at any time', 'Por escrito, e pode revogar-se a qualquer momento'), verbal: _('De palabra al médico de cabecera, y no se puede revocar', 'Orally to the GP, and it cannot be revoked', 'De palavra ao médico de família, e não se pode revogar'), juez: _('Solo ante un juez', 'Only before a judge', 'Só perante um juiz'), familia: _('La decide la familia cuando el paciente pierde la capacidad', 'The family decides when the patient loses capacity', 'Decide-a a família quando o doente perde a capacidade')},
    preOp: [_('Se aplica', 'It applies', 'Aplica-se'), _('No: los médicos deciden lo mejor', 'No: the doctors decide what is best', 'Não: os médicos decidem o melhor'), _('Solo si la familia está de acuerdo', 'Only if the family agrees', 'Só se a família concordar'), _('No: hace falta un juez', 'No: a judge is needed', 'Não: é preciso um juiz')],
    afirma: [
      {v: true, txt: _('Las instrucciones previas se pueden inscribir en un registro autonómico conectado al Registro nacional.', 'Advance directives can be entered in a regional register connected to the national register.', 'As instruções prévias podem inscrever-se num registo regional ligado ao Registo nacional.'), por: _('Para que estén accesibles.', 'So that they are accessible.', 'Para estarem acessíveis.')},
      {v: false, txt: _('Un menor de 16 años puede otorgar instrucciones previas.', 'A minor under 16 can make advance directives.', 'Um menor de 16 anos pode outorgar instruções prévias.'), por: _('Las otorga una persona mayor de edad, capaz y libre.', 'They are made by an adult who is competent and free.', 'Outorga-as uma pessoa maior de idade, capaz e livre.')},
      {v: true, txt: _('El médico debe dejar constancia razonada en la historia de las instrucciones que no aplique.', 'The doctor must record reasons in the medical record for directives not applied.', 'O médico deve deixar registo fundamentado na história das instruções que não aplique.'), por: _('Art. 11.3.', 'Art. 11.3.', 'Art. 11.3.')},
      {v: false, txt: _('Una vez otorgadas, las instrucciones previas no se pueden cambiar.', 'Once made, advance directives cannot be changed.', 'Depois de outorgadas, as instruções prévias não se podem mudar.'), por: _('Se revocan libremente por escrito.', 'They can be freely revoked in writing.', 'Revogam-se livremente por escrito.')}
    ],
    retos: {
      pre: {enun: _('Un paciente inconsciente dejó instrucciones previas en las que rechaza las transfusiones de sangre. ¿Se aplican?', 'An unconscious patient left advance directives refusing blood transfusions. Do they apply?', 'Um doente inconsciente deixou instruções prévias em que recusa transfusões de sangue. Aplicam-se?'),
        pistas: [_('¿Es contraria a la ley o a la «lex artis» rechazar un tratamiento?', 'Is refusing a treatment contrary to the law or to «lex artis»?', 'Recusar um tratamento é contrário à lei ou à «lex artis»?')], sol: _('Se aplica.', 'It applies.', 'Aplica-se.')},
      aplica: _CL('¿Se aplica esta instrucción? {0}', 'Does this directive apply? {0}', 'Aplica-se esta instrução? {0}', 'Límites: ley, «lex artis» y supuesto previsto.', 'Limits: law, «lex artis» and the situation foreseen.', 'Limites: lei, «lex artis» e situação prevista.'),
      forma: {enun: _('¿Cómo se otorgan las instrucciones previas?', 'How are advance directives made?', 'Como se outorgam as instruções prévias?'),
        pistas: [_('Art. 11 de la Ley 41/2002.', 'Art. 11 of Law 41/2002.', 'Art. 11 da Lei 41/2002.')], sol: _('{0}.', '{0}.', '{0}.')},
      afirma: _VF
    }
  },

  /* ── 7 · Maltrato infantil ── */
  maltrato: {
    ciclo: {
      experimenta: _('Elige un indicador y mira qué tipo de maltrato infantil sugiere.', 'Choose an indicator and see which type of child abuse it suggests.', 'Escolha um indicador e veja que tipo de maus-tratos infantis sugere.'),
      explica: _('Explica los tipos de maltrato, por qué un solo indicador no basta para diagnosticarlo y qué obliga la ley al médico ante una sospecha.', 'Explain the types of abuse, why a single indicator is not enough to diagnose it and what the law requires of the doctor when suspicion arises.', 'Explique os tipos de maus-tratos, porque um só indicador não basta para o diagnosticar e o que a lei obriga o médico perante uma suspeita.'),
      conceptos: [
        _c('tipos', _('física, negligencia, emocional y sexual', 'physical, neglect, emotional and sexual', 'física, negligência, emocional e sexual'), 'fisic|negligencia|emocional|sexual', 'physical|neglect|emotional|sexual', 'fisic|negligencia|emocional|sexual'),
        _c('conj', _('valorar el conjunto de indicadores', 'assess indicators together', 'avaliar o conjunto de indicadores'), 'conjunto|varios|patron|explicacion', 'together|several|pattern|explanation', 'conjunto|varios|padrao|explicacao'),
        _c('com', _('deber de comunicar', 'duty to report', 'dever de comunicar'), 'comunica|notific|denuncia|servicios sociales|fiscal', 'report|notif|social services|prosecutor', 'comunica|notific|denuncia|servicos sociais|ministerio publico'),
        _c('prot', _('proteger primero al menor', 'protect the child first', 'proteger primeiro o menor'), 'proteg|seguridad|riesgo', 'protect|safety|risk', 'proteg|seguranca|risco')
      ]
    },
    tipo: {fisico: _('Maltrato físico', 'Physical abuse', 'Maus-tratos físicos'), negligencia: _('Negligencia', 'Neglect', 'Negligência'), emocional: _('Maltrato emocional', 'Emotional abuse', 'Maus-tratos emocionais'), sexual: _('Abuso sexual', 'Sexual abuse', 'Abuso sexual')},
    banco: [
      {k: 'fisico', txt: _('Hematomas de distintas fases en espalda y nalgas de un lactante que aún no camina', 'Bruises of different ages on the back and buttocks of an infant who does not yet walk', 'Hematomas de diferentes fases nas costas e nádegas de um lactente que ainda não anda'), por: _('Localización y fases no compatibles con caídas.', 'Location and ages not compatible with falls.', 'Localização e fases não compatíveis com quedas.')},
      {k: 'fisico', txt: _('Quemaduras circulares de cigarrillo en las manos', 'Circular cigarette burns on the hands', 'Queimaduras circulares de cigarro nas mãos'), por: _('Lesión infligida.', 'Inflicted injury.', 'Lesão infligida.')},
      {k: 'negligencia', txt: _('Niño con desnutrición, vacunas sin poner e higiene muy deficiente', 'Child with malnutrition, missing vaccines and very poor hygiene', 'Criança com desnutrição, vacinas em falta e higiene muito deficiente'), por: _('Necesidades básicas desatendidas.', 'Basic needs unmet.', 'Necessidades básicas desatendidas.')},
      {k: 'emocional', txt: _('Padres que humillan y amenazan al niño de forma constante delante de otros', 'Parents who constantly humiliate and threaten the child in front of others', 'Pais que humilham e ameaçam a criança constantemente diante de outros'), por: _('Daño psicológico continuado.', 'Ongoing psychological harm.', 'Dano psicológico continuado.')},
      {k: 'sexual', txt: _('Infección de transmisión sexual en una niña de 6 años', 'Sexually transmitted infection in a 6-year-old girl', 'Infeção sexualmente transmissível numa menina de 6 anos'), por: _('Indicador de alta especificidad.', 'Highly specific indicator.', 'Indicador de alta especificidade.')}
    ],
    act: {comunicar: _('Atender, emitir el parte de lesiones y comunicarlo a los servicios de protección; si hay peligro inmediato, a la Fiscalía o al juzgado', 'Treat, issue the injury report and notify child protection services; if there is immediate danger, the prosecutor or court', 'Atender, emitir a participação de lesões e comunicar aos serviços de proteção; se houver perigo imediato, ao Ministério Público ou ao tribunal'), esperar: _('Esperar a tener una prueba concluyente', 'Wait for conclusive proof', 'Esperar por uma prova conclusiva'), familia: _('Hablarlo solo con la familia', 'Discuss it only with the family', 'Falar só com a família'), nada: _('No hacer nada: es un asunto privado', 'Do nothing: it is a private matter', 'Não fazer nada: é um assunto privado')},
    preOp: [_('Maltrato físico', 'Physical abuse', 'Maus-tratos físicos'), _('Caídas normales de la edad', 'Normal falls for the age', 'Quedas normais da idade'), _('Una enfermedad de la piel', 'A skin disease', 'Uma doença de pele'), _('Negligencia', 'Neglect', 'Negligência')],
    afirma: [
      {v: true, txt: _('Ante una sospecha razonable de maltrato, el médico debe comunicarla aunque no tenga certeza.', 'With reasonable suspicion of abuse, the doctor must report it even without certainty.', 'Perante uma suspeita razoável de maus-tratos, o médico deve comunicá-la mesmo sem certeza.'), por: _('Ley Orgánica 8/2021.', 'Organic Law 8/2021.', 'Lei Orgânica 8/2021.')},
      {v: false, txt: _('Un hematoma en la espinilla de un niño de 4 años es por sí solo signo de maltrato.', 'A shin bruise in a 4-year-old is by itself a sign of abuse.', 'Um hematoma na canela de uma criança de 4 anos é por si só sinal de maus-tratos.'), por: _('Es una localización típica de caídas.', 'It is a typical fall location.', 'É uma localização típica de quedas.')},
      {v: true, txt: _('Una explicación que no encaja con la lesión o que cambia en cada relato es un indicador de sospecha.', 'An explanation that does not fit the injury or changes with each account is a warning sign.', 'Uma explicação que não condiz com a lesão ou que muda em cada relato é um indicador de suspeita.'), por: _('Discordancia.', 'Discrepancy.', 'Discordância.')},
      {v: false, txt: _('El secreto profesional impide al médico comunicar un maltrato.', 'Confidentiality prevents the doctor from reporting abuse.', 'O sigilo profissional impede o médico de comunicar maus-tratos.'), por: _('El deber de proteger al menor prevalece.', 'The duty to protect the child prevails.', 'O dever de proteger o menor prevalece.')}
    ],
    retos: {
      pre: {enun: _('Un lactante que aún no camina tiene hematomas de distintas fases en la espalda y las nalgas. ¿Qué sugiere?', 'An infant who does not yet walk has bruises of different ages on the back and buttocks. What does it suggest?', 'Um lactente que ainda não anda tem hematomas de diferentes fases nas costas e nas nádegas. O que sugere?'),
        pistas: [_('¿Puede un niño que no camina caerse así?', 'Can a child who does not walk fall like that?', 'Pode uma criança que não anda cair assim?')], sol: _('Maltrato físico.', 'Physical abuse.', 'Maus-tratos físicos.')},
      tipo: _CL('¿Qué tipo de maltrato sugiere? {0}', 'Which type of abuse does it suggest? {0}', 'Que tipo de maus-tratos sugere? {0}', 'Físico, negligencia, emocional o sexual.', 'Physical, neglect, emotional or sexual.', 'Físico, negligência, emocional ou sexual.'),
      actua: {enun: _('Ante una sospecha razonable de maltrato infantil, ¿qué debe hacer el médico?', 'With reasonable suspicion of child abuse, what must the doctor do?', 'Perante uma suspeita razoável de maus-tratos infantis, o que deve fazer o médico?'),
        pistas: [_('Deber de comunicación de la Ley Orgánica 8/2021.', 'Duty to report under Organic Law 8/2021.', 'Dever de comunicação da Lei Orgânica 8/2021.')], sol: _('{0}.', '{0}.', '{0}.')},
      afirma: _VF
    }
  },

  /* ── 8 · Violencia de género y sexual ── */
  violencia: {
    ciclo: {
      experimenta: _('Elige una situación en urgencias y mira qué toca hacer.', 'Choose a situation in the emergency department and see what must be done.', 'Escolha uma situação na urgência e veja o que é preciso fazer.'),
      explica: _('Explica el orden de actuación ante una víctima de violencia de género o sexual: asistencia, parte de lesiones, pruebas y recursos.', 'Explain the order of action with a victim of gender-based or sexual violence: care, injury report, evidence and resources.', 'Explique a ordem de atuação perante uma vítima de violência de género ou sexual: assistência, participação de lesões, provas e recursos.'),
      conceptos: [
        _c('asist', _('primero la asistencia', 'care first', 'primeiro a assistência'), 'asistencia|atender|primero|urgente', 'care|treat|first|urgent', 'assistencia|atender|primeiro|urgente'),
        _c('parte', _('parte de lesiones al juzgado', 'injury report to the court', 'participação de lesões ao tribunal'), 'parte|juzgado|lesiones', 'report|court|injur', 'participacao|tribunal|lesoes'),
        _c('cust', _('muestras con cadena de custodia', 'samples with chain of custody', 'amostras com cadeia de custódia'), 'muestra|custodia|forense', 'sample|custody|forensic', 'amostra|custodia|forense'),
        _c('rec', _('recursos y seguridad', 'resources and safety', 'recursos e segurança'), 'recurso|016|seguridad|deriv', 'resource|016|safety|refer', 'recurso|016|seguranca|encaminh')
      ]
    },
    act: {asistir: _('Prestar primero la asistencia sanitaria que necesite', 'First provide the medical care needed', 'Prestar primeiro a assistência de saúde necessária'), parte: _('Emitir el parte de lesiones al juzgado', 'Issue the injury report to the court', 'Emitir a participação de lesões ao tribunal'), custodia: _('Recoger muestras con cadena de custodia, coordinado con el médico forense', 'Collect samples with chain of custody, coordinated with the forensic doctor', 'Recolher amostras com cadeia de custódia, em coordenação com o médico forense'), recursos: _('Informar de recursos y valorar su seguridad', 'Inform about resources and assess her safety', 'Informar sobre recursos e avaliar a sua segurança')},
    banco: [
      {k: 'asistir', txt: _('Llega con una herida sangrante en la ceja y dolor costal', 'She arrives with a bleeding eyebrow wound and rib pain', 'Chega com uma ferida a sangrar na sobrancelha e dor costal'), por: _('La salud va primero.', 'Health comes first.', 'A saúde vem primeiro.')},
      {k: 'parte', txt: _('Ya atendida, cuenta que las lesiones se las hizo su pareja', 'Once treated, she says her partner caused the injuries', 'Já atendida, conta que as lesões foram feitas pelo companheiro'), por: _('El parte es obligatorio.', 'The report is mandatory.', 'A participação é obrigatória.')},
      {k: 'custodia', txt: _('Agresión sexual hace 12 horas; no se ha duchado ni cambiado de ropa', 'Sexual assault 12 hours ago; she has not showered or changed clothes', 'Agressão sexual há 12 horas; não tomou banho nem mudou de roupa'), por: _('Preservar las pruebas.', 'Preserve the evidence.', 'Preservar as provas.')},
      {k: 'recursos', txt: _('Teme volver a casa esta noche', 'She is afraid to go home tonight', 'Tem medo de voltar a casa esta noite'), por: _('Valorar el riesgo y activar recursos.', 'Assess the risk and activate resources.', 'Avaliar o risco e ativar recursos.')}
    ],
    primero: {asistir: _('La asistencia sanitaria urgente', 'Urgent medical care', 'A assistência de saúde urgente'), parte: _('El parte de lesiones', 'The injury report', 'A participação de lesões'), policia: _('Llamar a la policía antes de atenderla', 'Calling the police before treating her', 'Chamar a polícia antes de a atender'), fotos: _('Hacer fotografías de las lesiones', 'Photographing the injuries', 'Fotografar as lesões')},
    preOp: [_('Prestar primero la asistencia sanitaria', 'First provide medical care', 'Prestar primeiro a assistência de saúde'), _('Emitir el parte antes de atenderla', 'Issue the report before treating her', 'Emitir a participação antes de a atender'), _('Esperar a que denuncie ella', 'Wait for her to report it', 'Esperar que ela denuncie'), _('Llamar a su pareja', 'Call her partner', 'Ligar ao companheiro')],
    afirma: [
      {v: true, txt: _('El médico que atiende lesiones por violencia de género debe emitir el parte de lesiones aunque la víctima no quiera denunciar.', 'The doctor treating gender-violence injuries must issue the injury report even if the victim does not want to press charges.', 'O médico que atende lesões por violência de género deve emitir a participação mesmo que a vítima não queira denunciar.'), por: _('Es un deber legal.', 'It is a legal duty.', 'É um dever legal.')},
      {v: false, txt: _('Ante una agresión sexual reciente conviene que la víctima se duche antes de la exploración.', 'After a recent sexual assault the victim should shower before examination.', 'Perante uma agressão sexual recente convém que a vítima tome banho antes do exame.'), por: _('Se perderían pruebas.', 'Evidence would be lost.', 'Perder-se-iam provas.')},
      {v: true, txt: _('El 016 es el teléfono de atención a las víctimas de violencia contra las mujeres en España y no deja rastro en la factura.', '016 is the helpline for victims of violence against women in Spain and leaves no trace on the phone bill.', 'O 016 é o telefone de apoio às vítimas de violência contra as mulheres em Espanha e não deixa rasto na fatura.'), por: _('Recurso de información y asesoramiento.', 'Information and advice resource.', 'Recurso de informação e aconselhamento.')},
      {v: false, txt: _('El parte de lesiones lo debe entregar el médico a la pareja de la víctima.', 'The doctor must hand the injury report to the victim’s partner.', 'O médico deve entregar a participação de lesões ao companheiro da vítima.'), por: _('Va al juzgado.', 'It goes to the court.', 'Vai para o tribunal.')}
    ],
    retos: {
      pre: {enun: _('Una mujer llega a urgencias con una herida sangrante y cuenta que se la hizo su pareja. ¿Qué haces primero?', 'A woman arrives at the emergency department with a bleeding wound and says her partner caused it. What do you do first?', 'Uma mulher chega à urgência com uma ferida a sangrar e conta que foi o companheiro. O que faz primeiro?'),
        pistas: [_('La salud va antes que el papeleo.', 'Health comes before paperwork.', 'A saúde vem antes da papelada.')], sol: _('Prestar primero la asistencia sanitaria.', 'First provide medical care.', 'Prestar primeiro a assistência de saúde.')},
      actua: _CL('¿Qué toca hacer? {0}', 'What must be done? {0}', 'O que é preciso fazer? {0}', 'Asistencia, parte, muestras o recursos.', 'Care, report, samples or resources.', 'Assistência, participação, amostras ou recursos.'),
      primero: {enun: _('Ante una víctima de violencia con lesiones, ¿qué va primero?', 'With an injured victim of violence, what comes first?', 'Perante uma vítima de violência com lesões, o que vem primeiro?'),
        pistas: [_('Piensa en su salud.', 'Think of her health.', 'Pense na sua saúde.')], sol: _('{0}.', '{0}.', '{0}.')},
      afirma: _VF
    }
  }
};
