# ds4agents: Traducción al inglés

Seguimiento de la traducción de `content/es/` a `content/en/` (G49). El español es la fuente: si una página cambia en español, se actualiza aquí y en `content/en/`.

**Para continuar:** traduce el primer capítulo pendiente, comprueba con `node tools/check-translation.mjs <capítulo>` y `npm test`, márcalo como hecho y haz un commit. Después, para y espera el visto bueno de Oscar. Rama: `feat/en`, sin push ni merge.

## Capítulos

| Capítulo | Páginas | Estado |
|---|---|---|
| `00-start-here` | 4 | Hecho (2026-12-29) |
| `01-audit` | 5 | Hecho (2026-12-29) |
| `02-figma` | 8 | Hecho (2026-12-29) |
| `03-tokens` | 4 | Hecho (2026-12-29) |
| `04-documentation` | 10 | Hecho (2026-12-29) |
| `05-design-to-code` | 6 | Hecho (2026-12-29) |
| `06-agent-layer` | 7 | Hecho (2026-12-29) |
| `07-evaluation` | 6 | Hecho (2026-12-29) |
| `98-templates` | 1 | Hecho (2026-12-29) |
| `99-resources` | 2 | Hecho (2026-12-29) |

## Paso final: publicar el inglés

Oscar (2026-12-29): al terminar los capítulos se implementa el selector de idioma y el inglés queda listo para publicar. Va después de `99-resources`, en la misma rama. Incluye las rutas `/en`, el selector, la página de privacidad en inglés, los metadatos y el sitemap por idioma, y que `npm test` y `npm run check:content` comprueben también el inglés. Pendiente.

## Criterios

- Inglés americano, claro y directo, en segunda persona. Sin guiones largos. Coma de serie ("components, tokens, and rules").
- Títulos y encabezados con mayúscula solo en la primera palabra y en los nombres propios. Sin signo de interrogación, como en español.
- Es una guía, no un curso: *guide*, *chapter*, *page*.
- No se añaden, quitan ni suavizan afirmaciones. Se conservan las fechas de las pruebas, `lastReviewed` y los avisos de lo que no se ha probado.
- No cambian las URL externas, los títulos de las fuentes, los nombres de productos y menús, los comandos, las rutas, las props, los tokens ni las variantes de componentes. En los enlaces internos solo cambia el ancla.
- En los bloques de código se traducen comentarios, textos de ejemplo y plantillas. Un texto que busca un script se traduce igual en el script y en la plantilla que lee (tabla "Textos que leen los scripts").
- Los títulos de las páginas de DesignToken101 se traducen, porque esa web solo está en español, y en "Sources" llevan "(in Spanish)".
- Las URL de ejemplo con `ejemplo.com` pasan a `example.com`. El `filename` de un bloque se traduce si es un texto con espacios, no si es una ruta.
- Millares con coma (5,000) y decimales con punto (1.50).

## Glosario

### Términos de la guía

| Español | English | Nota |
|---|---|---|
| guía, capítulo, página | guide, chapter, page | Nunca *course*, *module* ni *lesson* |
| En esta página | On this page | |
| En resumen | In short | |
| Fuentes | Sources | |
| Lista de comprobación | Checklist | |
| fase | phase | |
| entregable | deliverable | |
| criterios para darlo por terminado | completion criteria | |
| piloto | pilot | |
| recomendación / criterio propio | recommendation / our own judgment | |
| prueba propia | our own test | Con su fecha |
| hemos comprobado | we have verified | |
| la ayuda (de Figma) | the help center | |

### Sistema de diseño

| Español | English | Nota |
|---|---|---|
| sistema de diseño | design system | |
| librería (de componentes, de Figma) | (component, Figma) library | |
| fundamentos | foundations | |
| patrón | pattern | |
| obsoleto | deprecated | |
| retirar (un componente) | retire | Distinto de marcarlo como *deprecated* |
| estado | status | *state* solo para estados de interacción |
| nivel atómico | atomic level | |
| categoría funcional | functional category | |
| scorecard de madurez | maturity scorecard | |
| rúbrica | rubric | |
| inventario / cruce | inventory / cross-check | |
| token semántico / primitivo | semantic / primitive token | |
| espaciado, radio, grosor de borde | spacing, radius, border width | |
| propiedad (de Figma) / prop (de código) | property / prop | |
| voz y tono | voice and tone | |
| los semánticos / los primitivos | semantic tokens / primitives | |
| regla de capas | layer rule | |
| valor literal / valor de reserva | literal value / fallback value | |
| componente principal / conjunto de componentes | main component / component set | |
| valores sueltos | hard-coded values | |
| enlazado a una variable | bound to a variable | |
| sustituto | replacement | |
| separaciones | detaches | Término de las analíticas de Figma |
| inventar (un componente) | make up | |
| antipatrón | antipattern | El archivo es `anti-patterns.md` |
| comprobación con el MCP / prompt de comprobación | MCP check / check prompt | |
| foro de Figma | Figma forum | |
| regla comprobable | rule that can be checked | |
| receta | recipe | |
| "altura correcta" | "right altitude" | Término de Anthropic |

### Figma, código y agentes

| Español | English | Nota |
|---|---|---|
| asiento | seat | |
| capa | layer | |
| anotación | annotation | |
| descripción | description | |
| enlace de documentación | documentation link | |
| guidelines de la librería | library guidelines | |
| ejemplo (de la librería) | (library) example | |
| archivo de plantilla | template file | |
| servidor MCP | MCP server | |
| instrucciones para el MCP | MCP instructions | |
| historia (de Storybook) | story | |
| manifiesto de componentes | component manifest | |
| fragmento (de código) | snippet | En un nombre de bloque, "(fragmento)" es "(excerpt)" |
| etiqueta (`@summary`, `manifest`) / marca | tag | |
| línea de comandos / interfaz (Code Connect) | command line / UI | |
| capa de agente | agent layer | |
| divulgación progresiva | progressive disclosure | |
| contexto | context | |
| destino | destination | |
| web independiente (Claude Design) | standalone web app | Como "standalone Claude Design" en la ayuda de Claude |
| contrato | contract | |
| archivo de instrucciones | instructions file | |
| regla por ruta | rule by path | |
| ámbito (local, proyecto, usuario) | scope | |
| diseño de prueba / prompt de prueba | test design / test prompt | |

### Evaluación

| Español | English | Nota |
|---|---|---|
| evaluación | evaluation | *eval* solo en nombres de archivo y comandos |
| evaluador | grader | |
| tarea trampa | trap task | |
| intento | trial | |
| tanda | round | |
| línea de base | baseline | |
| registro | log | |
| fallo | failure | |
| transcripción / resultado (de un intento) | transcript / outcome | Términos de Anthropic; *result* en los demás casos |
| de capacidad / de regresión | capability / regression | |
| constancia | consistency | |
| avisar (en una tarea trampa) | say so, point out the rule | |
| versión mayor, menor, parche | major, minor, patch version | |

