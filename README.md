# dgonmej-ui

Librería de componentes web inspirada en Apple, hecha con [Lit](https://lit.dev).
Son elementos HTML nativos (Web Components), así que funcionan igual en Angular, Astro,
React, Vue o HTML plano, sin envoltorios por framework.

- **28 componentes** de formularios, avisos, navegación, estructura y medios.
- **Personalizable con tokens CSS** (`--ui-*`): color de acento, redondez, tipografía,
  sombras y movimiento, sin tocar la librería.
- **Modo claro y oscuro** según el sistema o forzado con `data-theme`.
- **Accesibilidad de serie**: semántica nativa, teclado, foco visible, contraste AA y
  respeto por `prefers-reduced-motion`.
- **Formularios nativos**: los controles participan en `<form>` (`FormData`, `form.reset()`).
- **Demo y playground** para ver cada componente y probar sus opciones en vivo.

## Componentes

| Grupo | Componentes |
|---|---|
| Base | `button`, `badge`, `avatar`, `icon` |
| Formularios | `text-field`, `textarea`, `markdown-field`, `select`, `switch`, `checkbox`, `radio-group`, `segmented-control` |
| Avisos y capas | `dialog`, `sheet`, `toast`, `cookie-notice`, `progress`, `spinner`, `menu` |
| Estructura | `card`, `list`, `table`, `carousel`, `timeline` |
| Navegación | `nav-bar`, `tab-bar` |
| Medios y preferencias | `audio-player`, `theme-toggle` |

Cada etiqueta lleva el prefijo `dgonmej-ui-` (por ejemplo `<dgonmej-ui-switch>`). La API de
cada componente (propiedades, eventos `ui-*` y partes `::part()`) está documentada en el
comentario de su clase, en `src/components/<nombre>/`.

## Demo y playground

En línea en **[ui.dgonmej.com](https://ui.dgonmej.com/)** (demo) y
**[ui.dgonmej.com/playground.html](https://ui.dgonmej.com/playground.html)** (playground). En local:

```bash
npm install
npm run dev
```

- **`/demo/`**: galería de todos los componentes con vista previa en vivo y ejemplos completos
  (formulario, navegación móvil, reproductor y línea temporal).
- **`/demo/playground.html`**: cambia las opciones de cada componente en vivo, prueba el color
  de acento y la redondez global, y copia el HTML, JS y CSS resultantes.

La configuración de nginx (ya con el certificado de Certbot) y sus cabeceras de seguridad están en `deploy/`. Es una copia: si cambia en el servidor, se actualiza aquí.

## Documentación

Una página por componente, en español y en inglés, con ejemplos en vivo, la API completa
(propiedades, eventos, slots y partes) y notas de accesibilidad: **[ui.dgonmej.com/componentes/](https://ui.dgonmej.com/componentes/)**
(**[en inglés](https://ui.dgonmej.com/en/components/)**). Está hecha con Astro en `site/`:

- La API se lee del propio código del componente (`static properties`, constructor y las líneas
  «Evento(s):» y «Parts:» del comentario de la clase); las descripciones van a mano en
  `site/data/components/<nombre>.js`. Si falta describir una propiedad, un evento o una parte, la
  compilación falla.
- Para documentar un componente nuevo: crea su archivo en `site/data/components/` y añádelo a
  `documented` en `site/data/catalog.js`.

```bash
npm run dev:docs     # documentación en local (http://localhost:4340/componentes/)
npm run build:site   # demo, playground y documentación juntos en dist-demo
```

## Instalación

Desde npm:

```bash
npm install dgonmej-ui
```

Lit se instala como dependencia y no va dentro del paquete, así que si tu aplicación también usa
Lit se comparte la misma copia. La librería se distribuye como módulo ES con `import 'lit'`, por lo
que necesita un empaquetador (Vite, Astro, webpack...) o una CDN que resuelva las dependencias:

```html
<link rel="stylesheet" href="https://esm.sh/dgonmej-ui@0.1/tokens.css" />
<script type="module" src="https://esm.sh/dgonmej-ui@0.1"></script>
```

También se puede instalar directamente desde GitHub (se compila al instalar):

```bash
npm install github:dgonmej/dgonmej-ui
```

Después, una sola vez en tu aplicación:

```js
import 'dgonmej-ui';             // registra todos los componentes
import 'dgonmej-ui/tokens.css';  // tokens de diseño (colores, radios, tipografía...)
```

```html
<dgonmej-ui-button variant="primary">Guardar cambios</dgonmej-ui-button>
```

Los datos complejos (arrays y objetos) se pasan como **propiedades JS**, no como atributos,
porque los atributos HTML siempre son texto:

```html
<dgonmej-ui-list id="clientes"></dgonmej-ui-list>
<script type="module">
  document.getElementById('clientes').items = [
    { id: 1, label: 'Cliente A', description: 'Activo' },
  ];
</script>
```

## Uso en Astro

Astro entiende los Web Components de forma nativa:

```astro
---
import 'dgonmej-ui';
import 'dgonmej-ui/tokens.css';
---
<dgonmej-ui-button variant="primary">Guardar</dgonmej-ui-button>
```

## Uso en Angular

```ts
// main.ts
import 'dgonmej-ui';
```

```ts
// en el componente (standalone) o módulo que use las etiquetas
import { Component, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';

@Component({
  standalone: true,
  schemas: [CUSTOM_ELEMENTS_SCHEMA], // Angular no valida etiquetas que no son suyas
  // ...
})
export class ClientesComponent {}
```

```css
/* styles.css */
@import 'dgonmej-ui/tokens.css';
```

Angular enlaza propiedades con `[prop]` y escucha eventos con `(evento)`. Los eventos son
`CustomEvent`, así que los datos van en `$event.detail`:

```html
<dgonmej-ui-list [items]="clientes" (ui-select)="onSelect($event.detail)"></dgonmej-ui-list>
<dgonmej-ui-table [columns]="columnas" [rows]="filas"></dgonmej-ui-table>
```

## Personalizar el tema

Sobrescribe cualquier token en tu aplicación, sin tocar la librería:

```css
@import 'dgonmej-ui/tokens.css';

:root {
  --ui-color-primary: #1a7030;          /* color de acento (texto y enlaces) */
  --ui-gradient-primary: linear-gradient(180deg, #1d7a3a, #135c2a); /* rellenos */
  --ui-radius-md: 6px;                  /* tarjetas, campos y menús */
  --ui-radius-control: 999px;           /* botones, badges, switch... (999px = cápsula) */
  --ui-radius-scale: 0.5;               /* radios proporcionales (avatar, spinner) */
}
```

El playground genera este bloque por ti al elegir acento y redondez. El tema oscuro se
aplica según el sistema, o se fuerza con `data-theme="dark"` / `data-theme="light"` en
`<html>`; `<dgonmej-ui-theme-toggle>` lo hace y lo recuerda entre visitas.

## Aviso de cookies

Para webs que no rastrean: `<dgonmej-ui-cookie-notice>` avisa con humor de que no hay nada
que aceptar y enlaza a la política de privacidad. Sale una vez, tras `delay` ms, y el cierre
se guarda en `localStorage` (clave `dgonmej-ui-cookie-notice`). No es un gestor de
consentimiento: si la web usa cookies que lo necesiten, este aviso no basta.

```html
<dgonmej-ui-cookie-notice href="/legal/#privacidad"></dgonmej-ui-cookie-notice>
```

Con `shape="heart"` la galleta tiene forma de corazón y con `shape="vinyl"` es un vinilo que gira mientras
el aviso está abierto y sale al cerrarlo (para webs de música o radio; sus colores salen de los tokens
`--ui-color-vinyl*`). `heading`, `message`, `accept-label` y `link-label` cambian los textos.

## Editor de Markdown

`<dgonmej-ui-markdown-field>` es un área de texto para escribir en Markdown sin conocerlo:

- Un selector de estilo convierte la línea en título o subtítulo (`headings`, por defecto `2 3`).
- Una barra de botones da el formato: negrita, cursiva, enlace, código, listas y cita. Cada botón explica
  lo que hace al pasar el ratón (o al tocarlo en móvil) y se marca si ese formato está aplicado donde
  está el cursor.
- Al pegar desde Word, Google Docs o una web se conserva el formato que permite la barra.
- La pestaña «Vista previa» muestra cómo quedará.
- Atajos: ⌘/Ctrl+B, I y K, y ⌘/Ctrl+Alt+0-6 para los títulos. Pegar una URL sobre texto seleccionado crea
  el enlace, e Intro continúa las listas.

Participa en `<form>` como un textarea.

```html
<dgonmej-ui-markdown-field label="Cuerpo" name="body" tools="heading bold italic link list"></dgonmej-ui-markdown-field>
```

`tools` elige las herramientas y su orden (`heading bold italic link code list ordered quote`); conviene
pedir solo las que entiende la web de destino. Para que la vista previa sea idéntica a la de tu web, pasa
tu propio render (debe devolver HTML ya saneado o una plantilla de Lit) y la tipografía de la web, con
selectores relativos a la vista previa:

```js
field.renderer = (md) => renderMarkdown(md).html;
field.previewStyles = `font-family: var(--ui-font-family); line-height: 1.65; h2 { font-size: 1.25rem; }`;
```

Sin `renderer` usa `markdownToHtml()`, que también se exporta: Markdown básico con todo el texto escapado.
`htmlToMarkdown()` (la conversión al pegar) también se exporta.

## Estructura

```
src/
  tokens/tokens.css      tokens de diseño: color, gradientes, materiales, tipografía,
                         espaciado, radios, sombras y movimiento
  shared/styles.js       estilos comunes (tipografía base, material de vidrio)
  shared/icons.js        iconos de Lucide usados por los componentes
  components/<nombre>/   un componente por carpeta: dgonmej-ui-<nombre>.js
  index.js               registra todos los componentes
demo/                    portada, playground y mockup de teléfono
site/                    documentación (Astro): páginas, datos de cada componente y estilos
```

## Añadir un componente

1. Crea `src/components/<nombre>/dgonmej-ui-<nombre>.js`.
2. Define su API en `static properties` y sus estilos en `static styles`, usando siempre
   `var(--ui-*, fallback)` para respetar los tokens.
3. Regístralo con `customElements.define('dgonmej-ui-<nombre>', Clase)` y expórtalo en
   `src/index.js`.
4. Añádelo a la galería (`demo/demo.js`) y al playground (`demo/playground.js`).
5. Documéntalo: crea `site/data/components/<nombre>.js` y añádelo a `documented` en
   `site/data/catalog.js`.

## Build

```bash
npm run build   # genera dist/dgonmej-ui.js
```

## Seguridad

- Los textos (nombres, títulos, descripciones...) se escapan siempre: no se interpretan como HTML.
- Los atributos con URL (`href` en botón, tarjeta y enlaces de la línea de tiempo, `src` en avatar
  y reproductor, `artwork`) se usan tal cual, igual que en un `<a>` o un `<img>` nativos. Si el valor
  viene de un usuario, valídalo antes en tu aplicación y admite solo `https:` (o `http:` y `mailto:`
  si hace falta): una URL `javascript:` se ejecutaría al pulsar el enlace.
- Los enlaces con `target="_blank"` llevan `rel="noopener noreferrer"`.

## Licencia

[MIT](LICENSE) © Diego González.

Los iconos son de [Lucide](https://lucide.dev) (licencia ISC); ver
[THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).

## Al clonar el repositorio

Activar el hook que comprueba, antes de cada push que cambie `package-lock.json`, que instala bien en Linux (necesita Docker):

```bash
git config core.hooksPath .githooks
```

También se puede lanzar a mano con `npm run comprobar-lock`.
