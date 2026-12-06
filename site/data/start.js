/*
 * Contenido de «Empezar» / «Getting started». Cada sección: título, párrafos (con `código` en línea) y
 * bloques de código. Lo que dice coincide con el README del repositorio.
 */
const install = { lang: 'bash', code: 'npm install dgonmej-ui' };
const imports = {
  lang: 'js',
  es: `import 'dgonmej-ui';             // registra todos los componentes
import 'dgonmej-ui/tokens.css';  // tokens de diseño (colores, radios, tipografía…)`,
  en: `import 'dgonmej-ui';             // registers every component
import 'dgonmej-ui/tokens.css';  // design tokens (colours, radii, type…)`,
};
const cdn = {
  lang: 'html',
  code: `<link rel="stylesheet" href="https://esm.sh/dgonmej-ui@0.1/tokens.css" />
<script type="module" src="https://esm.sh/dgonmej-ui@0.1"></script>`,
};

export default {
  title: { es: 'Empezar', en: 'Get started' },
  description: {
    es: 'Instala dgonmej-ui y usa sus componentes web en HTML, Astro, Angular o React: tokens, modo oscuro, eventos e idioma.',
    en: 'Install dgonmej-ui and use its web components in HTML, Astro, Angular or React: tokens, dark mode, events and language.',
  },
  lead: {
    es: 'dgonmej-ui son elementos HTML nativos hechos con Lit, así que funcionan igual en cualquier framework o sin ninguno. Tres pasos y ya tienes tu primer botón.',
    en: 'dgonmej-ui components are native HTML elements built with Lit, so they work the same in any framework, or none. Three steps and your first button is ready.',
  },
  sections: [
    {
      id: 'instalar',
      title: { es: 'Instalar', en: 'Install' },
      body: {
        es: [
          'Lit se instala como dependencia y no va dentro del paquete: si tu aplicación también usa Lit, se comparte la misma copia. El paquete es un módulo ES, así que necesita un empaquetador (Vite, Astro, webpack…).',
        ],
        en: [
          'Lit is installed as a dependency and isn’t bundled in the package: if your app also uses Lit, the same copy is shared. The package is an ES module, so it needs a bundler (Vite, Astro, webpack…).',
        ],
      },
      code: [install],
      after: {
        es: ['¿Sin empaquetador? Una CDN que resuelva las dependencias, como esm.sh, también sirve:'],
        en: ['No bundler? A CDN that resolves dependencies, such as esm.sh, works too:'],
      },
      codeAfter: [cdn],
    },
    {
      id: 'importar',
      title: { es: 'Importar una vez', en: 'Import once' },
      body: {
        es: ['En el punto de entrada de tu aplicación. A partir de ahí, las etiquetas `dgonmej-ui-*` funcionan en cualquier parte.'],
        en: ['In your app’s entry point. From then on, `dgonmej-ui-*` tags work anywhere.'],
      },
      code: [imports],
    },
    {
      id: 'usar',
      title: { es: 'Usar', en: 'Use' },
      body: {
        es: [
          'Los textos y las opciones simples van en atributos. Los datos complejos (arrays y objetos) van como propiedades JS, porque un atributo HTML siempre es texto.',
          'Los componentes avisan con eventos `ui-*` (`ui-click`, `ui-change`, `ui-select`…). Son `CustomEvent` que suben por el DOM y atraviesan el Shadow DOM; los datos van en `event.detail`.',
        ],
        en: [
          'Text and simple options go in attributes. Complex data (arrays and objects) is set as JS properties, because an HTML attribute is always text.',
          'Components report back with `ui-*` events (`ui-click`, `ui-change`, `ui-select`…). They are `CustomEvent`s that bubble and cross the Shadow DOM; data lives in `event.detail`.',
        ],
      },
      code: [
        {
          lang: 'html',
          es: `<dgonmej-ui-button variant="primary">Guardar cambios</dgonmej-ui-button>

<dgonmej-ui-menu id="acciones" label="Acciones">
  <dgonmej-ui-button slot="trigger" icon label="Más opciones">
    <dgonmej-ui-icon name="ellipsis"></dgonmej-ui-icon>
  </dgonmej-ui-button>
</dgonmej-ui-menu>

<script type="module">
  const menu = document.getElementById('acciones');
  menu.items = [{ value: 'share', label: 'Compartir' }];
  menu.addEventListener('ui-select', (e) => console.log(e.detail.value));
</script>`,
          en: `<dgonmej-ui-button variant="primary">Save changes</dgonmej-ui-button>

<dgonmej-ui-menu id="actions" label="Actions">
  <dgonmej-ui-button slot="trigger" icon label="More options">
    <dgonmej-ui-icon name="ellipsis"></dgonmej-ui-icon>
  </dgonmej-ui-button>
</dgonmej-ui-menu>

<script type="module">
  const menu = document.getElementById('actions');
  menu.items = [{ value: 'share', label: 'Share' }];
  menu.addEventListener('ui-select', (e) => console.log(e.detail.value));
</script>`,
        },
      ],
    },
    {
      id: 'frameworks',
      title: { es: 'En tu framework', en: 'In your framework' },
      body: {
        es: ['Astro entiende los Web Components sin hacer nada. En Angular, añade `CUSTOM_ELEMENTS_SCHEMA` para que no se queje de etiquetas que no son suyas; enlaza propiedades con `[prop]` y escucha eventos con `(evento)`.'],
        en: ['Astro understands web components out of the box. In Angular, add `CUSTOM_ELEMENTS_SCHEMA` so it doesn’t complain about tags it doesn’t own; bind properties with `[prop]` and listen with `(event)`.'],
      },
      code: [
        {
          lang: 'astro',
          caption: 'Astro',
          es: `---
import 'dgonmej-ui';
import 'dgonmej-ui/tokens.css';
---
<dgonmej-ui-button variant="primary">Guardar</dgonmej-ui-button>`,
          en: `---
import 'dgonmej-ui';
import 'dgonmej-ui/tokens.css';
---
<dgonmej-ui-button variant="primary">Save</dgonmej-ui-button>`,
        },
        {
          lang: 'ts',
          caption: 'Angular',
          code: `import { Component, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import 'dgonmej-ui';

@Component({
  standalone: true,
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  template: \`<dgonmej-ui-list [items]="clients" (ui-select)="onSelect($event.detail)"></dgonmej-ui-list>\`,
})
export class ClientsComponent {}`,
        },
      ],
    },
    {
      id: 'tema',
      title: { es: 'Tema y modo oscuro', en: 'Theme and dark mode' },
      body: {
        es: [
          'Todo lo visual sale de tokens CSS `--ui-*`: color de acento, redondez, tipografía, sombras y movimiento. Sobrescríbelos en tu aplicación, sin tocar la librería. El playground genera este bloque por ti.',
          'El modo oscuro sigue al sistema, o se fuerza con `data-theme="dark"` o `data-theme="light"` en `<html>`. `<dgonmej-ui-theme-toggle>` lo hace y lo recuerda entre visitas.',
        ],
        en: [
          'Every visual value comes from `--ui-*` CSS tokens: accent colour, roundness, type, shadows and motion. Override them in your app without touching the library. The playground writes this block for you.',
          'Dark mode follows the system, or is forced with `data-theme="dark"` or `data-theme="light"` on `<html>`. `<dgonmej-ui-theme-toggle>` does it and remembers the choice.',
        ],
      },
      code: [
        {
          lang: 'css',
          es: `:root {
  --ui-color-primary: #1a7030;     /* acento (texto y enlaces) */
  --ui-gradient-primary: linear-gradient(180deg, #1d7a3a, #135c2a); /* rellenos */
  --ui-radius-md: 6px;             /* tarjetas, campos y menús */
  --ui-radius-control: 999px;      /* botones, badges, switch… (999px = cápsula) */
}`,
          en: `:root {
  --ui-color-primary: #1a7030;     /* accent (text and links) */
  --ui-gradient-primary: linear-gradient(180deg, #1d7a3a, #135c2a); /* fills */
  --ui-radius-md: 6px;             /* cards, fields and menus */
  --ui-radius-control: 999px;      /* buttons, badges, switch… (999px = capsule) */
}`,
        },
      ],
    },
    {
      id: 'personalizar',
      title: { es: 'Retocar una pieza', en: 'Styling a single piece' },
      body: {
        es: ['Si un token no basta, cada componente expone sus piezas con `::part()`. Las tienes en la tabla «Partes CSS» de su página.'],
        en: ['When a token isn’t enough, each component exposes its pieces with `::part()`. They’re listed in the “CSS parts” table on its page.'],
      },
      code: [{ lang: 'css', code: `dgonmej-ui-button.cta::part(control) {\n  letter-spacing: 0.02em;\n}` }],
    },
    {
      id: 'idioma',
      title: { es: 'Idioma', en: 'Language' },
      body: {
        es: [
          'Los textos internos de los componentes (nombres accesibles, «Reintentar», «Ver contraseña»…) vienen en español y en inglés. Se elige con el atributo `lang` más cercano, o el de `<html>`; si no es ninguno de los dos, en español.',
        ],
        en: [
          'Built-in component text (accessible names, “Retry”, “Show password”…) ships in Spanish and English. It’s picked from the nearest `lang` attribute, or the one on `<html>`; anything else falls back to Spanish.',
        ],
      },
      code: [{ lang: 'html', code: `<html lang="en">\n  …\n  <dgonmej-ui-text-field label="Password" type="password"></dgonmej-ui-text-field>` }],
    },
  ],
};
