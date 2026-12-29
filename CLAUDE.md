# ds4agents

Guía web abierta (G10) que reúne nuestra investigación sobre cómo documentar un sistema de diseño de Figma y conectarlo con agentes de IA (Claude Code, Claude Design, MCP) para que usen sus componentes, tokens y reglas. No es un curso: se escribe como documentación que compartimos con la comunidad (`content/README.md`). Es un clon técnico de DesignToken101 (https://designtokens101.com): mismo stack, mismo sistema de diseño y mismos componentes. Autor: Oscar Carballido.

Los documentos de `docs/` son la fuente de verdad compartida entre las sesiones de contenido, diseño y desarrollo. Escribe siempre en español.

## Lee primero

@docs/decisiones.md
@docs/estado.md

Lee bajo demanda, cuando el trabajo lo pida:
- `docs/historial.md`: detalle de lo hecho en cada frente.
- `docs/sistema/`: especificación del sistema de diseño **heredada de designtokens101** (tokens, componentes, entrega de diseño, paso a código). Los códigos de decisión que aparecen ahí (V12, D17, S27…) y en los comentarios del código son los de designtokens101.
- `docs/sistema/libreria/`: la documentación del sistema (componentes, fundamentos, patrones, reglas y contenido), copia literal del `docs/` de designtokens101 (G35). No se edita aquí: un cambio se hace primero en designtokens101 y se copia. Como las copias son literales, sus rutas `docs/…` corresponden aquí a `docs/sistema/libreria/…` (por ejemplo, `docs/components/callout.md` → `docs/sistema/libreria/components/callout.md`). La voz y el tono de ds4agents están en `content/README.md`.
- `docs/guia-fuente.md`: índice de la guía extendida de la que sale el contenido, con el reparto por capítulo.
- `content/README.md`: convenciones de las páginas MDX.

## Excepciones a la librería

- **Takeaways (G15):** usa el icono `BookOpenText` de lucide-react, no `li:graduation-cap`. Figma y `docs/sistema/libreria/components/takeaways.md` muestran el birrete; en ds4agents manda esta excepción.
- **Cierre de cada página:** se llama "En resumen", no "Lo que te llevas" (`takeaways.md`).
- **LanguageSwitcher (G50):** existe solo en ds4agents. `docs/sistema/componentes-v1.md` lo da por retirado (§4.4) y describe la cabecera sin él (§4.7); aquí la cabecera y el panel móvil lo llevan antes de `ThemeToggle`.
- **Textos y rutas de ejemplo:** los de los documentos de la librería son de designtokens101 (por ejemplo, "Empezar el curso" o `/start-here/what-is-designtoken101` en `button.md`). En ds4agents se usan los suyos.
- **Página de lección (`patterns/lesson-page.md`):**
  - En ds4agents, el capítulo 98 es Plantillas; no hay `content/es/98-tools/`.
  - `ColorScale` no existe en ds4agents (G06).
  - No hay variante "Ejercicio" ni vocabulario de curso (G10).
  - La página de ds4agents no es una lección (G10): para su estructura mandan `content/README.md`, la lista de comprobación de cada capítulo (G14) y el cierre "En resumen".

## Reglas de trabajo

- **No improvises sobre la especificación.** Si algo falta o se contradice, plantea las opciones a Oscar y espera su decisión.
- **Quien decide, escribe:** en el mismo commit, la decisión en `docs/decisiones.md` y el documento afectado. Numeración de ds4agents: `G01`, `G02`…
- **Sistema de diseño compartido (G02):** no cambies tokens, estilos ni componentes heredados por tu cuenta. Un cambio en el sistema se hace primero en designtokens101 y se copia aquí.
- **Al terminar un bloque de trabajo**, añade el detalle a `docs/historial.md` y deja en `docs/estado.md` solo lo que sigue abierto.
- **Verifica antes de afirmar:** cada afirmación sobre una herramienta (Figma, Claude, Storybook, DTCG) enlaza a su documentación oficial. Lo no verificado no se publica. Separa lo que dice la fuente de la recomendación de ds4agents (`<Callout variant="recommendation">`).
- **Solo tokens:** ningún color, espacio, radio, grosor ni tamaño escrito a mano en los componentes. Todo sale de las variables `--t101-*` (prefijo heredado, G03).
- **Accesibilidad (WCAG 2.2 AA):** foco visible con `:focus-visible`, objetivos de 24 × 24 px como mínimo, sin scroll horizontal de página a 320 px.

## Estructura del repositorio

- `content/es/NN-seccion/NN-pagina.mdx`: páginas de la guía, una carpeta por capítulo. El español es la fuente; la traducción al inglés va en `content/en/` (G49, `docs/traduccion-en.md`).
- `docs/`: documentos compartidos.
- `tools/`: comprobación del contenido compilado (`npm run build && npm run check:content`), comparación del inglés con el español (`npm run check:translation`), comprobación de tokens (`npm run check:tokens`), normalización de la exportación de Figma (`figma-to-dtcg.mjs`) y scripts de escalas y contraste del sistema (`python3 tools/scales.py`, `python3 tools/semantic.py`).
- `tests/`: `npm test` comprueba la estructura del contenido (frontmatter y `meta.json`).
- `src/`: la aplicación Next.js. `app/[locale]/[section]/[lesson]/page.tsx` carga las lecciones; `i18n/routing.ts` y `proxy.ts`, los idiomas (español sin prefijo, inglés en `/en`, G50). Los enlaces internos usan `Link` de `@/i18n/navigation`; `lib/content.ts` lee `content/`; `mdx-components.tsx`, los componentes del MDX.
- `messages/es.json` y `messages/en.json`: textos de la interfaz (next-intl), con las mismas claves.
- `tokens/`: el sistema de tokens de designtokens101. `src/styles/tokens.css` y `src/styles/theme.css` son **generados**: `npm run tokens` y después `npm run check:tokens`.

## Stack

Next.js (App Router), TypeScript, Tailwind CSS v4, next-intl, `@next/mdx`, Terrazzo, despliegue en Vercel.
