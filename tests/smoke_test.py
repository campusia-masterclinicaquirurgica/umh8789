"""Prueba de la interfaz de umh8789 con Chromium e IA simulada:
AXE=/ruta/axe.min.js python3 tests/smoke_test.py [carpeta_capturas]"""
import asyncio, json, os, pathlib, sys, zipfile
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
from forja_test import Harness
ROOT = pathlib.Path(__file__).resolve().parent.parent; CAP = pathlib.Path(sys.argv[1]) if len(sys.argv) > 1 else None
AXE = pathlib.Path(os.environ.get('AXE', '/tmp/ax/node_modules/axe-core/axe.min.js')); LABS = ['bioetica', 'consentimiento', 'secreto', 'historia', 'responsabilidad', 'instrucciones', 'maltrato', 'violencia']; ok = True
def check(n, c, x=''):
    global ok; ok &= bool(c); print('✓' if c else '✕', n, x if not c else '')
FUGA = ''
EXPL = {'bioetica': 'La autonomía respeta que decide el paciente; la beneficencia busca el bien; la no maleficencia evita el daño; la justicia reparte los recursos con equidad.',
  'consentimiento': 'A partir de 16 años consiente el menor, salvo riesgo grave, en que decide el representante; por escrito en cirugía e invasivos; la excepción es la urgencia con riesgo inmediato.',
  'secreto': 'Cubre todo lo conocido en la relación clínica y obliga a todo el equipo; hay excepciones por ley como el parte o la declaración obligatoria, y por riesgo grave para terceros.',
  'historia': 'Se conserva como mínimo 5 años desde el alta; el paciente tiene derecho de acceso salvo anotaciones subjetivas y datos de terceros; de un fallecido, las personas vinculadas.',
  'responsabilidad': 'La lex artis marca la buena práctica; es una obligación de medios, no de resultado; hace falta daño y nexo causal; puede ser penal, civil, patrimonial o deontológica.',
  'instrucciones': 'Las otorga un mayor de edad capaz y libre, por escrito y revocable; no se aplican las contrarias al ordenamiento o a la lex artis, ni si no corresponde al supuesto previsto.',
  'maltrato': 'Puede ser físico, negligencia, emocional o sexual; hay que valorar el conjunto de indicadores y la explicación; existe deber de comunicar para proteger al menor.',
  'violencia': 'Primero la asistencia urgente; después el parte de lesiones al juzgado; recoger muestras con cadena de custodia con el forense; informar de recursos como el 016.'}
async def reply(prov, system, user, info): return ('t', 'Piensa en la escala. ' + FUGA + ' ¿Qué mirarías primero?')
async def axe(p, donde):
    for _ in range(40):
        if not await p.evaluate("!!document.querySelector('#toast.on')"): break
        await p.wait_for_timeout(200)
    await p.wait_for_timeout(600)
    if not AXE.exists(): return print('  (sin axe-core: accesibilidad no comprobada)')
    if not await p.evaluate("typeof axe!=='undefined'"): await p.evaluate(AXE.read_text())
    v = await p.evaluate("axe.run(document,{runOnly:['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa']}).then(r=>r.violations.map(v=>v.id+': '+v.nodes.slice(0,3).map(n=>n.target.join(' ')+' '+(n.any[0]?.message||'')).join(' | ')))")
    check('accesibilidad AA: ' + donde, not v, '\n     ' + '\n     '.join(v))
