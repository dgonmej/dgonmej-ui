const options = {
  es: [
    { value: 'es', label: 'España' },
    { value: 'pt', label: 'Portugal' },
    { value: 'fr', label: 'Francia' },
    { value: 'it', label: 'Italia', disabled: true },
  ],
  en: [
    { value: 'es', label: 'Spain' },
    { value: 'pt', label: 'Portugal' },
    { value: 'fr', label: 'France' },
    { value: 'it', label: 'Italy', disabled: true },
  ],
};

export default {
  slug: 'select',
  group: 'forms',
  name: { es: 'Select', en: 'Select' },
  summary: {
    es: 'Desplegable con apariencia propia sobre un `<select>` nativo: en el móvil abre el selector del sistema. Participa en `<form>`.',
    en: 'Dropdown with its own look over a native `<select>`: on mobile it opens the system picker. It takes part in `<form>`.',
  },
  props: {
    label: { es: 'Etiqueta visible.', en: 'Visible label.' },
    name: { es: 'Nombre con el que se envía.', en: 'Name used on submit.' },
    value: { es: 'Valor elegido.', en: 'Selected value.' },
    placeholder: { es: 'Texto cuando no hay nada elegido («Elige uno»).', en: 'Text while nothing is selected (“Choose one”).' },
    helper: { es: 'Ayuda bajo el campo.', en: 'Helper text below the field.' },
    options: { es: 'Las opciones: `[{ value, label, disabled? }]`. Es un array: propiedad JS.', en: 'The options: `[{ value, label, disabled? }]`. It’s an array: JS property.' },
    required: { es: 'Obligatorio.', en: 'Required.' },
    disabled: { es: 'Desactivado.', en: 'Disabled.' },
    size: { values: ['small', 'medium', 'large'], es: 'Altura del campo.', en: 'Field height.' },
    variant: { values: ['filled', 'outlined'], es: 'filled: relleno suave; outlined: borde fino.', en: 'filled: soft fill; outlined: thin border.' },
  },
  events: { 'ui-change': { detail: '{ value }', es: 'Al elegir otra opción.', en: 'When another option is chosen.' } },
  methods: [
    { name: 'focus(options)', es: 'Lleva el foco al control. Admite las opciones del `focus()` nativo, como `preventScroll`.', en: 'Moves focus to the control. Takes the native `focus()` options, such as `preventScroll`.' },
  ],
  parts: {
    field: { es: 'La caja del campo.', en: 'The field box.' },
    select: { es: 'El `<select>` nativo.', en: 'The native `<select>`.' },
  },
  examples: [
    {
      id: 'basico',
      title: { es: 'Con marcador y ayuda', en: 'With placeholder and helper' },
      stack: true,
      html: {
        es: `<dgonmej-ui-select label="País" name="country" placeholder="Elige uno" helper="Para calcular el envío"></dgonmej-ui-select>
<dgonmej-ui-select label="País (con borde)" variant="outlined" value="pt"></dgonmej-ui-select>`,
        en: `<dgonmej-ui-select label="Country" name="country" placeholder="Choose one" helper="To work out shipping"></dgonmej-ui-select>
<dgonmej-ui-select label="Country (outlined)" variant="outlined" value="pt"></dgonmej-ui-select>`,
      },
      props: { 'dgonmej-ui-select': { options } },
      js: {
        es: `select.options = [\n  { value: 'es', label: 'España' },\n  { value: 'pt', label: 'Portugal' },\n  { value: 'fr', label: 'Francia' },\n  { value: 'it', label: 'Italia', disabled: true },\n];`,
        en: `select.options = [\n  { value: 'es', label: 'Spain' },\n  { value: 'pt', label: 'Portugal' },\n  { value: 'fr', label: 'France' },\n  { value: 'it', label: 'Italy', disabled: true },\n];`,
      },
      log: true,
    },
  ],
  a11y: {
    es: [
      'Es un `<select>` nativo: teclado, lectores de pantalla y el selector del móvil funcionan como siempre.',
      'La ayuda va unida con `aria-describedby`.',
      'Con más de 7 u 8 opciones, o si hay que buscar, piensa en otra cosa (un campo con búsqueda).',
    ],
    en: [
      'It’s a native `<select>`: keyboard, screen readers and the mobile picker work as usual.',
      'The helper is linked with `aria-describedby`.',
      'With more than 7 or 8 options, or when people need to search, consider something else (a search field).',
    ],
  },
};
