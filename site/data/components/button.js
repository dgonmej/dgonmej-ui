export default {
  slug: 'button',
  group: 'base',
  name: { es: 'Botón', en: 'Button' },
  summary: {
    es: 'La acción principal de cada pantalla. Cinco variantes, tres tamaños, solo icono y ancho completo; también hace de enlace.',
    en: 'The main action on every screen. Five variants, three sizes, icon-only and full width; it can also be a link.',
  },
  props: {
    variant: {
      values: ['primary', 'secondary', 'danger', 'ghost', 'glass'],
      es: 'Estilo. primary y danger llevan relleno con degradado; secondary, tintado; ghost, solo texto; glass, material translúcido para controles que flotan sobre contenido.',
      en: 'Style. primary and danger have a gradient fill; secondary is tinted; ghost is text only; glass is a translucent material for controls floating over content.',
    },
    disabled: { es: 'Desactiva el botón: no se puede pulsar ni enfocar con el tabulador.', en: 'Disables the button: it can’t be pressed or reached with Tab.' },
    icon: {
      es: 'Botón circular para un solo icono. Dale siempre un `label`, que es lo que lee el lector de pantalla.',
      en: 'Round button for a single icon. Always give it a `label`, which is what screen readers announce.',
    },
    label: { es: 'Nombre accesible (aria-label). Imprescindible con `icon`.', en: 'Accessible name (aria-label). Required with `icon`.' },
    size: {
      values: ['small', 'medium', 'large'],
      es: 'Altura: small (32 px, para zonas densas con puntero), medium (44 px, el mínimo táctil) y large (52 px).',
      en: 'Height: small (32 px, for dense pointer areas), medium (44 px, the touch minimum) and large (52 px).',
    },
    block: { es: 'Ocupa todo el ancho disponible.', en: 'Takes the full available width.' },
    href: {
      es: 'Convierte el botón en enlace (pinta un `<a>`). Con `disabled` el enlace queda inactivo. Sigue emitiendo `ui-click`.',
      en: 'Turns the button into a link (renders an `<a>`). With `disabled` the link is inert. It still fires `ui-click`.',
    },
    target: { es: 'Destino del enlace, como en `<a>`. Con `_blank` añade `rel="noopener noreferrer"`.', en: 'Link target, as in `<a>`. With `_blank` it adds `rel="noopener noreferrer"`.' },
    current: {
      es: 'Se reenvía como `aria-current`; por ejemplo `current="page"` en la navegación.',
      en: 'Forwarded as `aria-current`; for example `current="page"` in navigation.',
    },
    expanded: {
      es: 'Se reenvía como `aria-expanded` al botón interno. Lo usa el menú cuando el botón es su disparador.',
      en: 'Forwarded as `aria-expanded` to the inner button. The menu uses it when the button is its trigger.',
    },
    haspopup: {
      es: 'Se reenvía como `aria-haspopup` al botón interno, igual que `expanded`.',
      en: 'Forwarded as `aria-haspopup` to the inner button, like `expanded`.',
    },
  },
  events: {
    'ui-click': { detail: null, es: 'Al pulsarlo, con ratón, toque o teclado. No salta si está desactivado.', en: 'When pressed by mouse, touch or keyboard. Not fired while disabled.' },
  },
  methods: [
    { name: 'focus(options)', es: 'Lleva el foco al control. Admite las opciones del `focus()` nativo, como `preventScroll`.', en: 'Moves focus to the control. Takes the native `focus()` options, such as `preventScroll`.' },
  ],
  parts: {
    control: { es: 'El `<button>` o `<a>` interno: fondo, borde, radio y tipografía.', en: 'The inner `<button>` or `<a>`: background, border, radius and type.' },
  },
  slots: [{ name: '', es: 'El texto y, si quieres, un icono (`dgonmej-ui-icon` o un `<svg>`).', en: 'The text and, optionally, an icon (`dgonmej-ui-icon` or an `<svg>`).' }],
  examples: [
    {
      id: 'variantes',
      title: { es: 'Variantes', en: 'Variants' },
      text: {
        es: 'Una sola acción primary por vista; el resto, secondary o ghost. danger, solo para lo que no se puede deshacer.',
        en: 'One primary action per view; the rest secondary or ghost. danger only for what can’t be undone.',
      },
      html: {
        es: `<dgonmej-ui-button>Guardar cambios</dgonmej-ui-button>
<dgonmej-ui-button variant="secondary">Duplicar</dgonmej-ui-button>
<dgonmej-ui-button variant="ghost">Cancelar</dgonmej-ui-button>
<dgonmej-ui-button variant="danger">Borrar cuenta</dgonmej-ui-button>`,
        en: `<dgonmej-ui-button>Save changes</dgonmej-ui-button>
<dgonmej-ui-button variant="secondary">Duplicate</dgonmej-ui-button>
<dgonmej-ui-button variant="ghost">Cancel</dgonmej-ui-button>
<dgonmej-ui-button variant="danger">Delete account</dgonmej-ui-button>`,
      },
    },
    {
      id: 'tamanos',
      title: { es: 'Tamaños e iconos', en: 'Sizes and icons' },
      text: {
        es: 'El icono hereda el color del texto. Los botones de solo icono necesitan `label`.',
        en: 'Icons inherit the text colour. Icon-only buttons need a `label`.',
      },
      html: {
        es: `<dgonmej-ui-button size="small" variant="secondary">Pequeño</dgonmej-ui-button>
<dgonmej-ui-button size="large"><dgonmej-ui-icon name="plus"></dgonmej-ui-icon>Nueva nota</dgonmej-ui-button>
<dgonmej-ui-button icon variant="secondary" label="Compartir"><dgonmej-ui-icon name="share"></dgonmej-ui-icon></dgonmej-ui-button>`,
        en: `<dgonmej-ui-button size="small" variant="secondary">Small</dgonmej-ui-button>
<dgonmej-ui-button size="large"><dgonmej-ui-icon name="plus"></dgonmej-ui-icon>New note</dgonmej-ui-button>
<dgonmej-ui-button icon variant="secondary" label="Share"><dgonmej-ui-icon name="share"></dgonmej-ui-icon></dgonmej-ui-button>`,
      },
    },
    {
      id: 'vidrio',
      title: { es: 'Vidrio sobre contenido', en: 'Glass over content' },
      text: {
        es: 'glass es para controles que flotan sobre fotos o color: deja ver lo de detrás, difuminado.',
        en: 'glass is for controls floating over photos or colour: what’s behind shows through, blurred.',
      },
      surface: 'color',
      html: {
        es: `<dgonmej-ui-button variant="glass">Ver galería</dgonmej-ui-button>
<dgonmej-ui-button variant="glass" icon label="Favorito"><dgonmej-ui-icon name="star"></dgonmej-ui-icon></dgonmej-ui-button>`,
        en: `<dgonmej-ui-button variant="glass">View gallery</dgonmej-ui-button>
<dgonmej-ui-button variant="glass" icon label="Favourite"><dgonmej-ui-icon name="star"></dgonmej-ui-icon></dgonmej-ui-button>`,
      },
    },
    {
      id: 'eventos',
      title: { es: 'Enlaces y eventos', en: 'Links and events' },
      text: {
        es: 'Con `href` es un enlace de verdad (se abre en otra pestaña, se copia, lo sigue el buscador). Escucha `ui-click` para las acciones.',
        en: 'With `href` it’s a real link (open in a new tab, copy, crawlable). Listen to `ui-click` for actions.',
      },
      html: {
        es: `<dgonmej-ui-button variant="secondary" href="#api">Ir a la API</dgonmej-ui-button>
<dgonmej-ui-button id="guardar">Guardar</dgonmej-ui-button>
<dgonmej-ui-button disabled>Desactivado</dgonmej-ui-button>`,
        en: `<dgonmej-ui-button variant="secondary" href="#api">Go to the API</dgonmej-ui-button>
<dgonmej-ui-button id="save">Save</dgonmej-ui-button>
<dgonmej-ui-button disabled>Disabled</dgonmej-ui-button>`,
      },
      js: {
        es: `document.getElementById('guardar').addEventListener('ui-click', () => guardar());`,
        en: `document.getElementById('save').addEventListener('ui-click', () => save());`,
      },
      log: true,
    },
  ],
  a11y: {
    es: [
      'Por dentro es un `<button>` (o un `<a>` con `href`): Intro y Espacio funcionan como siempre.',
      'Foco visible con el anillo del acento, separado del borde.',
      'Altura mínima de 44 px en medium y large, el objetivo táctil que recomienda Apple.',
      'Con `prefers-reduced-motion` no hay escalado al pulsar.',
    ],
    en: [
      'Inside it’s a `<button>` (or an `<a>` with `href`): Enter and Space work as usual.',
      'Visible focus with the accent ring, offset from the edge.',
      'Minimum height of 44 px in medium and large, the touch target Apple recommends.',
      'With `prefers-reduced-motion` there is no press scaling.',
    ],
  },
};
