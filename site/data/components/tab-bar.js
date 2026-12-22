const tabs = {
  es: [
    { value: 'home', label: 'Inicio', icon: 'house' },
    { value: 'search', label: 'Buscar', icon: 'search' },
    { value: 'radio', label: 'Radio', icon: 'radio' },
    { value: 'profile', label: 'Perfil', icon: 'person' },
  ],
  en: [
    { value: 'home', label: 'Home', icon: 'house' },
    { value: 'search', label: 'Search', icon: 'search' },
    { value: 'radio', label: 'Radio', icon: 'radio' },
    { value: 'profile', label: 'Profile', icon: 'person' },
  ],
};
const tabsJs = {
  es: `tabs.items = [
  { value: 'home', label: 'Inicio', icon: 'house' },
  { value: 'search', label: 'Buscar', icon: 'search' },
  { value: 'radio', label: 'Radio', icon: 'radio' },
  { value: 'profile', label: 'Perfil', icon: 'person' },
];
tabs.addEventListener('ui-change', (e) => mostrar(e.detail.value));`,
  en: `tabs.items = [
  { value: 'home', label: 'Home', icon: 'house' },
  { value: 'search', label: 'Search', icon: 'search' },
  { value: 'radio', label: 'Radio', icon: 'radio' },
  { value: 'profile', label: 'Profile', icon: 'person' },
];
tabs.addEventListener('ui-change', (e) => show(e.detail.value));`,
};

export default {
  slug: 'tab-bar',
  group: 'navigation',
  name: { es: 'Barra de pestañas', en: 'Tab bar' },
  summary: {
    es: 'Barra de pestañas flotante de vidrio, como en iOS, con un resaltado que se desliza a la pestaña activa. Para 3 a 5 secciones principales de una app.',
    en: 'Floating glass tab bar, as in iOS, with a highlight that slides to the active tab. For 3 to 5 top-level sections of an app.',
  },
  props: {
    value: { es: 'Pestaña activa.', en: 'Active tab.' },
    items: {
      es: 'Las pestañas: `[{ value, label, icon }]`. `icon` es un nombre de `<dgonmej-ui-icon>`. Es un array: propiedad JS.',
      en: 'The tabs: `[{ value, label, icon }]`. `icon` is a `<dgonmej-ui-icon>` name. It’s an array: JS property.',
    },
    label: { es: 'Nombre accesible de la navegación. Por defecto, «Navegación principal».', en: 'Accessible name of the navigation. Defaults to “Main navigation”.' },
    fixed: {
      es: 'La fija abajo, centrada y respetando la zona segura. Sin él, va en el flujo de la página.',
      en: 'Pins it to the bottom, centred and clear of the safe area. Without it, it sits in the page flow.',
    },
    iconOnly: { es: 'Solo iconos; el texto sigue ahí para el lector de pantalla.', en: 'Icons only; the text stays there for screen readers.' },
  },
  events: { 'ui-change': { detail: '{ value }', es: 'Al pasar a otra pestaña. Pulsar la activa no lo lanza.', en: 'When moving to another tab. Pressing the active one doesn’t fire it.' } },
  parts: {
    bar: { es: 'La barra de vidrio (`<nav>`).', en: 'The glass bar (`<nav>`).' },
    tab: { es: 'Cada pestaña.', en: 'Each tab.' },
    indicator: { es: 'El resaltado que se desliza.', en: 'The sliding highlight.' },
  },
  examples: [
    {
      id: 'secciones',
      title: { es: 'Secciones de una app', en: 'App sections' },
      text: {
        es: 'Pulsa otra pestaña: el resaltado se desliza hasta ella. En tu app, añade `fixed` para pegarla abajo.',
        en: 'Press another tab: the highlight slides over to it. In your app, add `fixed` to pin it to the bottom.',
      },
      surface: 'color',
      narrow: true,
      html: {
        es: `<dgonmej-ui-tab-bar value="home" label="Principal"></dgonmej-ui-tab-bar>`,
        en: `<dgonmej-ui-tab-bar value="home" label="Main"></dgonmej-ui-tab-bar>`,
      },
      props: { 'dgonmej-ui-tab-bar': { items: tabs } },
      js: tabsJs,
      log: true,
    },
    {
      id: 'iconos',
      title: { es: 'Solo iconos', en: 'Icons only' },
      text: {
        es: 'Más compacta, para pantallas pequeñas. Usa iconos que se entiendan solos.',
        en: 'More compact, for small screens. Use icons that make sense on their own.',
      },
      surface: 'color',
      narrow: true,
      html: {
        es: `<dgonmej-ui-tab-bar value="radio" label="Secciones de la radio" icon-only></dgonmej-ui-tab-bar>`,
        en: `<dgonmej-ui-tab-bar value="radio" label="Radio sections" icon-only></dgonmej-ui-tab-bar>`,
      },
      props: { 'dgonmej-ui-tab-bar': { items: tabs } },
    },
  ],
  a11y: {
    es: [
      'Es un `<nav>` con nombre accesible y botones nativos: se llega con Tab y se activa con Intro o Espacio.',
      'La pestaña activa lleva `aria-current="page"`.',
      'Con `icon-only`, la etiqueta queda oculta a la vista pero se sigue leyendo.',
      'Con `prefers-reduced-motion`, el resaltado cambia sin deslizarse y las pestañas no se encogen al pulsarlas.',
    ],
    en: [
      'It’s a `<nav>` with an accessible name and native buttons: reachable with Tab, activated with Enter or Space.',
      'The active tab has `aria-current="page"`.',
      'With `icon-only`, the label is visually hidden but still read out.',
      'With `prefers-reduced-motion`, the highlight changes without sliding and tabs don’t shrink when pressed.',
    ],
  },
};