## Textos que leen los scripts

Se completa al traducir cada script.

| Español | English | Dónde |
|---|---|---|
| `# Inventario`, `## Obsoletos`, `## Diferencias` | `# Inventory`, `## Deprecated`, `## Differences` | Plantilla `docs/inventory.md` (`01-audit/05`) |
| Componente, Nivel, Categoría, Estado, Figma, Código, Code Connect, Doc | Component, Level, Category, Status, Figma, Code, Code Connect, Doc | Columnas de `docs/inventory.md` |
| Sí / No | Yes / No | Celdas de `docs/inventory.md` |
| átomo, molécula, organismo, plantilla | atom, molecule, organism, template | Valores de Nivel |
| Sustituto, Desde | Replacement, Since | Tabla de obsoletos |
| Cobertura, Variables, Nombres, Contexto en Figma, Tokens, Documentación, Vínculo con el código, Gobernanza, Media | Coverage, Variables, Names, Context in Figma, Tokens, Documentation, Link to code, Governance, Average | Scorecard |
| "pendiente" | "pending" | Decisión de una diferencia |
| Usar, No usar, Tokens, Docs | Use, Don't use, Tokens, Docs | Descripción de Figma de cinco líneas (`02-figma/03`) |
| `# Antipatrones` | `# Antipatterns` | `anti-patterns.md` (`02-figma/06`) |
| Descripción, Sí, No, Motivo | Description, Do, Don't, Reason | Escenarios de las guidelines y de `docs/`. No confundir con Sí / No del inventario |
| `'| Componente'`, `'Sí'` | `'| Component'`, `'Yes'` | `validate-docs.mjs` busca la tabla y la columna Doc de `docs/inventory.md` (`04-documentation/09`) |
| "Documentación sin errores", `sin "tokens"` | "Documentation has no errors", `without "tokens"` | Mensajes de `validate-docs.mjs`, citados en la misma página |
| Cuándo usar y cuándo no, Anatomía, Props, Estados, Reglas, Accesibilidad, Ejemplos (Correcto, Incorrecto) | When to use and when not to, Anatomy, Props, States, Rules, Accessibility, Examples (Correct, Incorrect) | Plantilla de componente (`04-documentation/05`) |
| Problema, Receta, Variantes, Antipatrones | Problem, Recipe, Variants, Antipatterns | Plantilla de patrón (`04-documentation/06`) |
| Principios, Tokens semánticos, Reglas para agentes | Principles, Semantic tokens, Rules for agents | Plantilla de fundamento (`04-documentation/04`) |
| "Valores literales", "Primitivos usados directamente", "Componentes obsoletos", "ninguno" | "Literal values", "Primitives used directly", "Deprecated components", "none" | Mensajes de `check-ui.sh` (`07-evaluation/03`) |
| "Obsoleto desde 1.4.0. Usa Button" | "Deprecated since 1.4.0. Use Button" | Descripción de un componente obsoleto (`02-figma/01`) |

## Frases ambiguas o posibles errores

No se corrigen en la traducción. Los revisa Oscar.

| Dónde | Qué |
|---|---|
| `messages/es.json`, `Home.metaDescription` | Dice "Una guía abierta en español". Resuelto (Oscar, 2026-12-29): en inglés se quita "in Spanish". |
| `messages/en.json`, claves que ya existían | Tres textos del curso de designtokens101 decían "lesson". Resuelto (Oscar, 2026-12-29): "Contents" y "page". |
| `00-start-here/02`, "Lo que no se ve en el dibujo" | "Storybook lo resume en cómo trabaja un agente con sus skills": *sus* puede ser de Storybook o del agente. Traducido como las skills de Storybook. |
| `00-start-here/02`, tabla de reglas y "Fuentes" | La misma fuente aparece con dos títulos: "Claude Code: Memory" y "Claude Code: How Claude remembers your project". También "Claude Help: Set up your design system" y "…in Claude Design" (aquí y en `04-requirements`). Se conservan los dos. |
| `00-start-here/04`, analíticas de librería | La tabla da Education solo para K-12, y la nota solo excluye Starter y Professional. Falta decir qué pasa con el resto de Education. |
| `01-audit/01`, "Más contexto no es mejor contexto" | "Documentar los cuarenta componentes": es la primera vez que se habla de cuarenta. Traducido como "all forty components". |
| `01-audit/01` y `02`, columna Estado | Dicen "Estable, beta u obsoleto", pero la tabla de estados y la plantilla tienen cinco (`figma-only` y `code-only`). |
| `01-audit/02`, `03` y `05`, columnas del inventario | Las páginas piden las columnas Propiedades, Variables, Descripción y Diferencias, y la plantilla de `05` no las tiene (las diferencias van en un apartado). |
| `02-figma/01`, "Una estructura de páginas" | "Lo importante no es el nombre de cada una", pero la página Examples sí tiene que llamarse así para que Figma reconozca los ejemplos, como dice la misma página más abajo. |
| `02-figma/06`, introducción | "Es la primera función de Figma pensada para escribir reglas de uso que un agente lea": afirmación sin fuente. |
| `02-figma/02`, tabla de la convención | El ejemplo a evitar `Tamaño` es un nombre en español. En inglés se ha cambiado por `Button size`, porque `Size` solo fallaría por la mayúscula, como `Type`. |
| `03-tokens/04`, plantilla `rules-tokens.md` | "Los tokens con $deprecated no se usan. Su descripción dice cuál usar": en el resto del capítulo, el sustituto va en el texto de `$deprecated`, no en `$description`. |
| `03-tokens/03`, `05-design-to-code/02` y `03`, "En resumen" | Tienen cuatro viñetas; la convención de `content/README.md` son tres. |
| `04-documentation/01`, frontmatter de `button.md` | Tiene `status: stable` y no lleva `tokens`, que `validate-docs.mjs` exige a los estables: quien lo copie recibe un error. |
| `04-documentation/05`, plantilla de TextField | El estado `read-only` no está en Props ni entre los que pone el navegador, y los ejemplos usan `type` y `placeholder`, que tampoco están en Props. |
| `04-documentation/06`, plantilla de patrón | La tabla pide los apartados Componentes y Referencia, y la plantilla solo los lleva en el frontmatter. `components` no incluye `Divider`, que se usa en Variantes. |
| `04-documentation/03`, "Por dónde empezar" | "Casi ningún sistema los documenta" (los patrones): afirmación sin fuente. |
| `04-documentation/10`, "El entregable" | La lista no incluye la guía de voz y tono, que sí está en los pasos y en "En resumen". |
| `04-documentation/07`, plantilla de voz y tono | Adaptada, porque habla del idioma: "Tuteo" es `Address the reader as "you"`, "Tratamiento (tú o usted)" es "Form of address (formal or informal)" y la fila Item / elemento se invierte (Element / item). |
| `05-design-to-code/05`, recomendación final | Pide copiar en el JSDoc reglas que ya están en `docs/`; en `04-documentation/02`, "cada regla vive en un solo archivo". Además, va en "Qué excluir del manifiesto" y no trata de eso. |
| `05-design-to-code/02`, estado de error | La introducción habla del valor `Error`; el ejemplo de `getEnum` usa `error`, en minúscula. El inventario del capítulo 1 usa `State=Error`. |
| `06-agent-layer/02`, plantilla de `AGENTS.md` | El comando es `npm run validate:docs`; en `04-documentation/09`, `package.json` lo llama `docs:check`. Quien siga la guía tendrá un comando que no existe. |
| `06-agent-layer/07`, "Una primera prueba" | "El agente cargó solo la skill": *solo* puede ser "por su cuenta" o "únicamente". Traducido como "on its own", porque `06-agent-layer/03` dice que la cargó sola por su descripción. |
| `06-agent-layer/01`, "El contexto es un recurso limitado" | Habla de "los cuarenta documentos de componentes", como `01-audit/01`: un número de ejemplo que no se presenta como tal. |
| `06-agent-layer/05`, aviso final | "Una versión anterior de esta página lo proponía" se ha conservado, aunque en inglés no hubo versión anterior. |
| `07-evaluation/03`, la rúbrica | La nota 2 admite "uno o dos valores literales" sin "romper una regla escrita", pero la guía pide escribir "nunca valores literales" como regla (`AGENTS.md`, `rules-tokens.md`): ese caso sería a la vez un 2 y un 1. |
| `07-evaluation/02`, "Nuestra primera tanda" | "Más de la mitad del uso de nuestra cuenta en cinco horas": puede ser el límite de uso de cinco horas de Claude o el tiempo que se tardó en gastarlo. Traducido literal. |
| `07-evaluation/04`, "Retirar un componente" | "Mantenlo al menos una versión mayor antes de eliminarlo": no queda claro si se puede eliminar en la siguiente mayor. En los ejemplos, LegacyButton queda obsoleto en 1.4.0 y se elimina en 2.0.0. |
| `99-resources/02`, tabla de términos | En inglés, las filas van en el orden alfabético inglés: no coinciden una a una con las del original. |

