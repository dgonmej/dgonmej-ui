export default {
  slug: 'markdown-field',
  group: 'forms',
  name: { es: 'Editor de Markdown', en: 'Markdown editor' },
  summary: {
    es: 'Texto largo en Markdown para quien no lo conoce: barra de formato, selector de títulos, atajos, pegado desde Word o Google Docs y pestaña de vista previa. Participa en `<form>` como un textarea.',
    en: 'Long Markdown text for people who don’t know Markdown: format bar, heading picker, shortcuts, paste from Word or Google Docs and a preview tab. It takes part in `<form>` like a textarea.',
  },
  props: {
    label: { es: 'Etiqueta visible.', en: 'Visible label.' },
    name: { es: 'Nombre con el que se envía (el Markdown).', en: 'Name used on submit (the Markdown).' },
    value: { es: 'El texto en Markdown.', en: 'The Markdown text.' },
    placeholder: { es: 'Texto de ejemplo cuando está vacío.', en: 'Example text while empty.' },
    helper: { es: 'Ayuda bajo el campo.', en: 'Helper text below the field.' },
    error: { es: 'Mensaje de error; marca el campo como inválido.', en: 'Error message; marks the field invalid.' },
    rows: { es: 'Líneas visibles al empezar.', en: 'Visible lines to start with.' },
    maxRows: { es: 'Con `autoresize`, máximo de líneas antes del scroll.', en: 'With `autoresize`, max lines before scrolling.' },
    tools: {
      default: "'heading bold italic link code list ordered quote'",
      es: 'Herramientas de la barra y su orden. Pide solo las que entiende la web de destino.',
      en: 'Toolbar tools and their order. Ask only for the ones your target site understands.',
    },
    headings: { es: 'Niveles del selector de títulos (por defecto, título y subtítulo).', en: 'Heading picker levels (title and subtitle by default).' },
    renderer: {
      es: 'Función `(markdown) => HTML` (o plantilla de Lit) para que la vista previa sea igual que tu web. Si devuelve texto, se inserta tal cual: tiene que venir saneado. Por defecto, `markdownToHtml()`, que lo escapa todo.',
      en: 'Function `(markdown) => HTML` (or a Lit template) so the preview matches your site. A returned string is inserted as is: it must be sanitised. Defaults to `markdownToHtml()`, which escapes everything.',
    },
    previewStyles: {
      es: 'CSS de la vista previa con la tipografía de tu web; los selectores son relativos a la vista previa (`h2 { … }`).',
      en: 'Preview CSS with your site’s type; selectors are relative to the preview (`h2 { … }`).',
    },
    mode: { values: ['write', 'preview'], es: 'Pestaña activa: escribir o vista previa.', en: 'Active tab: write or preview.' },
    autoresize: { es: 'Crece con el contenido hasta `max-rows`.', en: 'Grows with the content up to `max-rows`.' },
    required: { es: 'Obligatorio.', en: 'Required.' },
    disabled: { es: 'Desactivado.', en: 'Disabled.' },
  },
  events: {
    'ui-input': { detail: '{ value }', es: 'Con cada cambio del texto (también desde la barra).', en: 'On every text change (from the toolbar too).' },
    'ui-change': { detail: '{ value }', es: 'Al confirmar el valor.', en: 'When the value is committed.' },
    'ui-mode': { detail: '{ mode }', es: 'Al cambiar entre escribir y vista previa.', en: 'When switching between write and preview.' },
  },
  methods: [
    { name: 'focus(options)', es: 'Lleva el foco al texto o, en la vista previa, a las pestañas. Admite las opciones del `focus()` nativo.', en: 'Moves focus to the text or, in the preview, to the tabs. Takes the native `focus()` options.' },
  ],
  parts: {
    field: { es: 'La caja del campo.', en: 'The field box.' },
    toolbar: { es: 'La barra de formato.', en: 'The format bar.' },
    textarea: { es: 'El `<textarea>` nativo.', en: 'The native `<textarea>`.' },
    preview: { es: 'La vista previa.', en: 'The preview.' },
    tooltip: { es: 'La explicación de cada botón.', en: 'Each button’s explanation.' },
  },
  examples: [
    {
      id: 'basico',
      title: { es: 'Escribir sin saber Markdown', en: 'Writing without knowing Markdown' },
      text: {
        es: 'Selecciona texto y pulsa negrita, o prueba ⌘/Ctrl+B. Pega una URL sobre una palabra para enlazarla.',
        en: 'Select text and press bold, or try ⌘/Ctrl+B. Paste a URL over a word to link it.',
      },
      stack: true,
      html: {
        es: `<dgonmej-ui-markdown-field label="Cuerpo" name="body" rows="6" tools="heading bold italic link list quote" value="## Atardecer en Lima

Una sesión **acústica** grabada en directo. Más en [la web](https://dgonmej.com)."></dgonmej-ui-markdown-field>`,
        en: `<dgonmej-ui-markdown-field label="Body" name="body" rows="6" tools="heading bold italic link list quote" value="## Lime sunset

An **acoustic** session recorded live. More on [the website](https://dgonmej.com)."></dgonmej-ui-markdown-field>`,
      },
      code: {
        es: `<dgonmej-ui-markdown-field label="Cuerpo" name="body" rows="6"
  tools="heading bold italic link list quote"></dgonmej-ui-markdown-field>`,
        en: `<dgonmej-ui-markdown-field label="Body" name="body" rows="6"
  tools="heading bold italic link list quote"></dgonmej-ui-markdown-field>`,
      },
      log: true,
    },
    {
      id: 'render',
      title: { es: 'Vista previa como en tu web', en: 'Preview like your site' },
      codeLang: 'js',
      text: {
        es: 'Pasa tu propio render y tu tipografía para que la vista previa sea idéntica a la página publicada. `markdownToHtml()` y `htmlToMarkdown()` también se exportan.',
        en: 'Pass your own renderer and type so the preview is identical to the published page. `markdownToHtml()` and `htmlToMarkdown()` are exported too.',
      },
      code: {
        es: `field.renderer = (md) => renderMarkdown(md).html; // HTML ya saneado
field.previewStyles = \`font-family: var(--ui-font-family); line-height: 1.65; h2 { font-size: 1.25rem; }\`;`,
        en: `field.renderer = (md) => renderMarkdown(md).html; // already sanitised HTML
field.previewStyles = \`font-family: var(--ui-font-family); line-height: 1.65; h2 { font-size: 1.25rem; }\`;`,
      },
    },
  ],
  a11y: {
    es: [
      'La barra se maneja con teclado y cada botón tiene nombre accesible y una explicación al pasar el ratón o al tocarlo.',
      'Los botones se marcan (pulsados) si ese formato está aplicado donde está el cursor.',
      'Atajos: ⌘/Ctrl+B, I y K, y ⌘/Ctrl+Alt+0-6 para los títulos. Intro continúa las listas.',
    ],
    en: [
      'The toolbar is keyboard operable and each button has an accessible name and an explanation on hover or tap.',
      'Buttons show as pressed when that format applies at the cursor.',
      'Shortcuts: ⌘/Ctrl+B, I and K, plus ⌘/Ctrl+Alt+0-6 for headings. Enter continues lists.',
    ],
  },
};
