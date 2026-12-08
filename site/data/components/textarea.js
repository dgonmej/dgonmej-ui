export default {
  slug: 'textarea',
  group: 'forms',
  name: { es: 'Área de texto', en: 'Textarea' },
  summary: {
    es: 'Texto de varias líneas con etiqueta, ayuda y error. Puede crecer con el contenido y contar caracteres; participa en `<form>` como un textarea nativo.',
    en: 'Multi-line text with label, helper and error. It can grow with its content and count characters; it takes part in `<form>` like a native textarea.',
  },
  props: {
    label: { es: 'Etiqueta visible, unida al campo.', en: 'Visible label, tied to the field.' },
    name: { es: 'Nombre con el que se envía en el formulario.', en: 'Name used when the form is submitted.' },
    value: { es: 'Texto actual.', en: 'Current text.' },
    placeholder: { es: 'Texto de ejemplo cuando está vacío.', en: 'Example text while empty.' },
    helper: { es: 'Ayuda bajo el campo.', en: 'Helper text below the field.' },
    error: { es: 'Mensaje de error; marca el campo como inválido.', en: 'Error message; marks the field invalid.' },
    rows: { es: 'Líneas visibles al empezar.', en: 'Visible lines to start with.' },
    maxRows: { es: 'Con `autoresize`, máximo de líneas antes de que aparezca el scroll.', en: 'With `autoresize`, max lines before scrolling kicks in.' },
    maxlength: { es: 'Límite de caracteres. Muestra un contador.', en: 'Character limit. Shows a counter.' },
    autoresize: { es: 'Crece con el contenido, sin barra de scroll, hasta `max-rows`.', en: 'Grows with the content, without a scrollbar, up to `max-rows`.' },
    variant: { values: ['filled', 'outlined'], es: 'filled: relleno suave; outlined: borde fino.', en: 'filled: soft fill; outlined: thin border.' },
    required: { es: 'Obligatorio.', en: 'Required.' },
    disabled: { es: 'Desactivado: ni se edita ni se envía.', en: 'Disabled: neither editable nor submitted.' },
  },
  events: {
    'ui-input': { detail: '{ value }', es: 'Con cada tecla.', en: 'On every keystroke.' },
    'ui-change': { detail: '{ value }', es: 'Al confirmar el valor (al salir del campo).', en: 'When the value is committed (on blur).' },
  },
  methods: [
    { name: 'focus(options)', es: 'Lleva el foco al control. Admite las opciones del `focus()` nativo, como `preventScroll`.', en: 'Moves focus to the control. Takes the native `focus()` options, such as `preventScroll`.' },
  ],
  parts: {
    field: { es: 'La caja del campo.', en: 'The field box.' },
    textarea: { es: 'El `<textarea>` nativo.', en: 'The native `<textarea>`.' },
  },
  examples: [
    {
      id: 'contador',
      title: { es: 'Crece y cuenta', en: 'Grows and counts' },
      text: {
        es: 'Escribe varias líneas: con `autoresize` el campo crece en vez de mostrar scroll.',
        en: 'Type a few lines: with `autoresize` the field grows instead of scrolling.',
      },
      stack: true,
      html: {
        es: `<dgonmej-ui-textarea label="Mensaje" name="message" placeholder="Cuéntanos qué necesitas" maxlength="280" autoresize max-rows="6" helper="Te respondemos en un día laborable"></dgonmej-ui-textarea>`,
        en: `<dgonmej-ui-textarea label="Message" name="message" placeholder="Tell us what you need" maxlength="280" autoresize max-rows="6" helper="We reply within one working day"></dgonmej-ui-textarea>`,
      },
      log: true,
    },
    {
      id: 'estados',
      title: { es: 'Error y variantes', en: 'Error and variants' },
      stack: true,
      html: {
        es: `<dgonmej-ui-textarea label="Dirección" variant="outlined" rows="2" error="Falta el código postal: añádelo al final"></dgonmej-ui-textarea>
<dgonmej-ui-textarea label="Notas" value="Solo lectura por ahora" disabled rows="2"></dgonmej-ui-textarea>`,
        en: `<dgonmej-ui-textarea label="Address" variant="outlined" rows="2" error="The postcode is missing: add it at the end"></dgonmej-ui-textarea>
<dgonmej-ui-textarea label="Notes" value="Read-only for now" disabled rows="2"></dgonmej-ui-textarea>`,
      },
    },
  ],
  a11y: {
    es: [
      'Etiqueta, ayuda y error unidos al `<textarea>` (`aria-describedby`, `aria-invalid`).',
      'El contador se anuncia con educación (`aria-live="polite"`), sin interrumpir.',
      'El error lleva icono además de color.',
    ],
    en: [
      'Label, helper and error tied to the `<textarea>` (`aria-describedby`, `aria-invalid`).',
      'The counter is announced politely (`aria-live="polite"`), without interrupting.',
      'The error has an icon as well as colour.',
    ],
  },
};