## Títulos de capítulo y grupos del menú

| Carpeta | Español | English |
|---|---|---|
| `00-start-here` | Empezar aquí | Start here |
| `01-audit` | Auditoría | Audit |
| `02-figma` | Preparar Figma | Prepare Figma |
| `03-tokens` | Tokens | Tokens |
| `04-documentation` | Documentar | Documentation |
| `05-design-to-code` | Diseño y código | Design and code |
| `06-agent-layer` | Capa de agente | Agent layer |
| `07-evaluation` | Evaluar y mantener | Evaluate and maintain |
| `98-templates` | Plantillas | Templates |
| `99-resources` | Recursos | Resources |
| Grupo | Preparar el sistema | Prepare the system |
| Grupo | Conectar con la IA | Connect to AI |
| Grupo | Referencia | Reference |

## Títulos de página

| Página | Español | English |
|---|---|---|
| `/start-here/what-is-ds4agents` | Qué es ds4agents | What is ds4agents |
| `/start-here/why-agents-cant-see-figma` | Por qué un agente no ve tu Figma | Why an agent can't see your Figma file |
| `/start-here/guide-map` | Qué contiene la guía | What the guide covers |
| `/start-here/requirements` | Requisitos | Requirements |
| `/audit/why-audit` | Por qué auditar | Why audit |
| `/audit/figma-inventory` | Inventario de Figma | Figma inventory |
| `/audit/code-inventory` | Inventario de código | Code inventory |
| `/audit/maturity-scorecard` | Scorecard de madurez | Maturity scorecard |
| `/audit/checklist` | Lista de comprobación | Checklist |
| `/figma/library-structure` | Estructura de la librería | Library structure |
| `/figma/naming` | Nombres | Naming |
| `/figma/descriptions` | Descripciones | Descriptions |
| `/figma/annotations` | Anotaciones | Annotations |
| `/figma/dev-resources` | Dev resources | Dev resources |
| `/figma/library-guidelines` | Guidelines de la librería | Library guidelines |
| `/figma/verify-with-mcp` | Comprobar con el MCP | Verify with MCP |
| `/figma/checklist` | Lista de comprobación | Checklist |
| `/tokens/tokens-for-agents` | Tokens para agentes | Tokens for agents |
| `/tokens/semantic-first` | Primero los semánticos | Semantic tokens first |
| `/tokens/descriptions-in-dtcg` | Descripciones en DTCG | Descriptions in DTCG |
| `/tokens/checklist` | Lista de comprobación | Checklist |
| `/documentation/why-markdown` | Por qué Markdown | Why Markdown |
| `/documentation/writing-for-agents` | Escribir para agentes | Writing for agents |
| `/documentation/depth-by-level` | Profundidad por nivel | Depth by level |
| `/documentation/foundations` | Fundamentos | Foundations |
| `/documentation/components` | Componentes | Components |
| `/documentation/patterns` | Patrones | Patterns |
| `/documentation/content-guidelines` | Contenido | Content |
| `/documentation/one-source-many-channels` | Una fuente, varios destinos | One source, many destinations |
| `/documentation/validate-docs` | Validar la documentación | Validate the documentation |
| `/documentation/checklist` | Lista de comprobación | Checklist |
| `/design-to-code/code-connect` | Code Connect | Code Connect |
| `/design-to-code/mapping-props` | Mapear propiedades | Mapping properties |
| `/design-to-code/mcp-instructions` | Instrucciones para el MCP | MCP instructions |
| `/design-to-code/storybook-mcp` | Storybook para agentes | Storybook for agents |
| `/design-to-code/jsdoc` | JSDoc para agentes | JSDoc for agents |
| `/design-to-code/checklist` | Lista de comprobación | Checklist |
| `/agent-layer/progressive-disclosure` | Divulgación progresiva | Progressive disclosure |
| `/agent-layer/claude-md` | CLAUDE.md y AGENTS.md | CLAUDE.md and AGENTS.md |
| `/agent-layer/skills` | Skills | Skills |
| `/agent-layer/mcp-servers` | Servidores MCP | MCP servers |
| `/agent-layer/claude-design` | Sistemas de diseño en Claude | Design systems in Claude |
| `/agent-layer/claude-projects` | Projects de Claude | Claude Projects |
| `/agent-layer/checklist` | Lista de comprobación | Checklist |
| `/evaluation/why-evaluate` | Por qué evaluar | Why evaluate |
| `/evaluation/design-evals` | Diseñar evaluaciones | Designing evaluations |
| `/evaluation/rubric` | Rúbrica | Rubric |
| `/evaluation/contributing` | Contribuir | Contributing |
| `/evaluation/changelog` | Changelog | Changelog |
| `/evaluation/checklist` | Lista de comprobación | Checklist |
| `/templates/templates` | Plantillas | Templates |
| `/resources/sources` | Fuentes | Sources |
| `/resources/glossary` | Glosario | Glossary |

