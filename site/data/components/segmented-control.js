const views = {
  es: [
    { value: 'day', label: 'Día' },
    { value: 'week', label: 'Semana' },
    { value: 'month', label: 'Mes' },
  ],
  en: [
    { value: 'day', label: 'Day' },
    { value: 'week', label: 'Week' },
    { value: 'month', label: 'Month' },
  ],
};
const icons = {
  es: [
    { value: 'list', label: 'Lista', icon: 'list', hideLabel: true },
    { value: 'calendar', label: 'Calendario', icon: 'calendar', hideLabel: true },
  ],
  en: [
    { value: 'list', label: 'List', icon: 'list', hideLabel: true },
    { value: 'calendar', label: 'Calendar', icon: 'calendar', hideLabel: true },
  ],
};

export default {
  slug: 'segmented-control',
  group: 'forms',
  name: { es: 'Control segmentado', en: 'Segmented control' },
  summary: {
    es: 'Elegir entre 2 a 5 vistas o modos, estilo iOS, con un indicador que se desliza. Segmentos de igual ancho; participa en `<form>` si tiene `name`.',
    en: 'Pick between 2 to 5 views or modes, iOS style, with a sliding indicator. Equal-width segments; it takes part in `<form>` when it has a `name`.',
  },
  props: {
    label: { es: 'Nombre accesible del grupo.', en: 'Accessible name of the group.' },
    name: { es: 'Nombre con el que se envía (opcional).', en: 'Name used on submit (optional).' },
    value: { es: 'Segmento elegido.', en: 'Selected segment.' },
    options: {
      es: 'Los segmentos: `[{ value, label, icon?, hideLabel? }]`. `hideLabel` muestra solo el icono y deja el texto para el lector de pantalla.',
      en: 'The segments: `[{ value, label, icon?, hideLabel? }]`. `hideLabel` shows only the icon and keeps the text for screen readers.',
    },
    size: { values: ['small'], es: 'small para zonas densas; sin él, tamaño normal.', en: 'small for dense areas; without it, regular size.' },
    variant: {
      values: ['neutral', 'filled'],
      es: 'neutral: indicador claro y texto del acento; filled: indicador con el degradado del acento.',
      en: 'neutral: light indicator and accent text; filled: indicator with the accent gradient.',
    },
  },
  events: { 'ui-change': { detail: '{ value }', es: 'Al elegir otro segmento.', en: 'When another segment is chosen.' } },
  methods: [
    { name: 'focus(options)', es: 'Lleva el foco al segmento elegido. Admite las opciones del `focus()` nativo.', en: 'Moves focus to the chosen segment. Takes the native `focus()` options.' },
  ],
  parts: {
    control: { es: 'El carril completo.', en: 'The whole track.' },
    segment: { es: 'Cada segmento.', en: 'Each segment.' },
    indicator: { es: 'El indicador que se desliza.', en: 'The sliding indicator.' },
  },
  examples: [
    {
      id: 'vistas',
      title: { es: 'Cambiar de vista', en: 'Switching views' },
      text: {
        es: 'El indicador se desliza al segmento elegido. Con el foco dentro, las flechas también cambian.',
        en: 'The indicator slides to the chosen segment. With focus inside, arrow keys work too.',
      },
      stack: true,
      html: {
        es: `<dgonmej-ui-segmented-control label="Vista" value="week"></dgonmej-ui-segmented-control>
<dgonmej-ui-segmented-control label="Vista" value="month" variant="filled"></dgonmej-ui-segmented-control>`,
        en: `<dgonmej-ui-segmented-control label="View" value="week"></dgonmej-ui-segmented-control>
<dgonmej-ui-segmented-control label="View" value="month" variant="filled"></dgonmej-ui-segmented-control>`,
      },
      props: { 'dgonmej-ui-segmented-control': { options: views } },
      js: {
        es: `control.options = [\n  { value: 'day', label: 'Día' },\n  { value: 'week', label: 'Semana' },\n  { value: 'month', label: 'Mes' },\n];`,
        en: `control.options = [\n  { value: 'day', label: 'Day' },\n  { value: 'week', label: 'Week' },\n  { value: 'month', label: 'Month' },\n];`,
      },
      log: true,
    },
    {
      id: 'iconos',
      title: { es: 'Solo iconos', en: 'Icons only' },
      text: {
        es: 'Con `hideLabel` se ve el icono y el lector de pantalla sigue leyendo el texto.',
        en: 'With `hideLabel` the icon shows and screen readers still read the text.',
      },
      html: {
        es: `<dgonmej-ui-segmented-control label="Mostrar como" value="list" size="small"></dgonmej-ui-segmented-control>`,
        en: `<dgonmej-ui-segmented-control label="Show as" value="list" size="small"></dgonmej-ui-segmented-control>`,
      },
      props: { 'dgonmej-ui-segmented-control': { options: icons } },
      js: {
        es: `control.options = [\n  { value: 'list', label: 'Lista', icon: 'list', hideLabel: true },\n  { value: 'calendar', label: 'Calendario', icon: 'calendar', hideLabel: true },\n];`,
        en: `control.options = [\n  { value: 'list', label: 'List', icon: 'list', hideLabel: true },\n  { value: 'calendar', label: 'Calendar', icon: 'calendar', hideLabel: true },\n];`,
      },
    },
  ],
  a11y: {
    es: [
      'Roles `radiogroup` y `radio` con `aria-checked`: se anuncia como un grupo de opciones.',
      'Flechas izquierda/derecha (y arriba/abajo) para cambiar de segmento.',
      'Con `prefers-reduced-motion`, el indicador cambia sin deslizarse.',
    ],
    en: [
      '`radiogroup` and `radio` roles with `aria-checked`: announced as a group of options.',
      'Left/right (and up/down) arrows switch segments.',
      'With `prefers-reduced-motion`, the indicator changes without sliding.',
    ],
  },
};
