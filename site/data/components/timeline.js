const items = {
  es: [
    { milestone: true, kind: 'start', title: 'Primera web publicada', description: 'Para una tienda de discos del barrio.' },
    { title: 'Técnico de sonido', period: '2005 – 2012', kind: 'work', description: 'Directos y grabaciones de estudio.', highlights: ['Más de 300 conciertos', 'Dos discos producidos'] },
    { title: 'Grado en Ingeniería Informática', period: '2012 – 2016', kind: 'education' },
    { title: 'Desarrollador front-end', period: '2016 – hoy', kind: 'work', current: true, description: 'Interfaces web accesibles y sistemas de diseño.', links: [{ label: 'Ver proyectos', href: 'https://dgonmej.com' }] },
  ],
  en: [
    { milestone: true, kind: 'start', title: 'First website shipped', description: 'For a local record shop.' },
    { title: 'Sound engineer', period: '2005 – 2012', kind: 'work', description: 'Live shows and studio recordings.', highlights: ['Over 300 concerts', 'Two albums produced'] },
    { title: 'Computer Engineering degree', period: '2012 – 2016', kind: 'education' },
    { title: 'Front-end developer', period: '2016 – now', kind: 'work', current: true, description: 'Accessible web interfaces and design systems.', links: [{ label: 'See projects', href: 'https://dgonmej.com' }] },
  ],
};

export default {
  slug: 'timeline',
  group: 'structure',
  name: { es: 'Timeline', en: 'Timeline' },
  summary: {
    es: 'Línea temporal vertical para trayectorias: alterna los lados en contenedores anchos y pasa a una columna en los estrechos. Hitos, elemento actual y entrada suave al aparecer.',
    en: 'Vertical timeline for careers and stories: alternating sides in wide containers, a single column in narrow ones. Milestones, a current item and a gentle entrance.',
  },
  props: {
    items: {
      es: 'Los elementos: `{ title, period, kind, description?, highlights?, links?, current?, side? }`, o `{ milestone: true, kind, title, description? }` para un hito centrado. `kind` elige el icono: `education`, `work`, `travel`, `milestone`, `start` o `end`.',
      en: 'The items: `{ title, period, kind, description?, highlights?, links?, current?, side? }`, or `{ milestone: true, kind, title, description? }` for a centred milestone. `kind` picks the icon: `education`, `work`, `travel`, `milestone`, `start` or `end`.',
    },
    label: { es: 'Nombre accesible de la lista.', en: 'Accessible name of the list.' },
    layout: {
      values: ['alternate', 'left', 'right'],
      es: 'alternate alterna los lados (a partir de 600 px de contenedor); right, tarjetas a la derecha de la línea; left, a la izquierda.',
      en: 'alternate switches sides (from a 600 px container); right puts cards to the right of the line; left, to the left.',
    },
    static: { es: 'Sin animación de entrada.', en: 'No entrance animation.' },
  },
  parts: {
    timeline: { es: 'La lista `<ol>`.', en: 'The `<ol>` list.' },
    item: { es: 'Cada elemento.', en: 'Each item.' },
    card: { es: 'La tarjeta de cada elemento.', en: 'Each item’s card.' },
    marker: { es: 'El icono sobre la línea.', en: 'The icon on the line.' },
  },
  examples: [
    {
      id: 'trayectoria',
      title: { es: 'Trayectoria', en: 'Career' },
      text: {
        es: 'Estrecha la ventana para verla pasar a una columna: depende del ancho de su caja, no de la pantalla.',
        en: 'Narrow the window to see it switch to one column: it depends on its box width, not the screen.',
      },
      stack: true,
      html: { es: `<dgonmej-ui-timeline label="Trayectoria"></dgonmej-ui-timeline>`, en: `<dgonmej-ui-timeline label="Career"></dgonmej-ui-timeline>` },
      props: { 'dgonmej-ui-timeline': { items } },
      js: {
        es: `timeline.items = [
  { milestone: true, kind: 'start', title: 'Primera web publicada', description: 'Para una tienda de discos del barrio.' },
  { title: 'Técnico de sonido', period: '2005 – 2012', kind: 'work', highlights: ['Más de 300 conciertos'] },
  { title: 'Desarrollador front-end', period: '2016 – hoy', kind: 'work', current: true },
];`,
        en: `timeline.items = [
  { milestone: true, kind: 'start', title: 'First website shipped', description: 'For a local record shop.' },
  { title: 'Sound engineer', period: '2005 – 2012', kind: 'work', highlights: ['Over 300 concerts'] },
  { title: 'Front-end developer', period: '2016 – now', kind: 'work', current: true },
];`,
      },
    },
  ],
  a11y: {
    es: [
      'Es una lista ordenada (`<ol>`) con nombre: el orden se entiende sin ver la línea.',
      'El elemento actual lleva `aria-current`.',
      'Los iconos son decorativos; el periodo y el título llevan la información.',
      'Con `prefers-reduced-motion` (o `static`), los elementos aparecen sin animación.',
    ],
    en: [
      'It’s a named ordered list (`<ol>`): the order makes sense without seeing the line.',
      'The current item has `aria-current`.',
      'Icons are decorative; period and title carry the information.',
      'With `prefers-reduced-motion` (or `static`), items appear without animation.',
    ],
  },
};