## Encabezados y anclas

La lee `tools/check-translation.mjs`: si cambia un encabezado en inglés, se cambia aquí y en los enlaces que apuntan a su ancla. `*` vale para todas las páginas.

| Página | Español | English | Ancla (es) | Anchor (en) |
|---|---|---|---|---|
| `*` | En resumen | In short | `en-resumen` | `in-short` |
| `*` | Fuentes | Sources | `fuentes` | `sources` |

### 00-start-here

| Página | Español | English | Ancla (es) | Anchor (en) |
|---|---|---|---|---|
| `/start-here/what-is-ds4agents` | De dónde sale esta guía | Where this guide comes from | `de-dónde-sale-esta-guía` | `where-this-guide-comes-from` |
| `/start-here/what-is-ds4agents` | Para quién es | Who it is for | `para-quién-es` | `who-it-is-for` |
| `/start-here/what-is-ds4agents` | Lo que no es | What it is not | `lo-que-no-es` | `what-it-is-not` |
| `/start-here/what-is-ds4agents` | Cómo la escribimos | How we write it | `cómo-la-escribimos` | `how-we-write-it` |
| `/start-here/what-is-ds4agents` | Una guía que caduca | A guide that goes out of date | `una-guía-que-caduca` | `a-guide-that-goes-out-of-date` |
| `/start-here/why-agents-cant-see-figma` | Lo que tú ves y lo que recibe el agente | What you see and what the agent receives | `lo-que-tú-ves-y-lo-que-recibe-el-agente` | `what-you-see-and-what-the-agent-receives` |
| `/start-here/why-agents-cant-see-figma` | Lo que le llega de Figma | What it gets from Figma | `lo-que-le-llega-de-figma` | `what-it-gets-from-figma` |
| `/start-here/why-agents-cant-see-figma` | Lo que no se ve en el dibujo | What the drawing doesn't show | `lo-que-no-se-ve-en-el-dibujo` | `what-the-drawing-doesnt-show` |
| `/start-here/why-agents-cant-see-figma` | Del archivo de Figma a un contrato | From the Figma file to a contract | `del-archivo-de-figma-a-un-contrato` | `from-the-figma-file-to-a-contract` |
| `/start-here/why-agents-cant-see-figma` | En Figma | In Figma | `en-figma` | `in-figma` |
| `/start-here/guide-map` | Las siete fases | The seven phases | `las-siete-fases` | `the-seven-phases` |
| `/start-here/guide-map` | Qué entregable sale de cada fase | What each phase delivers | `qué-entregable-sale-de-cada-fase` | `what-each-phase-delivers` |
| `/start-here/guide-map` | Por dónde empezar | Where to start | `por-dónde-empezar` | `where-to-start` |
| `/start-here/guide-map` | Cómo se organiza cada página | How each page is organized | `cómo-se-organiza-cada-página` | `how-each-page-is-organized` |
| `/start-here/requirements` | Figma | Figma | `figma` | `figma` |
| `/start-here/requirements` | Claude | Claude | `claude` | `claude` |
| `/start-here/requirements` | Código | Code | `código` | `code` |
| `/start-here/requirements` | Conocimientos previos | Background knowledge | `conocimientos-previos` | `background-knowledge` |

### 01-audit

| Página | Español | English | Ancla (es) | Anchor (en) |
|---|---|---|---|---|
| `/audit/why-audit` | El agente no distingue lo obsoleto | Agents can't tell what is deprecated | `el-agente-no-distingue-lo-obsoleto` | `agents-cant-tell-what-is-deprecated` |
| `/audit/why-audit` | Más contexto no es mejor contexto | More context is not better context | `más-contexto-no-es-mejor-contexto` | `more-context-is-not-better-context` |
| `/audit/why-audit` | Qué mide la auditoría | What the audit measures | `qué-mide-la-auditoría` | `what-the-audit-measures` |
| `/audit/why-audit` | Qué sale de la auditoría | What comes out of the audit | `qué-sale-de-la-auditoría` | `what-comes-out-of-the-audit` |
| `/audit/figma-inventory` | Qué se inventaría | What to inventory | `qué-se-inventaría` | `what-to-inventory` |
| `/audit/figma-inventory` | Nivel atómico y categoría funcional | Atomic level and functional category | `nivel-atómico-y-categoría-funcional` | `atomic-level-and-functional-category` |
| `/audit/figma-inventory` | El estado de cada componente | The status of each component | `el-estado-de-cada-componente` | `the-status-of-each-component` |
| `/audit/figma-inventory` | Los datos de uso | Usage data | `los-datos-de-uso` | `usage-data` |
| `/audit/figma-inventory` | En Figma | In Figma | `en-figma` | `in-figma` |
| `/audit/code-inventory` | De dónde sale la lista | Where the list comes from | `de-dónde-sale-la-lista` | `where-the-list-comes-from` |
| `/audit/code-inventory` | El cruce | The cross-check | `el-cruce` | `the-cross-check` |
| `/audit/code-inventory` | Los cuatro tipos de diferencia | The four types of difference | `los-cuatro-tipos-de-diferencia` | `the-four-types-of-difference` |
| `/audit/code-inventory` | Qué hacer con cada diferencia | What to do with each difference | `qué-hacer-con-cada-diferencia` | `what-to-do-with-each-difference` |
| `/audit/maturity-scorecard` | Una rúbrica propia | Our own rubric | `una-rúbrica-propia` | `our-own-rubric` |
| `/audit/maturity-scorecard` | Los ocho criterios | The eight criteria | `los-ocho-criterios` | `the-eight-criteria` |
| `/audit/maturity-scorecard` | Cómo puntuar | How to score | `cómo-puntuar` | `how-to-score` |
| `/audit/maturity-scorecard` | Cómo leer el resultado | How to read the result | `cómo-leer-el-resultado` | `how-to-read-the-result` |
| `/audit/checklist` | El entregable | The deliverable | `el-entregable` | `the-deliverable` |
| `/audit/checklist` | Pasos | Steps | `pasos` | `steps` |
| `/audit/checklist` | Criterios para darlo por terminado | Completion criteria | `criterios-para-darlo-por-terminado` | `completion-criteria` |

### 02-figma

