# ds4agents: Estado

Qué sigue abierto. **Corto a propósito**: se carga al empezar cada sesión. El detalle de lo hecho va en `docs/historial.md`.

Última actualización: 2026-12-29, G49 y G50: la guía, también en inglés, con selector de idioma, en la rama `feat/en`, sin publicar. Antes, el mismo día, G48: primera `/design-sync` con el flujo nuevo, hecha por Oscar en designtokens101 y recogida en el capítulo 6. Antes, el mismo día, G43 a G47: la guía, revisada contra la documentación oficial (Claude Design, guidelines de Figma, Storybook 11, evaluaciones con línea de base y `DESIGN.md`). Antes, 2026-11-19, G42 terminada: pie copiado de designtokens101 (V69), excepción temporal cerrada, contacto por los issues de GitHub y sin preguntar a Vercel. Antes, el mismo día, G42: medición de visitas con Vercel Web Analytics y Search Console, `/privacy` y enlace en el pie. Antes, 2026-11-02, TokensDS publicado como 1.3.0 y `components.md` subido a las guidelines (Oscar). Antes, el mismo día, G41: cierre de lo abierto (CodePreview `stable`, G39, `check-ui.sh`). Antes, el mismo día, G40: fase 7 terminada y, con ella, G22; hallazgos principales de la primera tanda de evaluaciones en el capítulo 7. Antes, 2026-11-01: G39 (serie de Figma para su agente) y fase 6 terminada (G38).

## Plan general

| Paso | Frente | Qué | Estado |
|---|---|---|---|
| 1 | Desarrollo | Clon, limpieza y estructura | Hecho (2026-10-20) |
| 2 | Contenido | Validar el tono y el formato de la página modelo | Hecho (2026-10-20): tono aprobado; enfoque de guía (G10) |
| 3 | Contenido | Escribir las páginas a partir de `docs/guia-fuente.md` | Hecho (2026-10-20): 53 páginas, con listas de comprobación (G14); revisión de Oscar pendiente |
| 4 | Diseño | Marca definitiva e ilustración de portada (G16) | Hecho (2026-10-20) |
| 5 | Desarrollo | Despliegue en Vercel y dominio `ds4agents.com` (G17) | Hecho (2026-10-21) |
| 6 | Diseño y desarrollo | Aplicar la guía al propio sistema (G22), en designtokens101 | Hecho (2026-11-02): fases 1 a 7 (G40) |
| 7 | Desarrollo | Medición de visitas (G42) | Hecho (2026-11-19): activa en producción en los dos sitios; pie copiado de designtokens101 (V69) |
| 8 | Contenido | Revisión contra la documentación oficial (G43 a G47) | Hecho (2026-12-29): 53 páginas revisadas; quedan las pruebas con el piloto |
| 9 | Contenido y desarrollo | Inglés (G49, G50): 53 páginas, rutas `/en` y selector de idioma | Hecho (2026-12-29) en la rama `feat/en`; falta que Oscar la revise y la fusione |

## Pendiente

Todo está decidido. Lo que queda necesita a Oscar o tiene fecha.

**Para Oscar**
- **Inglés (G49, G50):** leer la versión inglesa en una *preview* de Vercel y fusionar `feat/en`. Al publicarla, enviar el sitemap en Search Console.
- **Dudas del original:** decidir las frases ambiguas o posibles errores que salieron al traducir (tabla de `docs/traduccion-en.md`). La primera, `npm run validate:docs` en la plantilla de `AGENTS.md`: la guía llama a ese comando `docs:check`. Lo que se corrija, en los dos idiomas.
- **Search Console (G42):** comprobar que la propiedad de dominio `ds4agents.com` está verificada (el TXT ya existe).
- **Iconos (G16):** `icon.svg`, `favicon.ico` y `apple-icon.png` siguen siendo la marca anterior, y el emoticon del que salían (228:6907) ya no existe en Figma. Hace falta un marco de icono en la sección de la marca (298:6831), con contraste también sobre una pestaña oscura del navegador. Con el marco, se exportan los tres archivos y se actualiza G19.
- **Revisión:** leer las páginas en el navegador. Criterio propio marcado como recomendación: rúbrica, scorecard, extensiones por nivel, categorías funcionales, estructura de páginas, plantillas y scripts.

**Pruebas con el piloto (G43 a G46), en designtokens101**
- **Diseño de prueba con el flujo nuevo (Oscar):** en un chat nuevo de Claude, con DesignToken101, repetir la página de lección y comprobar `Takeaways` y que no dibuje el menú, la cabecera ni el pie. Después, actualizar "Comprobarlo con un diseño de prueba" en `/agent-layer/claude-design`.
- **Guidelines por MCP:** subir las de TokensDS con el servidor MCP de Figma, revisarlas y publicar (Oscar). Después, quitar de `/documentation/one-source-many-channels` la frase "Todavía no hemos probado esta subida".
- **Línea de base:** en la próxima tanda de evaluaciones.

**Con fecha**
- **Fuentes que caducan pronto:** sistemas de diseño en Claude (beta), guidelines de Figma (beta), Projects (versión nueva en beta), Storybook 11 y `DESIGN.md` (alfa). Por llegar, sin documentar en la guía: las fuentes de código en librerías de Figma (beta cerrada). Revisar sus páginas y su `lastReviewed` en cada repaso.

**Sin verificar (la guía no lo afirma)**
- Figma: si los ejemplos de la librería llegan por el servidor MCP (las guidelines, no: solo se gestionan, según la ayuda); si un ejemplo oculto al publicar sigue contando; si Figma exporta `$deprecated`; qué pasa con las instancias de un componente oculto al publicar; por qué el mapa de un marco devuelve iconos sueltos de componentes no conectados; si el agente de Figma elige una skill por su descripción.
- Vercel (G42): en qué categoría de su DPA entran los datos de Web Analytics, cuánto tiempo los conserva y cómo calcula el hash con el que reconoce a quien visita la web. Oscar no se lo preguntará, y `/privacy` no lo afirma.
- Figma: si Code Connect está en Education (la ayuda dice que sí; la documentación para desarrolladores no lo nombra).
- `DESIGN.md`: qué herramientas lo leen.
- Las pruebas con el servidor MCP remoto (capítulos 2 y 3, 2026-10-21) son de un archivo: repetirlas si cambia el servidor.
