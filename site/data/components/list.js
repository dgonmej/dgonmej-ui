const items = {
  es: [
    { id: 'wifi', label: 'Wi-Fi', description: 'Casa' },
    { id: 'bluetooth', label: 'Bluetooth', description: 'Activado' },
    { id: 'notifications', label: 'Notificaciones' },
  ],
  en: [
    { id: 'wifi', label: 'Wi-Fi', description: 'Home' },
    { id: 'bluetooth', label: 'Bluetooth', description: 'On' },
    { id: 'notifications', label: 'Notifications' },
  ],
};

export default {
  slug: 'list',
  group: 'structure',
  name: { es: 'Lista', en: 'List' },
  summary: {
    es: 'Filas agrupadas estilo Ajustes de iOS: pulsables, con separadores interiores y chevron. Para menús de navegación y listados cortos.',
    en: 'Grouped rows in the style of iOS Settings: tappable, with inset separators and a chevron. For navigation menus and short listings.',
  },
  props: {
    items: { es: 'Las filas: `[{ id, label, description? }]`. Es un array: propiedad JS.', en: 'The rows: `[{ id, label, description? }]`. It’s an array: JS property.' },
    emptyText: { es: 'Texto cuando no hay filas.', en: 'Text when there are no rows.' },
    variant: { values: ['inset', 'plain'], es: 'inset: dentro de una tarjeta; plain: sin tarjeta, para integrarla en otra superficie.', en: 'inset: inside a card; plain: no card, to sit on another surface.' },
    hideChevron: { es: 'Quita el chevron de la derecha.', en: 'Removes the right chevron.' },
  },
  events: { 'ui-select': { detail: '{ id, label, … }', es: 'Al pulsar una fila; el detail es el elemento completo.', en: 'When a row is pressed; the detail is the whole item.' } },
  parts: {
    list: { es: 'La lista (o el texto vacío).', en: 'The list (or the empty text).' },
    row: { es: 'Cada fila.', en: 'Each row.' },
  },
  examples: [
    {
      id: 'ajustes',
      title: { es: 'Ajustes', en: 'Settings' },
      stack: true,
      html: `<dgonmej-ui-list></dgonmej-ui-list>`,
      props: { 'dgonmej-ui-list': { items } },
      js: {
        es: `lista.items = [\n  { id: 'wifi', label: 'Wi-Fi', description: 'Casa' },\n  { id: 'bluetooth', label: 'Bluetooth', description: 'Activado' },\n  { id: 'notifications', label: 'Notificaciones' },\n];\nlista.addEventListener('ui-select', (e) => abrir(e.detail.id));`,
        en: `list.items = [\n  { id: 'wifi', label: 'Wi-Fi', description: 'Home' },\n  { id: 'bluetooth', label: 'Bluetooth', description: 'On' },\n  { id: 'notifications', label: 'Notifications' },\n];\nlist.addEventListener('ui-select', (e) => open(e.detail.id));`,
      },
      log: true,
    },
    {
      id: 'vacia',
      title: { es: 'Sin filas', en: 'No rows' },
      text: { es: 'Un estado vacío que invita a actuar.', en: 'An empty state that invites action.' },
      stack: true,
      html: {
        es: `<dgonmej-ui-list empty-text="Aún no tienes favoritos. Pulsa la estrella en cualquier canción."></dgonmej-ui-list>`,
        en: `<dgonmej-ui-list empty-text="No favourites yet. Tap the star on any song."></dgonmej-ui-list>`,
      },
    },
  ],
  a11y: {
    es: [
      'Es una `<ul>` y cada fila un `<button>`: se recorre con Tab y se activa con Intro o Espacio.',
      'El chevron es decorativo.',
      'Para acciones dentro de una fila, mejor otro patrón: cada fila es un único botón.',
    ],
    en: [
      'It’s a `<ul>` and each row a `<button>`: Tab through them and activate with Enter or Space.',
      'The chevron is decorative.',
      'For actions within a row, use another pattern: each row is a single button.',
    ],
  },
};