| Página | Español | English | Ancla (es) | Anchor (en) |
|---|---|---|---|---|
| `/figma/library-structure` | Fundamentos, componentes y patrones | Foundations, components, and patterns | `fundamentos-componentes-y-patrones` | `foundations-components-and-patterns` |
| `/figma/library-structure` | Una estructura de páginas | A page structure | `una-estructura-de-páginas` | `a-page-structure` |
| `/figma/library-structure` | La página de cada componente | The page for each component | `la-página-de-cada-componente` | `the-page-for-each-component` |
| `/figma/library-structure` | Los ejemplos de la librería | The library examples | `los-ejemplos-de-la-librería` | `the-library-examples` |
| `/figma/library-structure` | Lo obsoleto, fuera de la librería | Keep deprecated items out of the library | `lo-obsoleto-fuera-de-la-librería` | `keep-deprecated-items-out-of-the-library` |
| `/figma/naming` | Por qué el nombre importa | Why names matter | `por-qué-el-nombre-importa` | `why-names-matter` |
| `/figma/naming` | Los tipos de propiedad | Property types | `los-tipos-de-propiedad` | `property-types` |
| `/figma/naming` | Una convención alineada con el código | A convention aligned with code | `una-convención-alineada-con-el-código` | `a-convention-aligned-with-code` |
| `/figma/naming` | Capas internas | Inner layers | `capas-internas` | `inner-layers` |
| `/figma/naming` | Variables | Variables | `variables` | `variables` |
| `/figma/descriptions` | Dónde se escribe | Where to write them | `dónde-se-escribe` | `where-to-write-them` |
| `/figma/descriptions` | Dónde se ve | Where they appear | `dónde-se-ve` | `where-they-appear` |
| `/figma/descriptions` | Una plantilla de cinco líneas | A five-line template | `una-plantilla-de-cinco-líneas` | `a-five-line-template` |
| `/figma/descriptions` | Qué no va en la descripción | What to leave out of the description | `qué-no-va-en-la-descripción` | `what-to-leave-out-of-the-description` |
| `/figma/annotations` | Qué son las anotaciones | What annotations are | `qué-son-las-anotaciones` | `what-annotations-are` |
| `/figma/annotations` | Qué anotar | What to annotate | `qué-anotar` | `what-to-annotate` |
| `/figma/annotations` | Cómo escribirlas | How to write them | `cómo-escribirlas` | `how-to-write-them` |
| `/figma/annotations` | Limitaciones | Limitations | `limitaciones` | `limitations` |
| `/figma/annotations` | En Figma | In Figma | `en-figma` | `in-figma` |
| `/figma/dev-resources` | Qué son | What they are | `qué-son` | `what-they-are` |
| `/figma/dev-resources` | Dev resources y enlace de documentación | Dev resources and the documentation link | `dev-resources-y-enlace-de-documentación` | `dev-resources-and-the-documentation-link` |
| `/figma/dev-resources` | Qué enlazar | What to link | `qué-enlazar` | `what-to-link` |
| `/figma/dev-resources` | En Figma | In Figma | `en-figma` | `in-figma` |
| `/figma/library-guidelines` | Qué son | What they are | `qué-son` | `what-they-are` |
| `/figma/library-guidelines` | Qué archivos admite | Which files are supported | `qué-archivos-admite` | `which-files-are-supported` |
| `/figma/library-guidelines` | Qué escribir | What to write | `qué-escribir` | `what-to-write` |
| `/figma/library-guidelines` | Un ejemplo | An example | `un-ejemplo` | `an-example` |
| `/figma/library-guidelines` | Subirlas y mantenerlas | Upload and maintain them | `subirlas-y-mantenerlas` | `upload-and-maintain-them` |
| `/figma/library-guidelines` | Descripción, ejemplo o guideline | Description, example, or guideline | `descripción-ejemplo-o-guideline` | `description-example-or-guideline` |
| `/figma/library-guidelines` | Lo que no hacen | What they don't do | `lo-que-no-hacen` | `what-they-dont-do` |
| `/figma/verify-with-mcp` | Las herramientas de lectura | The read tools | `las-herramientas-de-lectura` | `the-read-tools` |
| `/figma/verify-with-mcp` | Cómo pedir la comprobación | How to ask for the check | `cómo-pedir-la-comprobación` | `how-to-ask-for-the-check` |
| `/figma/verify-with-mcp` | Qué revisar en la respuesta | What to review in the response | `qué-revisar-en-la-respuesta` | `what-to-review-in-the-response` |
| `/figma/verify-with-mcp` | Selecciones pequeñas | Small selections | `selecciones-pequeñas` | `small-selections` |
| `/figma/checklist` | El entregable | The deliverable | `el-entregable` | `the-deliverable` |
| `/figma/checklist` | Ready for AI, por componente | Ready for AI, by component | `ready-for-ai-por-componente` | `ready-for-ai-by-component` |
| `/figma/checklist` | Pasos | Steps | `pasos` | `steps` |
| `/figma/checklist` | Criterios para darlo por terminado | Completion criteria | `criterios-para-darlo-por-terminado` | `completion-criteria` |

### 03-tokens

| Página | Español | English | Ancla (es) | Anchor (en) |
|---|---|---|---|---|
| `/tokens/tokens-for-agents` | Del valor a la decisión | From value to decision | `del-valor-a-la-decisión` | `from-value-to-decision` |
| `/tokens/tokens-for-agents` | El recorrido de un token | The path of a token | `el-recorrido-de-un-token` | `the-path-of-a-token` |
| `/tokens/tokens-for-agents` | Lo que este capítulo añade | What this chapter adds | `lo-que-este-capítulo-añade` | `what-this-chapter-adds` |
| `/tokens/semantic-first` | Las capas | The layers | `las-capas` | `the-layers` |
| `/tokens/semantic-first` | La regla para el agente | The rule for the agent | `la-regla-para-el-agente` | `the-rule-for-the-agent` |
| `/tokens/semantic-first` | Cómo se comprueba | How to check it | `cómo-se-comprueba` | `how-to-check-it` |
| `/tokens/semantic-first` | Los tokens obsoletos | Deprecated tokens | `los-tokens-obsoletos` | `deprecated-tokens` |
| `/tokens/descriptions-in-dtcg` | Qué es $description | What $description is | `qué-es-description` | `what-description-is` |
| `/tokens/descriptions-in-dtcg` | De Figma a DTCG | From Figma to DTCG | `de-figma-a-dtcg` | `from-figma-to-dtcg` |
| `/tokens/descriptions-in-dtcg` | Cómo escribir una descripción | How to write a description | `cómo-escribir-una-descripción` | `how-to-write-a-description` |
| `/tokens/descriptions-in-dtcg` | Qué tokens describir | Which tokens to describe | `qué-tokens-describir` | `which-tokens-to-describe` |
| `/tokens/checklist` | El entregable | The deliverable | `el-entregable` | `the-deliverable` |
| `/tokens/checklist` | Pasos | Steps | `pasos` | `steps` |
| `/tokens/checklist` | Criterios para darlo por terminado | Completion criteria | `criterios-para-darlo-por-terminado` | `completion-criteria` |

### 04-documentation

