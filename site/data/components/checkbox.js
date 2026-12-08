export default {
  slug: 'checkbox',
  group: 'forms',
  name: { es: 'Checkbox', en: 'Checkbox' },
  summary: {
    es: 'Casilla con apariencia propia sobre un input nativo, con animación al marcar. Participa en `<form>`.',
    en: 'Checkbox with its own look over a native input, with a check animation. It takes part in `<form>`.',
  },
  props: {
    checked: { es: 'Marcada.', en: 'Checked.' },
    disabled: { es: 'Desactivada.', en: 'Disabled.' },
    name: { es: 'Nombre con el que se envía.', en: 'Name used on submit.' },
    value: { es: 'Valor que se envía si está marcada.', en: 'Value submitted when checked.' },
  },
  events: { 'ui-change': { detail: '{ checked }', es: 'Al marcar o desmarcar.', en: 'When checked or unchecked.' } },
  methods: [
    { name: 'focus(options)', es: 'Lleva el foco al control. Admite las opciones del `focus()` nativo, como `preventScroll`.', en: 'Moves focus to the control. Takes the native `focus()` options, such as `preventScroll`.' },
  ],
  parts: { box: { es: 'El cuadrado de la casilla.', en: 'The checkbox square.' } },
  slots: [{ name: '', es: 'La etiqueta (puede llevar enlaces).', en: 'The label (it can contain links).' }],
  examples: [
    {
      id: 'basico',
      title: { es: 'Opciones y condiciones', en: 'Options and terms' },
      stack: true,
      html: {
        es: `<dgonmej-ui-checkbox name="news" checked>Recibir novedades una vez al mes</dgonmej-ui-checkbox>
<dgonmej-ui-checkbox name="terms" value="yes">Acepto las <a href="#api">condiciones</a></dgonmej-ui-checkbox>
<dgonmej-ui-checkbox disabled checked>Cuenta verificada</dgonmej-ui-checkbox>`,
        en: `<dgonmej-ui-checkbox name="news" checked>Get news once a month</dgonmej-ui-checkbox>
<dgonmej-ui-checkbox name="terms" value="yes">I accept the <a href="#api">terms</a></dgonmej-ui-checkbox>
<dgonmej-ui-checkbox disabled checked>Verified account</dgonmej-ui-checkbox>`,
      },
      log: true,
    },
  ],
  a11y: {
    es: [
      'Es un `<input type="checkbox">` nativo dentro de un `<label>`: teclado y lectores de pantalla como siempre.',
      'Toda la etiqueta es zona de toque.',
      'Con `prefers-reduced-motion`, la marca aparece sin animación.',
    ],
    en: [
      'It’s a native `<input type="checkbox">` inside a `<label>`: keyboard and screen readers as usual.',
      'The whole label is a tap target.',
      'With `prefers-reduced-motion`, the check appears without animation.',
    ],
  },
};
