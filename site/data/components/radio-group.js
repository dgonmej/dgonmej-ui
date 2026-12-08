const plans = {
  es: [
    { value: 'free', label: 'Gratis', description: 'Para probar, con un proyecto.' },
    { value: 'pro', label: 'Pro', description: 'Proyectos ilimitados y soporte en un día.' },
    { value: 'team', label: 'Equipo', description: 'Próximamente.', disabled: true },
  ],
  en: [
    { value: 'free', label: 'Free', description: 'To try it out, with one project.' },
    { value: 'pro', label: 'Pro', description: 'Unlimited projects and next-day support.' },
    { value: 'team', label: 'Team', description: 'Coming soon.', disabled: true },
  ],
};

export default {
  slug: 'radio-group',
  group: 'forms',
  name: { es: 'Grupo de radios', en: 'Radio group' },
  summary: {
    es: 'Una opción entre varias, con descripción opcional en cada una. Radios nativos con apariencia propia; participa en `<form>`.',
    en: 'One option out of several, each with an optional description. Native radios with their own look; it takes part in `<form>`.',
  },
  props: {
    label: { es: 'Título del grupo (la pregunta).', en: 'Group title (the question).' },
    name: { es: 'Nombre con el que se envía.', en: 'Name used on submit.' },
    value: { es: 'Valor elegido.', en: 'Selected value.' },
    options: {
      es: 'Las opciones: `[{ value, label, description?, disabled? }]`. Es un array: propiedad JS.',
      en: 'The options: `[{ value, label, description?, disabled? }]`. It’s an array: JS property.',
    },
    disabled: { es: 'Desactiva todo el grupo.', en: 'Disables the whole group.' },
  },
  events: { 'ui-change': { detail: '{ value }', es: 'Al elegir otra opción.', en: 'When another option is chosen.' } },
  methods: [
    { name: 'focus(options)', es: 'Lleva el foco a la opción elegida o, si no hay, a la primera disponible. Admite las opciones del `focus()` nativo.', en: 'Moves focus to the chosen option or, if there is none, to the first available one. Takes the native `focus()` options.' },
  ],
  parts: {
    group: { es: 'El contenedor del grupo.', en: 'The group container.' },
    option: { es: 'Cada opción.', en: 'Each option.' },
  },
  examples: [
    {
      id: 'planes',
      title: { es: 'Con descripciones', en: 'With descriptions' },
      text: {
        es: 'Para 2 a 5 opciones que conviene ver a la vez. Prueba con las flechas del teclado.',
        en: 'For 2 to 5 options worth seeing at once. Try the arrow keys.',
      },
      stack: true,
      html: {
        es: `<dgonmej-ui-radio-group label="Plan" name="plan" value="pro"></dgonmej-ui-radio-group>`,
        en: `<dgonmej-ui-radio-group label="Plan" name="plan" value="pro"></dgonmej-ui-radio-group>`,
      },
      props: { 'dgonmej-ui-radio-group': { options: plans } },
      js: {
        es: `group.options = [\n  { value: 'free', label: 'Gratis', description: 'Para probar, con un proyecto.' },\n  { value: 'pro', label: 'Pro', description: 'Proyectos ilimitados y soporte en un día.' },\n  { value: 'team', label: 'Equipo', description: 'Próximamente.', disabled: true },\n];`,
        en: `group.options = [\n  { value: 'free', label: 'Free', description: 'To try it out, with one project.' },\n  { value: 'pro', label: 'Pro', description: 'Unlimited projects and next-day support.' },\n  { value: 'team', label: 'Team', description: 'Coming soon.', disabled: true },\n];`,
      },
      log: true,
    },
  ],
  a11y: {
    es: [
      'Radios nativos en un `<fieldset>` con el título como `<legend>`: las flechas cambian de opción, como siempre.',
      'La descripción se lee junto a cada opción.',
      'Las opciones desactivadas se ven, pero no se pueden elegir.',
    ],
    en: [
      'Native radios in a `<fieldset>` with the title as its `<legend>`: arrow keys move between options, as usual.',
      'Each description is read together with its option.',
      'Disabled options are visible but can’t be chosen.',
    ],
  },
};