| Página | Español | English | Ancla (es) | Anchor (en) |
|---|---|---|---|---|
| `/documentation/why-markdown` | El formato que leen todos | The format everyone reads | `el-formato-que-leen-todos` | `the-format-everyone-reads` |
| `/documentation/why-markdown` | Estructura que el modelo aprovecha | Structure the model can use | `estructura-que-el-modelo-aprovecha` | `structure-the-model-can-use` |
| `/documentation/why-markdown` | Frontmatter: datos además de texto | Frontmatter: data as well as text | `frontmatter-datos-además-de-texto` | `frontmatter-data-as-well-as-text` |
| `/documentation/why-markdown` | La carpeta docs | The docs folder | `la-carpeta-docs` | `the-docs-folder` |
| `/documentation/writing-for-agents` | Ni demasiado rígido ni demasiado vago | Neither too rigid nor too vague | `ni-demasiado-rígido-ni-demasiado-vago` | `neither-too-rigid-nor-too-vague` |
| `/documentation/writing-for-agents` | Reglas que se pueden comprobar | Rules that can be checked | `reglas-que-se-pueden-comprobar` | `rules-that-can-be-checked` |
| `/documentation/writing-for-agents` | Reglas absolutas y escenarios | Absolute rules and scenarios | `reglas-absolutas-y-escenarios` | `absolute-rules-and-scenarios` |
| `/documentation/writing-for-agents` | Ejemplos, no listas de excepciones | Examples, not lists of exceptions | `ejemplos-no-listas-de-excepciones` | `examples-not-lists-of-exceptions` |
| `/documentation/writing-for-agents` | Sin contradicciones | No contradictions | `sin-contradicciones` | `no-contradictions` |
| `/documentation/depth-by-level` | Más contexto no siempre es mejor | More context is not always better | `más-contexto-no-siempre-es-mejor` | `more-context-is-not-always-better` |
| `/documentation/depth-by-level` | Secciones por nivel | Sections by level | `secciones-por-nivel` | `sections-by-level` |
| `/documentation/depth-by-level` | Por dónde empezar | Where to start | `por-dónde-empezar` | `where-to-start` |
| `/documentation/foundations` | Qué documentos escribir | Which documents to write | `qué-documentos-escribir` | `which-documents-to-write` |
| `/documentation/foundations` | Qué lleva cada uno | What goes in each one | `qué-lleva-cada-uno` | `what-goes-in-each-one` |
| `/documentation/foundations` | Plantilla de color | Color template | `plantilla-de-color` | `color-template` |
| `/documentation/components` | Las secciones | The sections | `las-secciones` | `the-sections` |
| `/documentation/components` | La plantilla | The template | `la-plantilla` | `the-template` |
| `/documentation/components` | Qué hace útil cada sección | What makes each section useful | `qué-hace-útil-cada-sección` | `what-makes-each-section-useful` |
| `/documentation/patterns` | Por qué los patrones | Why patterns | `por-qué-los-patrones` | `why-patterns` |
| `/documentation/patterns` | Qué lleva un patrón | What goes in a pattern | `qué-lleva-un-patrón` | `what-goes-in-a-pattern` |
| `/documentation/patterns` | La plantilla | The template | `la-plantilla` | `the-template` |
| `/documentation/patterns` | El patrón en Figma | The pattern in Figma | `el-patrón-en-figma` | `the-pattern-in-figma` |
| `/documentation/content-guidelines` | Por qué documentar el contenido | Why document content | `por-qué-documentar-el-contenido` | `why-document-content` |
| `/documentation/content-guidelines` | Qué documentar | What to document | `qué-documentar` | `what-to-document` |
| `/documentation/content-guidelines` | La plantilla | The template | `la-plantilla` | `the-template` |
| `/documentation/one-source-many-channels` | Los destinos | The destinations | `los-destinos` | `the-destinations` |
| `/documentation/one-source-many-channels` | La carpeta docs como fuente | The docs folder as the source | `la-carpeta-docs-como-fuente` | `the-docs-folder-as-the-source` |
| `/documentation/one-source-many-channels` | Qué va a cada destino | What goes to each destination | `qué-va-a-cada-destino` | `what-goes-to-each-destination` |
| `/documentation/one-source-many-channels` | Generar las guidelines de Figma | Generate the Figma guidelines | `generar-las-guidelines-de-figma` | `generate-the-figma-guidelines` |
| `/documentation/one-source-many-channels` | DESIGN.md, un destino más | DESIGN.md, one more destination | `designmd-un-destino-más` | `designmd-one-more-destination` |
| `/documentation/validate-docs` | Qué se puede comprobar | What can be checked | `qué-se-puede-comprobar` | `what-can-be-checked` |
| `/documentation/validate-docs` | Un script de validación | A validation script | `un-script-de-validación` | `a-validation-script` |
| `/documentation/validate-docs` | Cómo ejecutarlo | How to run it | `cómo-ejecutarlo` | `how-to-run-it` |
| `/documentation/validate-docs` | Revisar las instrucciones para agentes | Review the instructions for agents | `revisar-las-instrucciones-para-agentes` | `review-the-instructions-for-agents` |
| `/documentation/checklist` | El entregable | The deliverable | `el-entregable` | `the-deliverable` |
| `/documentation/checklist` | Pasos | Steps | `pasos` | `steps` |
| `/documentation/checklist` | Criterios para darlo por terminado | Completion criteria | `criterios-para-darlo-por-terminado` | `completion-criteria` |

### 05-design-to-code

