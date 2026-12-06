const items = {
  es: [
    { value: 'favorite', label: 'Añadir a favoritos', icon: 'star' },
    { value: 'share', label: 'Compartir', icon: 'share' },
    { value: 'link', label: 'Copiar enlace', icon: 'link' },
    { separator: true },
    { value: 'delete', label: 'Eliminar', icon: 'trash', destructive: true },
  ],
  en: [
    { value: 'favorite', label: 'Add to favourites', icon: 'star' },
    { value: 'share', label: 'Share', icon: 'share' },
    { value: 'link', label: 'Copy link', icon: 'link' },
    { separator: true },
    { value: 'delete', label: 'Delete', icon: 'trash', destructive: true },
  ],
};

const itemsCode = (lang) =>
  `menu.items = [\n${items[lang].map((i) => `  ${JSON.stringify(i).replace(/"(\w+)":/g, '$1: ').replace(/"/g, "'").replace(/,/g, ', ').replace(/^\{/, '{ ').replace(/\}$/, ' }')}`).join(',\n')},\n];`;

export default {
  slug: 'menu',
  group: 'overlays',
  name: { es: 'Menú', en: 'Menu' },
  summary: {
    es: 'Menú contextual de vidrio anclado a su botón. Se pinta en la capa superior del navegador, así que ningún contenedor lo recorta, y si no cabe por abajo se abre por arriba.',
    en: 'Glass context menu anchored to its button. It renders in the browser’s top layer, so no container clips it, and if it doesn’t fit below it opens above.',
  },
  props: {
    items: {
      es: 'Las opciones: `{ value, label, icon?, destructive?, disabled? }`, o `{ separator: true }` para una línea divisoria. Es un array, así que va como propiedad JS.',
      en: 'The options: `{ value, label, icon?, destructive?, disabled? }`, or `{ separator: true }` for a divider. It’s an array, so it’s set as a JS property.',
    },
    placement: {
      values: ['bottom-start', 'bottom-end', 'top-start', 'top-end'],
      es: 'Posición preferida respecto al disparador. Si no cabe, se da la vuelta; nunca se sale por los lados.',
      en: 'Preferred position relative to the trigger. It flips when there’s no room and never overflows the sides.',
    },
    label: { es: 'Nombre accesible del menú.', en: 'Accessible name of the menu.' },
    open: { es: 'Si está abierto. Se puede poner a mano para abrirlo o cerrarlo.', en: 'Whether it’s open. You can set it to open or close the menu.' },
  },
  events: {
    'ui-select': { detail: '{ value }', es: 'Al elegir una opción; el menú se cierra solo.', en: 'When an option is chosen; the menu closes itself.' },
  },
  parts: {
    menu: { es: 'El panel de vidrio.', en: 'The glass panel.' },
    item: { es: 'Cada opción.', en: 'Each option.' },
  },
  slots: [
    {
      name: 'trigger',
      es: 'El botón que lo abre, normalmente un `dgonmej-ui-button`. El menú le pone `aria-haspopup` y `aria-expanded`.',
      en: 'The button that opens it, usually a `dgonmej-ui-button`. The menu sets its `aria-haspopup` and `aria-expanded`.',
    },
  ],
  examples: [
    {
      id: 'basico',
      title: { es: 'Acciones de un elemento', en: 'Item actions' },
      text: {
        es: 'Las acciones destructivas van al final, separadas y en rojo. Prueba también con el teclado: flechas, Inicio, Fin y Esc.',
        en: 'Destructive actions go last, separated and in red. Try the keyboard too: arrows, Home, End and Esc.',
      },
      html: {
        es: `<dgonmej-ui-menu id="acciones" label="Acciones" placement="bottom-start">
  <dgonmej-ui-button slot="trigger" variant="secondary" icon label="Más opciones">
    <dgonmej-ui-icon name="ellipsis"></dgonmej-ui-icon>
  </dgonmej-ui-button>
</dgonmej-ui-menu>`,
        en: `<dgonmej-ui-menu id="actions" label="Actions" placement="bottom-start">
  <dgonmej-ui-button slot="trigger" variant="secondary" icon label="More options">
    <dgonmej-ui-icon name="ellipsis"></dgonmej-ui-icon>
  </dgonmej-ui-button>
</dgonmej-ui-menu>`,
      },
      props: { 'dgonmej-ui-menu': { items } },
      js: {
        es: `const menu = document.getElementById('acciones');\n${itemsCode('es')}\nmenu.addEventListener('ui-select', (e) => console.log(e.detail.value));`,
        en: `const menu = document.getElementById('actions');\n${itemsCode('en')}\nmenu.addEventListener('ui-select', (e) => console.log(e.detail.value));`,
      },
      log: true,
    },
    {
      id: 'texto',
      title: { es: 'Con texto en el disparador', en: 'With a text trigger' },
      text: {
        es: 'Cualquier botón sirve de disparador. Con bottom-end el menú se alinea por la derecha.',
        en: 'Any button can be the trigger. With bottom-end the menu aligns to the right.',
      },
      html: {
        es: `<dgonmej-ui-menu label="Ordenar" placement="bottom-end">
  <dgonmej-ui-button slot="trigger" variant="ghost">Ordenar por<dgonmej-ui-icon name="chevron-down"></dgonmej-ui-icon></dgonmej-ui-button>
</dgonmej-ui-menu>`,
        en: `<dgonmej-ui-menu label="Sort" placement="bottom-end">
  <dgonmej-ui-button slot="trigger" variant="ghost">Sort by<dgonmej-ui-icon name="chevron-down"></dgonmej-ui-icon></dgonmej-ui-button>
</dgonmej-ui-menu>`,
      },
      props: {
        'dgonmej-ui-menu': {
          items: {
            es: [
              { value: 'recent', label: 'Más recientes' },
              { value: 'name', label: 'Nombre' },
              { value: 'size', label: 'Tamaño', disabled: true },
            ],
            en: [
              { value: 'recent', label: 'Most recent' },
              { value: 'name', label: 'Name' },
              { value: 'size', label: 'Size', disabled: true },
            ],
          },
        },
      },
      log: true,
    },
  ],
  a11y: {
    es: [
      'Roles `menu`, `menuitem` y `separator`; el disparador recibe `aria-haspopup="menu"` y `aria-expanded`.',
      'Teclado: flechas para moverse (dan la vuelta), Inicio y Fin, Esc para cerrar y volver al disparador; Tab lo cierra y sigue.',
      'Un toque o clic fuera lo cierra.',
      'Las opciones desactivadas se ven, pero no se pueden elegir ni enfocar.',
    ],
    en: [
      'Roles `menu`, `menuitem` and `separator`; the trigger gets `aria-haspopup="menu"` and `aria-expanded`.',
      'Keyboard: arrows to move (they wrap), Home and End, Esc to close and return to the trigger; Tab closes it and moves on.',
      'A tap or click outside closes it.',
      'Disabled options are visible but can’t be chosen or focused.',
    ],
  },
};
