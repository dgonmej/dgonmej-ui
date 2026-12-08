export default {
  slug: 'switch',
  group: 'forms',
  name: { es: 'Switch', en: 'Switch' },
  summary: {
    es: 'Interruptor estilo iOS para ajustes que se aplican al momento. El texto del slot es su etiqueta. Participa en `<form>` y envía «on» cuando está activado.',
    en: 'iOS-style toggle for settings that apply instantly. The slot text is its label. It takes part in `<form>` and submits “on” when checked.',
  },
  props: {
    checked: { es: 'Activado.', en: 'On.' },
    disabled: { es: 'Desactivado.', en: 'Disabled.' },
    name: { es: 'Nombre con el que se envía.', en: 'Name used on submit.' },
    size: { values: ['small', 'medium'], es: 'Tamaño.', en: 'Size.' },
  },
  events: { 'ui-change': { detail: '{ checked }', es: 'Al cambiar.', en: 'When toggled.' } },
  methods: [
    { name: 'focus(options)', es: 'Lleva el foco al control. Admite las opciones del `focus()` nativo, como `preventScroll`.', en: 'Moves focus to the control. Takes the native `focus()` options, such as `preventScroll`.' },
  ],
  parts: {
    track: { es: 'El carril.', en: 'The track.' },
    thumb: { es: 'La bola que se desliza.', en: 'The sliding thumb.' },
  },
  slots: [{ name: '', es: 'La etiqueta.', en: 'The label.' }],
  examples: [
    {
      id: 'basico',
      title: { es: 'Ajustes', en: 'Settings' },
      text: {
        es: 'Para algo que se aplica ya. Si hay que pulsar «Guardar» después, mejor una casilla.',
        en: 'For something that applies right away. If people must press “Save” afterwards, use a checkbox.',
      },
      stack: true,
      html: {
        es: `<dgonmej-ui-switch name="wifi" checked>Wi-Fi</dgonmej-ui-switch>
<dgonmej-ui-switch name="bluetooth">Bluetooth</dgonmej-ui-switch>
<dgonmej-ui-switch size="small" checked>Pequeño</dgonmej-ui-switch>
<dgonmej-ui-switch disabled>Modo avión (no disponible)</dgonmej-ui-switch>`,
        en: `<dgonmej-ui-switch name="wifi" checked>Wi-Fi</dgonmej-ui-switch>
<dgonmej-ui-switch name="bluetooth">Bluetooth</dgonmej-ui-switch>
<dgonmej-ui-switch size="small" checked>Small</dgonmej-ui-switch>
<dgonmej-ui-switch disabled>Airplane mode (unavailable)</dgonmej-ui-switch>`,
      },
      log: true,
    },
  ],
  a11y: {
    es: [
      'Rol `switch` con `aria-checked`: se anuncia como interruptor, activado o no.',
      'Es un botón: Espacio o Intro lo cambian, y la etiqueta forma parte de la zona de toque.',
      'Con `prefers-reduced-motion`, la bola cambia sin deslizarse.',
    ],
    en: [
      '`switch` role with `aria-checked`: announced as a switch, on or off.',
      'It’s a button: Space or Enter toggles it, and the label is part of the tap target.',
      'With `prefers-reduced-motion`, the thumb changes without sliding.',
    ],
  },
};