| Página | Español | English | Ancla (es) | Anchor (en) |
|---|---|---|---|---|
| `/design-to-code/code-connect` | Qué es | What it is | `qué-es` | `what-it-is` |
| `/design-to-code/code-connect` | Qué recibe el agente | What the agent receives | `qué-recibe-el-agente` | `what-the-agent-receives` |
| `/design-to-code/code-connect` | Interfaz o línea de comandos | UI or command line | `interfaz-o-línea-de-comandos` | `ui-or-command-line` |
| `/design-to-code/code-connect` | Requisitos | Requirements | `requisitos` | `requirements` |
| `/design-to-code/code-connect` | Qué componentes conectar primero | Which components to connect first | `qué-componentes-conectar-primero` | `which-components-to-connect-first` |
| `/design-to-code/mapping-props` | Conectar en Code Connect UI | Connect in Code Connect UI | `conectar-en-code-connect-ui` | `connect-in-code-connect-ui` |
| `/design-to-code/mapping-props` | Mapear con un archivo de plantilla | Map with a template file | `mapear-con-un-archivo-de-plantilla` | `map-with-a-template-file` |
| `/design-to-code/mapping-props` | Muchos componentes con una plantilla | Many components with one template | `muchos-componentes-con-una-plantilla` | `many-components-with-one-template` |
| `/design-to-code/mapping-props` | Cuando los nombres no coinciden | When the names don't match | `cuando-los-nombres-no-coinciden` | `when-the-names-dont-match` |
| `/design-to-code/mcp-instructions` | Qué son | What they are | `qué-son` | `what-they-are` |
| `/design-to-code/mcp-instructions` | Cómo se añaden | How to add them | `cómo-se-añaden` | `how-to-add-them` |
| `/design-to-code/mcp-instructions` | Con archivos de plantilla | With template files | `con-archivos-de-plantilla` | `with-template-files` |
| `/design-to-code/mcp-instructions` | Qué escribir | What to write | `qué-escribir` | `what-to-write` |
| `/design-to-code/mcp-instructions` | De dónde sacarlas | Where to get them | `de-dónde-sacarlas` | `where-to-get-them` |
| `/design-to-code/storybook-mcp` | Dos vías para llegar al agente | Two ways to reach the agent | `dos-vías-para-llegar-al-agente` | `two-ways-to-reach-the-agent` |
| `/design-to-code/storybook-mcp` | El manifiesto de componentes | The component manifest | `el-manifiesto-de-componentes` | `the-component-manifest` |
| `/design-to-code/storybook-mcp` | Las skills | The skills | `las-skills` | `the-skills` |
| `/design-to-code/storybook-mcp` | El servidor MCP | The MCP server | `el-servidor-mcp` | `the-mcp-server` |
| `/design-to-code/storybook-mcp` | Un Storybook publicado | A published Storybook | `un-storybook-publicado` | `a-published-storybook` |
| `/design-to-code/storybook-mcp` | Figma y Storybook juntos | Figma and Storybook together | `figma-y-storybook-juntos` | `figma-and-storybook-together` |
| `/design-to-code/jsdoc` | JSDoc y TypeScript | JSDoc and TypeScript | `jsdoc-y-typescript` | `jsdoc-and-typescript` |
| `/design-to-code/jsdoc` | El resumen del componente | The component summary | `el-resumen-del-componente` | `the-component-summary` |
| `/design-to-code/jsdoc` | La descripción de cada prop | The description of each prop | `la-descripción-de-cada-prop` | `the-description-of-each-prop` |
| `/design-to-code/jsdoc` | Historias que explican el porqué | Stories that explain why | `historias-que-explican-el-porqué` | `stories-that-explain-why` |
| `/design-to-code/jsdoc` | Qué excluir del manifiesto | What to exclude from the manifest | `qué-excluir-del-manifiesto` | `what-to-exclude-from-the-manifest` |
| `/design-to-code/checklist` | El entregable | The deliverable | `el-entregable` | `the-deliverable` |
| `/design-to-code/checklist` | Pasos | Steps | `pasos` | `steps` |
| `/design-to-code/checklist` | Criterios para darlo por terminado | Completion criteria | `criterios-para-darlo-por-terminado` | `completion-criteria` |

### 06-agent-layer

| Página | Español | English | Ancla (es) | Anchor (en) |
|---|---|---|---|---|
| `/agent-layer/progressive-disclosure` | El contexto es un recurso limitado | Context is a limited resource | `el-contexto-es-un-recurso-limitado` | `context-is-a-limited-resource` |
| `/agent-layer/progressive-disclosure` | Tres momentos de carga | Three loading moments | `tres-momentos-de-carga` | `three-loading-moments` |
| `/agent-layer/progressive-disclosure` | Las piezas de la capa de agente | The pieces of the agent layer | `las-piezas-de-la-capa-de-agente` | `the-pieces-of-the-agent-layer` |
| `/agent-layer/claude-md` | CLAUDE.md | CLAUDE.md | `claudemd` | `claudemd` |
| `/agent-layer/claude-md` | AGENTS.md | AGENTS.md | `agentsmd` | `agentsmd` |
| `/agent-layer/claude-md` | Un archivo para todos los agentes | One file for every agent | `un-archivo-para-todos-los-agentes` | `one-file-for-every-agent` |
| `/agent-layer/claude-md` | Qué escribir y qué no | What to write and what to leave out | `qué-escribir-y-qué-no` | `what-to-write-and-what-to-leave-out` |
| `/agent-layer/claude-md` | La plantilla | The template | `la-plantilla` | `the-template` |
| `/agent-layer/claude-md` | Reglas por ruta | Rules by path | `reglas-por-ruta` | `rules-by-path` |
| `/agent-layer/claude-md` | Revisar las instrucciones | Review the instructions | `revisar-las-instrucciones` | `review-the-instructions` |
| `/agent-layer/skills` | Qué es una skill | What a skill is | `qué-es-una-skill` | `what-a-skill-is` |
| `/agent-layer/skills` | Cómo se escribe | How to write one | `cómo-se-escribe` | `how-to-write-one` |
| `/agent-layer/skills` | Las skills de Figma | The Figma skills | `las-skills-de-figma` | `the-figma-skills` |
| `/agent-layer/skills` | Skills en el agente de Figma | Skills in the Figma agent | `skills-en-el-agente-de-figma` | `skills-in-the-figma-agent` |
| `/agent-layer/skills` | Skill para crear interfaces | A skill for building interfaces | `skill-para-crear-interfaces` | `a-skill-for-building-interfaces` |
| `/agent-layer/skills` | Skill para revisar interfaces | A skill for reviewing interfaces | `skill-para-revisar-interfaces` | `a-skill-for-reviewing-interfaces` |
| `/agent-layer/mcp-servers` | Qué es MCP | What MCP is | `qué-es-mcp` | `what-mcp-is` |
| `/agent-layer/mcp-servers` | El servidor de Figma | The Figma server | `el-servidor-de-figma` | `the-figma-server` |
| `/agent-layer/mcp-servers` | El servidor de Storybook | The Storybook server | `el-servidor-de-storybook` | `the-storybook-server` |
| `/agent-layer/mcp-servers` | Compartir la configuración con el equipo | Share the configuration with the team | `compartir-la-configuración-con-el-equipo` | `share-the-configuration-with-the-team` |
| `/agent-layer/claude-design` | Claude Design dentro de Claude | Claude Design inside Claude | `claude-design-dentro-de-claude` | `claude-design-inside-claude` |
| `/agent-layer/claude-design` | El sistema de diseño como artifact | The design system as an artifact | `el-sistema-de-diseño-como-artifact` | `the-design-system-as-an-artifact` |
| `/agent-layer/claude-design` | Por qué el sistema va primero | Why the system comes first | `por-qué-el-sistema-va-primero` | `why-the-system-comes-first` |
| `/agent-layer/claude-design` | Cómo se crea el sistema | How to create the system | `cómo-se-crea-el-sistema` | `how-to-create-the-system` |
| `/agent-layer/claude-design` | Publicarlo con /design-sync | Publish it with /design-sync | `publicarlo-con-design-sync` | `publish-it-with-design-sync` |
| `/agent-layer/claude-design` | Qué vimos al publicar el nuestro | What we saw when we published ours | `qué-vimos-al-publicar-el-nuestro` | `what-we-saw-when-we-published-ours` |
| `/agent-layer/claude-design` | Comprobarlo con un diseño de prueba | Check it with a test design | `comprobarlo-con-un-diseño-de-prueba` | `check-it-with-a-test-design` |
| `/agent-layer/claude-design` | Mantenerlo al día | Keep it up to date | `mantenerlo-al-día` | `keep-it-up-to-date` |
| `/agent-layer/claude-design` | Si tu sistema viene de la web independiente | If your system comes from the standalone web app | `si-tu-sistema-viene-de-la-web-independiente` | `if-your-system-comes-from-the-standalone-web-app` |
| `/agent-layer/claude-projects` | Qué es un Project | What a Project is | `qué-es-un-project` | `what-a-project-is` |
| `/agent-layer/claude-projects` | Qué subir | What to upload | `qué-subir` | `what-to-upload` |
| `/agent-layer/claude-projects` | Las instrucciones | The instructions | `las-instrucciones` | `the-instructions` |
| `/agent-layer/claude-projects` | Límites | Limits | `límites` | `limits` |
| `/agent-layer/checklist` | El entregable | The deliverable | `el-entregable` | `the-deliverable` |
| `/agent-layer/checklist` | Pasos | Steps | `pasos` | `steps` |
| `/agent-layer/checklist` | Una primera prueba | A first test | `una-primera-prueba` | `a-first-test` |
| `/agent-layer/checklist` | Criterios para darlo por terminado | Completion criteria | `criterios-para-darlo-por-terminado` | `completion-criteria` |

