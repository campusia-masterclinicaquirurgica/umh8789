# umh8789 · Deontología y legislación en la práctica médica

App de aprendizaje para la asignatura 8789 (Deontología y legislación en la práctica médica) del Máster Universitario en Investigación Clínica y Quirúrgica (UMH). Un solo `index.html`, en español, inglés y portugués. Funciona sin red y sin clave de IA. No es una web oficial del máster.

**Abrir la app:** https://campusia-masterclinicaquirurgica.github.io/umh8789/

## Qué contiene
- **Ocho laboratorios** (predecir, experimentar, explicar y practicar): escala de Wexner, escalera de tratamiento de la incontinencia fecal, criterios de Roma IV y escala de Bristol, lectura de una manometría anorrectal, vía del prolapso rectal, celes con el POP-Q, resultados publicados (intervalo de Wilson y pérdidas de seguimiento) y curva de aprendizaje con CUSUM. Los retos se generan y se corrigen por código.
- **Mis casos clínicos**: un caso de incontinencia, uno de estreñimiento, uno de prolapso y uno de celes, con casos ficticios para practicar y descarga en Word.
- **Simulacro de test**: 20 preguntas de los laboratorios, con «3 mal restan 1 bien» como dice la guía.
- **Panel del profesorado** para corregir los textos (`labs.json`) y analizar registros anónimos.

## Autoría
- Fernando Borrás Rocher · Universidad Miguel Hernández de Elche · ORCID [0000-0002-5519-4573](https://orcid.org/0000-0002-5519-4573)
- María Susana Jiménez Moreno · Universidad Miguel Hernández de Elche · ORCID [0000-0003-4244-6118](https://orcid.org/0000-0003-4244-6118)
- Dolores Marhuenda Amorós · Universidad Miguel Hernández de Elche · ORCID [0000-0002-2192-5497](https://orcid.org/0000-0002-2192-5497)
- María José Prieto Castelló · Universidad Miguel Hernández de Elche · ORCID [0000-0002-8897-5392](https://orcid.org/0000-0002-8897-5392)

Fernando Borrás Rocher desarrolla la app; el profesorado de la asignatura (interno y externo, según la guía) figura como coautor. Antes de publicar hace falta la conformidad de cada coautor con la licencia MIT. Los ORCID pendientes se añadirán en una versión nueva.

## Límites
- Los objetivos son literales de la guía. La guía lista una sola unidad y su descripción la divide en tres partes, que son los temas de la app. Los textos docentes, laboratorios y retos son propuestas pendientes de revisión por el profesorado.
- La guía evalúa con un test de 5 opciones (factor de corrección 0,25) y/o trabajos, con nota ponderada si hay ambos, pero no da los pesos. Las preguntas de práctica de la app tienen de 2 a 4 opciones.
- Las normas se resumen para enseñar (Ley 41/2002 con la reforma de la Ley 26/2015, Código de Deontología Médica de 2022, Ley Orgánica 8/2021, Ley de Enjuiciamiento Criminal). La regla de quién consiente está simplificada (no cubre ensayos clínicos, reproducción asistida ni interrupción del embarazo). Ante un caso real manda el texto oficial vigente.
- El tutor de IA se ha probado con respuestas simuladas, no con una clave real. No se ha probado con estudiantes: no hay datos de su efecto en el aprendizaje.

## Desarrollo
```bash
python3 build.py                     # monta index.html
node tests/retos_test.cjs            # retos y cálculos del núcleo
AXE=… python3 tests/smoke_test.py    # interfaz, accesibilidad, sin red, idiomas y móvil
```
Licencia MIT.
