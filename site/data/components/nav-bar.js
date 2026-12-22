const rows = {
  es: [
    { id: 'wifi', label: 'Wi-Fi', description: 'Casa' },
    { id: 'bluetooth', label: 'Bluetooth', description: 'Activado' },
    { id: 'notifications', label: 'Notificaciones' },
    { id: 'sounds', label: 'Sonidos' },
    { id: 'focus', label: 'Concentración' },
    { id: 'screen', label: 'Pantalla y brillo' },
    { id: 'battery', label: 'Batería' },
    { id: 'privacy', label: 'Privacidad' },
  ],
  en: [
    { id: 'wifi', label: 'Wi-Fi', description: 'Home' },
    { id: 'bluetooth', label: 'Bluetooth', description: 'On' },
    { id: 'notifications', label: 'Notifications' },
    { id: 'sounds', label: 'Sounds' },
    { id: 'focus', label: 'Focus' },
    { id: 'screen', label: 'Display and brightness' },
    { id: 'battery', label: 'Battery' },
    { id: 'privacy', label: 'Privacy' },
  ],
};

export default {
  slug: 'nav-bar',
  group: 'navigation',
  name: { es: 'Barra de navegación', en: 'Navigation bar' },
  summary: {
    es: 'Barra superior pegajosa estilo iOS: transparente arriba del todo y de vidrio al hacer scroll. Con `large`, un título grande que se recoge al bajar.',
    en: 'Sticky iOS-style top bar: transparent at the very top and glass once you scroll. With `large`, a big title that collapses as you scroll down.',
  },
  props: {
    heading: { es: 'Título de la pantalla.', en: 'Screen title.' },
    large: { es: 'Muestra el título grande bajo la barra; al hacer scroll pasa a la barra en pequeño.', en: 'Shows the large title below the bar; on scroll it moves into the bar, small.' },
    headingLevel: {
      es: 'Nivel de título del título grande para los lectores de pantalla, de 1 a 6 (1 por defecto). Con 0 queda como texto normal.',
      en: 'Heading level of the large title for screen readers, 1 to 6 (1 by default). With 0 it stays as plain text.',
    },
    scrollTarget: {
      es: 'Selector del contenedor cuyo scroll observa. Sin él, el de la ventana.',
      en: 'Selector of the container whose scroll it watches. Without it, the window’s.',
    },
  },
  events: {},
  parts: {
    bar: { es: 'La barra (la que pasa a vidrio).', en: 'The bar (the part that turns to glass).' },
    title: { es: 'El título pequeño, centrado en la barra.', en: 'The small title, centred in the bar.' },
    'large-title': { es: 'El título grande (solo con `large`).', en: 'The large title (only with `large`).' },
  },
  slots: [
    { name: 'leading', es: 'A la izquierda: volver, la marca…', en: 'On the left: back, the brand…' },
    { name: 'trailing', es: 'A la derecha: acciones de la pantalla.', en: 'On the right: screen actions.' },
  ],
  examples: [
    {
      id: 'titulo-grande',
      title: { es: 'Título grande que se recoge', en: 'Large title that collapses' },
      text: {
        es: 'Haz scroll dentro de la pantalla: el título grande sube a la barra y la barra pasa a vidrio. Aquí observa su contenedor con `scroll-target`; en una página real no hace falta.',
        en: 'Scroll inside the screen: the large title moves into the bar and the bar turns to glass. Here it watches its container with `scroll-target`; on a real page you don’t need it.',
      },
      narrow: true,
      html: {
        es: `<div class="demo-screen" id="pantalla-ajustes">
  <dgonmej-ui-nav-bar heading="Ajustes" large heading-level="4" scroll-target="#pantalla-ajustes">
    <dgonmej-ui-button slot="trailing" variant="ghost">Editar</dgonmej-ui-button>
  </dgonmej-ui-nav-bar>
  <dgonmej-ui-list></dgonmej-ui-list>
</div>`,
        en: `<div class="demo-screen" id="settings-screen">
  <dgonmej-ui-nav-bar heading="Settings" large heading-level="4" scroll-target="#settings-screen">
    <dgonmej-ui-button slot="trailing" variant="ghost">Edit</dgonmej-ui-button>
  </dgonmej-ui-nav-bar>
  <dgonmej-ui-list></dgonmej-ui-list>
</div>`,
      },
      code: {
        es: `<dgonmej-ui-nav-bar heading="Ajustes" large>
  <dgonmej-ui-button slot="trailing" variant="ghost">Editar</dgonmej-ui-button>
</dgonmej-ui-nav-bar>`,
        en: `<dgonmej-ui-nav-bar heading="Settings" large>
  <dgonmej-ui-button slot="trailing" variant="ghost">Edit</dgonmej-ui-button>
</dgonmej-ui-nav-bar>`,
      },
      props: { 'dgonmej-ui-list': { items: rows } },
    },
    {
      id: 'volver',
      title: { es: 'Con botón de volver', en: 'With a back button' },
      text: {
        es: 'Sin `large`, el título va siempre en la barra. Los controles de cada lado se centran entre sí aunque tengan distinta altura.',
        en: 'Without `large`, the title always sits in the bar. Controls on each side stay centred with each other even at different heights.',
      },
      narrow: true,
      html: {
        es: `<div class="demo-screen" id="pantalla-wifi">
  <dgonmej-ui-nav-bar heading="Wi-Fi" scroll-target="#pantalla-wifi">
    <dgonmej-ui-button slot="leading" variant="ghost">
      <dgonmej-ui-icon name="chevron-left"></dgonmej-ui-icon>Ajustes
    </dgonmej-ui-button>
  </dgonmej-ui-nav-bar>
  <dgonmej-ui-list></dgonmej-ui-list>
</div>`,
        en: `<div class="demo-screen" id="wifi-screen">
  <dgonmej-ui-nav-bar heading="Wi-Fi" scroll-target="#wifi-screen">
    <dgonmej-ui-button slot="leading" variant="ghost">
      <dgonmej-ui-icon name="chevron-left"></dgonmej-ui-icon>Settings
    </dgonmej-ui-button>
  </dgonmej-ui-nav-bar>
  <dgonmej-ui-list></dgonmej-ui-list>
</div>`,
      },
      code: {
        es: `<dgonmej-ui-nav-bar heading="Wi-Fi">
  <dgonmej-ui-button slot="leading" variant="ghost">
    <dgonmej-ui-icon name="chevron-left"></dgonmej-ui-icon>Ajustes
  </dgonmej-ui-button>
</dgonmej-ui-nav-bar>`,
        en: `<dgonmej-ui-nav-bar heading="Wi-Fi">
  <dgonmej-ui-button slot="leading" variant="ghost">
    <dgonmej-ui-icon name="chevron-left"></dgonmej-ui-icon>Settings
  </dgonmej-ui-button>
</dgonmej-ui-nav-bar>`,
      },
      props: { 'dgonmej-ui-list': { items: rows } },
    },
    {
      id: 'ancho',
      title: { es: 'Alinear con la página', en: 'Aligning with the page' },
      text: {
        es: 'En escritorio, `--ui-nav-bar-max-width` deja la barra a todo el ancho pero alinea su contenido con el de la página, como en la demo.',
        en: 'On desktop, `--ui-nav-bar-max-width` keeps the bar full width but aligns its content with the page, as in the demo.',
      },
      code: `<dgonmej-ui-nav-bar style="--ui-nav-bar-max-width: 1120px">
  <a slot="leading" href="/">dgonmej</a>
  <dgonmej-ui-theme-toggle slot="trailing" compact></dgonmej-ui-theme-toggle>
</dgonmej-ui-nav-bar>`,
    },
  ],
  a11y: {
    es: [
      'Con `large`, el título grande es un `<h1>` y el pequeño queda oculto al lector de pantalla hasta que lo sustituye, para no leerlo dos veces.',
      'Respeta las zonas seguras (`env(safe-area-inset-*)`): en horizontal no pone controles bajo la isla dinámica.',
      'Si el navegador no admite `backdrop-filter`, el vidrio pasa a un fondo opaco con el mismo contraste.',
    ],
    en: [
      'With `large`, the large title is an `<h1>` and the small one stays hidden from screen readers until it takes over, so it isn’t read twice.',
      'It respects safe areas (`env(safe-area-inset-*)`): in landscape it keeps controls clear of the Dynamic Island.',
      'If the browser doesn’t support `backdrop-filter`, the glass falls back to an opaque background with the same contrast.',
    ],
  },
};