### 07-evaluation

| Página | Español | English | Ancla (es) | Anchor (en) |
|---|---|---|---|---|
| `/evaluation/why-evaluate` | Sin medición, todo parece funcionar | Without measurement, everything seems to work | `sin-medición-todo-parece-funcionar` | `without-measurement-everything-seems-to-work` |
| `/evaluation/why-evaluate` | El vocabulario de una evaluación | The vocabulary of an evaluation | `el-vocabulario-de-una-evaluación` | `the-vocabulary-of-an-evaluation` |
| `/evaluation/why-evaluate` | Dos tipos de evaluación | Two types of evaluation | `dos-tipos-de-evaluación` | `two-types-of-evaluation` |
| `/evaluation/why-evaluate` | Con el sistema y sin él | With and without the system | `con-el-sistema-y-sin-él` | `with-and-without-the-system` |
| `/evaluation/why-evaluate` | Cuándo evaluar | When to evaluate | `cuándo-evaluar` | `when-to-evaluate` |
| `/evaluation/design-evals` | Empezar con pocas tareas reales | Start with a few real tasks | `empezar-con-pocas-tareas-reales` | `start-with-a-few-real-tasks` |
| `/evaluation/design-evals` | Qué tareas incluir | Which tasks to include | `qué-tareas-incluir` | `which-tasks-to-include` |
| `/evaluation/design-evals` | Las tareas trampa | Trap tasks | `las-tareas-trampa` | `trap-tasks` |
| `/evaluation/design-evals` | Varios intentos por tarea | Several trials per task | `varios-intentos-por-tarea` | `several-trials-per-task` |
| `/evaluation/design-evals` | La comparación sin el sistema | The comparison without the system | `la-comparación-sin-el-sistema` | `the-comparison-without-the-system` |
| `/evaluation/design-evals` | El registro | The log | `el-registro` | `the-log` |
| `/evaluation/design-evals` | Una acción por fallo | One action per failure | `una-acción-por-fallo` | `one-action-per-failure` |
| `/evaluation/design-evals` | Nuestra primera tanda | Our first round | `nuestra-primera-tanda` | `our-first-round` |
| `/evaluation/rubric` | Tres tipos de evaluador | Three types of grader | `tres-tipos-de-evaluador` | `three-types-of-grader` |
| `/evaluation/rubric` | La rúbrica | The rubric | `la-rúbrica` | `the-rubric` |
| `/evaluation/rubric` | Lo que puntúa un script | What a script scores | `lo-que-puntúa-un-script` | `what-a-script-scores` |
| `/evaluation/rubric` | Lo que puntúa un modelo o una persona | What a model or a person scores | `lo-que-puntúa-un-modelo-o-una-persona` | `what-a-model-or-a-person-scores` |
| `/evaluation/contributing` | El proceso | The process | `el-proceso` | `the-process` |
| `/evaluation/contributing` | Definition of Done | Definition of Done | `definition-of-done` | `definition-of-done` |
| `/evaluation/contributing` | Retirar un componente | Retire a component | `retirar-un-componente` | `retire-a-component` |
| `/evaluation/contributing` | Roles | Roles | `roles` | `roles` |
| `/evaluation/changelog` | Versionado semántico | Semantic versioning | `versionado-semántico` | `semantic-versioning` |
| `/evaluation/changelog` | Qué rompe a un agente | What breaks an agent | `qué-rompe-a-un-agente` | `what-breaks-an-agent` |
| `/evaluation/changelog` | El changelog | The changelog | `el-changelog` | `the-changelog` |
| `/evaluation/changelog` | Publicar en todos los destinos | Publish to every destination | `publicar-en-todos-los-destinos` | `publish-to-every-destination` |
| `/evaluation/checklist` | El entregable | The deliverable | `el-entregable` | `the-deliverable` |
| `/evaluation/checklist` | Pasos | Steps | `pasos` | `steps` |
| `/evaluation/checklist` | Criterios para darlo por terminado | Completion criteria | `criterios-para-darlo-por-terminado` | `completion-criteria` |
| `/evaluation/checklist` | Ampliar el sistema | Expand the system | `ampliar-el-sistema` | `expand-the-system` |

### 98-templates

| Página | Español | English | Ancla (es) | Anchor (en) |
|---|---|---|---|---|
| `/templates/templates` | Por fase | By phase | `por-fase` | `by-phase` |
| `/templates/templates` | La estructura completa del repositorio | The full repository structure | `la-estructura-completa-del-repositorio` | `the-full-repository-structure` |

### 99-resources

| Página | Español | English | Ancla (es) | Anchor (en) |
|---|---|---|---|---|
| `/resources/sources` | Figma | Figma | `figma` | `figma` |
| `/resources/sources` | Claude y Anthropic | Claude and Anthropic | `claude-y-anthropic` | `claude-and-anthropic` |
| `/resources/sources` | Storybook | Storybook | `storybook` | `storybook` |
| `/resources/sources` | Tokens de diseño | Design tokens | `tokens-de-diseño` | `design-tokens` |
| `/resources/sources` | Estándares y metodología | Standards and methodology | `estándares-y-metodología` | `standards-and-methodology` |
| `/resources/sources` | DesignToken101 | DesignToken101 | `designtoken101` | `designtoken101` |
| `/resources/glossary` | Términos | Terms | `términos` | `terms` |