async def rango(p, sel, v): await p.evaluate("([s,v])=>{const i=document.querySelector(s);i.value=v;i.dispatchEvent(new Event('input'))}", [sel, v])
RIS = """TY  - JOUR
AU  - Cook, Richard J.
AU  - Sackett, David L.
TI  - The number needed to treat: a clinically useful measure of treatment effect
T2  - BMJ
PY  - 1995
VL  - 310
IS  - 6977
SP  - 452
EP  - 4
DO  - 10.1136/bmj.310.6977.452
ER  - 
TY  - JOUR
AU  - Alonso, Pablo
TI  - Una referencia incompleta
ER  - 
"""
async def main():
    global FUGA
    async with Harness(ROOT/'index.html', reply) as h:
        p = h.page; cap = lambda n: h.shot(str(CAP/(n + '.png'))) if CAP else asyncio.sleep(0)
        if CAP: CAP.mkdir(parents=True, exist_ok=True)
        check('CSP bloquea otros orígenes', await h.csp_bloquea()); check('CSP sin bases externas', 'eutils' not in await p.evaluate("document.querySelector('meta[http-equiv=Content-Security-Policy]').content"))
        check('español por defecto', await p.evaluate('LANG') == 'es'); f = await h.faltan_traducciones(); check('no faltan traducciones', f == [], str(f))
        check('figuran los 4 autores con ORCID', await p.locator('.fa-autor').count() == 4 and await p.locator('.fa-autor a.fa-orcid').count() == 4 and await p.locator('.fa-orcid-pend').count() == 0); await cap('inicio'); await axe(p, 'inicio')
        await h.ctx.set_offline(True)                                   # toda la app funciona sin red
        for i, l in enumerate(LABS):
            await p.evaluate(f"go(hubDe('{l}'))"); check(f'{l}: simulador bloqueado hasta predecir', await p.locator(f'#sim-{l} .fa-velo').count() == 1)
            await p.locator(f'#reto-{l} [data-r]').first.click(); await p.click(f'#reto-{l} [data-conf="2"]'); await p.click(f'#reto-{l} [data-act=predice]')
            S = f'#sim-{l} '; tx = lambda: p.inner_text(S)
            ev = lambda e: p.evaluate(e)
            if l == 'bioetica':
                check('bioetica: rechazo de transfusión, autonomía', await ev("L(LABS.bioetica.pri.autonomia)") in await tx()); await p.click(S + '[data-k=i][data-v="1"]'); check('bioetica: cama de UCI, justicia', await ev("L(LABS.bioetica.pri.justicia)") in await tx())
            elif l == 'consentimiento':
                check('consentimiento: 17 años con riesgo grave, el representante tras oírle', await ev("L(LABS.consentimiento.quien.repOido)") in await tx()); await p.click(S + '[data-k=grave][data-v="0"]'); check('consentimiento: sin riesgo grave, el menor', await ev("L(LABS.consentimiento.quien.menor)") in await tx()); await p.click(S + '[data-k=f][data-v="4"]'); check('consentimiento: urgencia vital, sin consentimiento', await ev("L(LABS.consentimiento.forma.no)") in await tx())
            elif l == 'secreto':
                await p.click(S + '[data-k=i][data-v="1"]'); check('secreto: arma blanca, la ley obliga', await ev("L(LABS.secreto.dec.obliga)") in await tx())
            elif l == 'historia':
                check('historia: a los 3 años faltan 2', await ev("t('Debe conservarse: faltan {0} años para el mínimo legal', 2)") in await tx()); await rango(p, S + 'input[data-k=y]', 6); check('historia: a los 6 años, mínimo cumplido', await ev("t('Cumplido el mínimo de 5 años: se conserva si hace falta para la asistencia, la justicia o la investigación')") in await tx()); await p.click(S + '[data-k=i][data-v="1"]'); check('historia: la empresa no accede', await ev("L(LABS.historia.acc.no)") in await tx())
            elif l == 'responsabilidad':
                await p.click(S + '[data-k=i][data-v="1"]'); check('responsabilidad: hospital público, patrimonial', await ev("L(LABS.responsabilidad.tipo.patrimonial)") in await tx())
            elif l == 'instrucciones':
                await p.click(S + '[data-k=i][data-v="4"]'); check('instrucciones: no corresponde al supuesto', await ev("L(LABS.instrucciones.ap.supuesto)") in await tx())
            elif l == 'maltrato':
                await p.click(S + '[data-k=i][data-v="2"]'); check('maltrato: desnutrición, negligencia', await ev("L(LABS.maltrato.tipo.negligencia)") in await tx())
            elif l == 'violencia':
                await p.click(S + '[data-k=i][data-v="2"]'); check('violencia: agresión sexual reciente, cadena de custodia', await ev("L(LABS.violencia.act.custodia)") in await tx())
            await cap(f'lab{i+1}_{l}'); await axe(p, l + ' (simulador)')
            await p.click(f'#reto-{l} [data-act=comprobado]'); await p.fill(f'#expl-{l}', EXPL[l]); await p.click(f'#reto-{l} [data-act=guardaExpl]')
            n = await p.locator(f'#exc-{l} .fa-chip.ok').count(); check(f'{l}: detecta los conceptos de una buena explicación', n >= 3, str(n)); await p.click(f'#reto-{l} [data-act=aPractica]')
            for k in range(6):
                tipo, sol = await p.evaluate(f"[lab('{l}').cur.reto.tipo, lab('{l}').cur.reto.ok]")
                if tipo == 'num': await p.fill(f'#num-{l}', str(sol).replace('.', ','))
                else: await p.click(f'#reto-{l} [data-r="{str(sol).lower()}"]')
                await p.click(f'#reto-{l} [data-act=responde]')
                if not await p.locator(f'#reto-{l} .fa-fb.ok').count(): check(f'{l}: reto {k} aceptado', False)
                if k < 5: await p.click(f'#reto-{l} [data-act=siguiente]')
            await axe(p, l + ' (práctica)')
        check('48 retos acertados y laboratorios completados', await p.evaluate('hechas().length') == 8)
        # mis casos clínicos (sin red)
        await p.evaluate('go(HCAS)'); await p.click('#casoBox summary'); await p.click('#csFict'); check('casos: el caso ficticio queda puesto', 'apendicitis' in await p.input_value('#cs-pres'))
        larga = ' '.join(['palabra'] * 70)
        for k in ('diag', 'estadio', 'comite', 'seg'): await p.fill('#cs-' + k, larga)
        await p.fill('#cs-refs', 'Ley 41/2002, de 14 de noviembre, básica reguladora de la autonomía del paciente.\nOrganización Médica Colegial (2022). Código de Deontología Médica.')
        ch = await p.inner_text('#csChk'); check('casos: seis comprobaciones superadas', '6 de 6' in ch, ch)
        await p.click('#casoBox [data-k=tipo][data-v=mt]'); check('casos: cada tipo se guarda aparte', await p.input_value('#cs-pres') == '')
        await p.click('#casoBox [data-k=tipo][data-v=ci]'); check('casos: al volver, el caso sigue', 'apendicitis' in await p.input_value('#cs-pres'))
        await axe(p, 'casos'); await cap('casos')
        await h.descarga('#csWord', '/tmp/umh8789_cs.docx'); x = zipfile.ZipFile('/tmp/umh8789_cs.docx').read('word/document.xml').decode()
        check('casos en Word: los cuatro tipos y sus apartados', all(k in x for k in ('Caso: consentimiento y autonomía', 'Caso: secreto y documentación', 'Caso: responsabilidad profesional', 'Caso: maltrato y violencia', 'Problema ético y legal')))
        # test: 20 preguntas, +1 / 0
        await p.evaluate('go(HSIM)'); await p.click('#simEmp'); n = await p.locator('#simBox ol.fa-sim > li').count(); check('simulacro: 20 preguntas', n == 20, str(n))
        oks = await p.evaluate("preguntasSimulacro(S.simul.seed).map(q=>q.ok)")
        for i, o in enumerate(oks[:17]): await p.click(f'#simBox [data-q="{i}"][data-v="{str(o).lower()}"]')
        mal = await p.evaluate("(()=>{const q=preguntasSimulacro(S.simul.seed);return q.slice(17,20).map((x,i)=>x.tipo==='vf'?!x.ok:(x.ok+1)%x.opc.length)})()")
        for i, o in enumerate(mal): await p.click(f'#simBox [data-q="{17+i}"][data-v="{str(o).lower()}"]')
        await cap('simulacro'); await axe(p, 'simulacro'); await p.click('#simFin'); tx = await p.inner_text('#simBox')
        check('test: 17 bien y 3 mal dan un 8,13 (−0,25 por fallo)', 'Nota: 8,13 sobre 10' in tx, tx[:120]); await cap('simulacro_nota'); await axe(p, 'simulacro corregido')
        for n, i in (('ruta', 1), ('progreso', 2), ('profesorado', 'HPROF')): await p.evaluate(f'go({i})'); await cap(n); await axe(p, n)
        await h.ctx.set_offline(False)
        # tutor: la IA intenta revelar la respuesta
        await p.evaluate("localStorage.setItem('ia_openai_key','sk-test');localStorage.setItem(APP+'_prov','openai');const L0=lab('historia');L0.cur={reto:nuevoReto('historia',Object.keys(GEN.historia)[0],77),motivo:'nueva',shown:Date.now(),pistas:0,resp:null,res:null};go(hubDe('historia'))")
        FUGA = 'La respuesta es ' + await p.evaluate("okTxt(lab('historia').cur.reto)") + '.'
        await p.fill('#tin-historia', 'No sé, mi correo es ana@umh.es'); await p.click('#tutor-historia [data-tut=envia]'); await p.wait_for_selector('#mEnvio.on'); await p.check('#envioOk'); await p.click('#envioSi'); await h.esp("S.tutor.historia&&S.tutor.historia.msgs.length===2")
        await p.wait_for_selector('#tmsgs-historia .fa-msg.a'); tx = await p.inner_text('#tmsgs-historia'); check('el código quita la frase que revela la respuesta', 'La respuesta es' not in tx and 'escala' in tx, tx); check('el correo sale enmascarado', 'ana@umh.es' not in h.seen[-1]['user']); check('el tutor no resuelve los casos evaluables', 'tareas evaluables' in h.seen[-1]['system'] and 'umh8789' in h.seen[-1]['system'])
        # idiomas: todas las pantallas
        for l in ('en', 'pt', 'es'):
            await h.idioma(l); mal = []; hl, hr = await p.evaluate('[HCAS, HSIM]')
            for i in range(await p.evaluate('HPROF') + 1):
                await p.evaluate(f'go({i})'); tx = await p.evaluate("document.querySelector('.screen.on').innerText")
                if 'undefined' in tx or '[object' in tx or 'NaN' in tx: mal.append(i)
                malas = {'en': (' paciente', 'Laboratorio', 'Siguiente', ' los ', ' una ', 'pacientes', 'menor '), 'pt': (' los ', ' una ', 'Siguiente', 'ción ', 'paciente ')}.get(l, ())
                w = [x for x in malas if x in tx.replace('Asunción', '')]
                if w and i not in (2, hl, hr): mal.append((i, w))
            check(f'todas las pantallas en {l}', not mal, str(mal)); f = await h.faltan_traducciones(); check(f'sin huecos de traducción ({l})', f == [], str(f))
        await h.idioma('en'); await p.evaluate("go(hubDe('consentimiento'))"); await cap('en_consentimiento'); await h.idioma('es')
        await p.set_viewport_size({'width': 375, 'height': 800}); mal = []
        for i in range(await p.evaluate('HPROF') + 1):
            await p.evaluate(f'go({i})'); await p.wait_for_timeout(80); w = await p.evaluate('document.documentElement.scrollWidth')
            if w > 376: mal.append((i, w))
            await cap(f'movil_{i}')
        check('sin desborde en móvil (375 px)', not mal, str(mal))
        await p.evaluate("S.labs={};guarda();go(0)"); await p.click('#btnEjemplo'); await p.wait_for_timeout(500); check('ejemplo de demostración', await p.evaluate('MODO_DEMO') and await p.evaluate('hechas().length') >= 1); await cap('movil_demo')
        check('sin errores de página', not h.errors, str(h.errors[:5]))
        cdp = await h.ctx.new_cdp_session(p); await cdp.send('Emulation.setCPUThrottlingRate', {'rate': 4}); await p.reload(); t = await p.evaluate("performance.getEntriesByType('navigation')[0].domContentLoadedEventEnd"); check(f'gama baja (CPU ×4): lista en {t/1000:.1f} s', t < 3000)
    print('TODO CORRECTO' if ok else 'HAY FALLOS'); sys.exit(0 if ok else 1)
asyncio.run(main())
