export default {
  slug: 'text-field',
  group: 'forms',
  name: { es: 'Campo de texto', en: 'Text field' },
  summary: {
    es: 'Entrada de una línea con etiqueta, ayuda y error. Pone el icono adecuado a cada tipo (búsqueda, fechas, horas, año y contraseña) y participa en `<form>` como un input nativo.',
    en: 'Single-line input with label, helper and error. It adds the right icon for each type (search, dates, times, year and password) and takes part in `<form>` like a native input.',
  },
  props: {
    label: { es: 'Etiqueta visible, unida al campo (al pulsarla se enfoca).', en: 'Visible label, tied to the input (clicking it focuses the field).' },
    name: { es: 'Nombre con el que se envía en el formulario.', en: 'Name used when the form is submitted.' },
    value: { es: 'Valor actual. Se actualiza al escribir.', en: 'Current value. Updated as the user types.' },
    type: {
      values: ['text', 'email', 'password', 'search', 'tel', 'url', 'number', 'date', 'time', 'month', 'week', 'datetime-local', 'year'],
      es: 'Tipo de entrada. Las fechas y horas abren el selector del sistema (en móvil, la rueda de iOS o Android); `year` es un campo de 4 cifras, que no existe como tipo nativo; `password` añade el botón para ver la contraseña.',
      en: 'Input type. Dates and times open the system picker (on mobile, the iOS or Android wheel); `year` is a 4-digit field, which doesn’t exist natively; `password` adds a show-password button.',
    },
    placeholder: { es: 'Texto de ejemplo cuando está vacío. No sustituye a la etiqueta.', en: 'Example text while empty. It doesn’t replace the label.' },
    helper: { es: 'Ayuda bajo el campo, unida con `aria-describedby`.', en: 'Helper text below the field, linked with `aria-describedby`.' },
    error: {
      es: 'Mensaje de error. Si tiene texto, el campo se marca como inválido (`aria-invalid` y el atributo `invalid` en el host, para tus estilos).',
      en: 'Error message. When set, the field is marked invalid (`aria-invalid`, plus an `invalid` attribute on the host for your styles).',
    },
    autocomplete: { es: 'Pista de autocompletado, como en `<input>` (`email`, `name`, `current-password`…).', en: 'Autofill hint, as in `<input>` (`email`, `name`, `current-password`…).' },
    required: { es: 'Obligatorio: el formulario no se envía vacío.', en: 'Required: the form won’t submit while empty.' },
    disabled: { es: 'Desactivado: ni se edita ni se envía.', en: 'Disabled: neither editable nor submitted.' },
    clearable: { es: 'Muestra un botón para vaciar el campo cuando tiene texto.', en: 'Shows a button to clear the field when it has text.' },
    noIcon: { es: 'Quita el icono automático del tipo.', en: 'Removes the automatic type icon.' },
    min: { es: 'Mínimo, para números, fechas y horas.', en: 'Minimum, for numbers, dates and times.' },
    max: { es: 'Máximo, para números, fechas y horas.', en: 'Maximum, for numbers, dates and times.' },
    step: { es: 'Paso, para números y horas.', en: 'Step, for numbers and times.' },
    size: { values: ['small', 'medium', 'large'], es: 'Altura del campo.', en: 'Field height.' },
    variant: {
      values: ['filled', 'outlined'],
      es: 'filled: relleno suave, como en iOS; outlined: borde fino, para fondos con color.',
      en: 'filled: soft fill, as in iOS; outlined: thin border, for coloured backgrounds.',
    },
  },
  events: {
    'ui-input': { detail: '{ value }', es: 'Con cada tecla.', en: 'On every keystroke.' },
    'ui-change': { detail: '{ value }', es: 'Al confirmar el valor: al salir del campo, con Intro o al vaciarlo con el botón.', en: 'When the value is committed: on blur, on Enter or when cleared with the button.' },
  },
  methods: [
    { name: 'focus(options)', es: 'Lleva el foco al control. Admite las opciones del `focus()` nativo, como `preventScroll`.', en: 'Moves focus to the control. Takes the native `focus()` options, such as `preventScroll`.' },
  ],
  parts: {
    field: { es: 'La caja del campo (fondo, borde y radio).', en: 'The field box (background, border and radius).' },
    input: { es: 'El `<input>` nativo.', en: 'The native `<input>`.' },
  },
  examples: [
    {
      id: 'basico',
      title: { es: 'Etiqueta, ayuda y error', en: 'Label, helper and error' },
      text: {
        es: 'El error dice qué ha pasado y cómo arreglarlo. Escribe en el primero para ver los eventos.',
        en: 'The error says what went wrong and how to fix it. Type in the first one to see the events.',
      },
      stack: true,
      html: {
        es: `<dgonmej-ui-text-field label="Nombre" name="name" autocomplete="name" helper="Como quieres que te llamemos" clearable></dgonmej-ui-text-field>
<dgonmej-ui-text-field label="Correo" name="email" type="email" value="lucia@" error="Falta el dominio: por ejemplo, lucia@correo.com"></dgonmej-ui-text-field>`,
        en: `<dgonmej-ui-text-field label="Name" name="name" autocomplete="name" helper="What should we call you?" clearable></dgonmej-ui-text-field>
<dgonmej-ui-text-field label="Email" name="email" type="email" value="lucia@" error="The domain is missing: for example, lucia@mail.com"></dgonmej-ui-text-field>`,
      },
      log: true,
    },
    {
      id: 'tipos',
      title: { es: 'Iconos según el tipo', en: 'Icons by type' },
      text: {
        es: 'El calendario y el reloj abren el selector del sistema. year no existe en HTML: aquí es un campo numérico de 4 cifras.',
        en: 'The calendar and clock open the system picker. year doesn’t exist in HTML: here it’s a 4-digit numeric field.',
      },
      grid: true,
      html: {
        es: `<dgonmej-ui-text-field label="Buscar" type="search" placeholder="Canciones, artistas…"></dgonmej-ui-text-field>
<dgonmej-ui-text-field label="Contraseña" type="password" value="lima-1998"></dgonmej-ui-text-field>
<dgonmej-ui-text-field label="Fecha" type="date"></dgonmej-ui-text-field>
<dgonmej-ui-text-field label="Hora" type="time"></dgonmej-ui-text-field>
<dgonmej-ui-text-field label="Año" type="year" value="1998"></dgonmej-ui-text-field>
<dgonmej-ui-text-field label="Cantidad" type="number" min="1" max="10" value="2"></dgonmej-ui-text-field>`,
        en: `<dgonmej-ui-text-field label="Search" type="search" placeholder="Songs, artists…"></dgonmej-ui-text-field>
<dgonmej-ui-text-field label="Password" type="password" value="lime-1998"></dgonmej-ui-text-field>
<dgonmej-ui-text-field label="Date" type="date"></dgonmej-ui-text-field>
<dgonmej-ui-text-field label="Time" type="time"></dgonmej-ui-text-field>
<dgonmej-ui-text-field label="Year" type="year" value="1998"></dgonmej-ui-text-field>
<dgonmej-ui-text-field label="Quantity" type="number" min="1" max="10" value="2"></dgonmej-ui-text-field>`,
      },
    },
    {
      id: 'variantes',
      title: { es: 'Variantes y tamaños', en: 'Variants and sizes' },
      stack: true,
      html: {
        es: `<dgonmej-ui-text-field label="Relleno (filled)" size="small" placeholder="Pequeño"></dgonmej-ui-text-field>
<dgonmej-ui-text-field label="Con borde (outlined)" variant="outlined" placeholder="Mediano"></dgonmej-ui-text-field>
<dgonmej-ui-text-field label="Desactivado" value="No se puede editar" disabled></dgonmej-ui-text-field>`,
        en: `<dgonmej-ui-text-field label="Filled" size="small" placeholder="Small"></dgonmej-ui-text-field>
<dgonmej-ui-text-field label="Outlined" variant="outlined" placeholder="Medium"></dgonmej-ui-text-field>
<dgonmej-ui-text-field label="Disabled" value="Can’t be edited" disabled></dgonmej-ui-text-field>`,
      },
    },
    {
      id: 'formulario',
      title: { es: 'Dentro de un formulario', en: 'Inside a form' },
      text: {
        es: 'Es un control de formulario de verdad: entra en `FormData`, respeta `required` y se vacía con `form.reset()`.',
        en: 'It’s a real form control: it shows up in `FormData`, honours `required` and is cleared by `form.reset()`.',
      },
      code: {
        es: `<form id="alta">
  <dgonmej-ui-text-field label="Correo" name="email" type="email" required></dgonmej-ui-text-field>
  <button type="submit">Darme de alta</button>
</form>

<script type="module">
  document.getElementById('alta').addEventListener('submit', (e) => {
    e.preventDefault();
    const datos = new FormData(e.target); // { email: '…' }
  });
</script>`,
        en: `<form id="signup">
  <dgonmej-ui-text-field label="Email" name="email" type="email" required></dgonmej-ui-text-field>
  <button type="submit">Sign me up</button>
</form>

<script type="module">
  document.getElementById('signup').addEventListener('submit', (e) => {
    e.preventDefault();
    const data = new FormData(e.target); // { email: '…' }
  });
</script>`,
      },
    },
  ],
  a11y: {
    es: [
      'La etiqueta, la ayuda y el error están unidos al `<input>` (`for`, `aria-describedby`, `aria-invalid`).',
      'El error lleva icono además de color, para no depender solo del rojo.',
      'El botón de ver contraseña y el de vaciar tienen nombre accesible y se alcanzan con el teclado.',
      'Los textos internos (ver contraseña, vaciar, abrir calendario) salen en el idioma del atributo `lang` más cercano.',
    ],
    en: [
      'Label, helper and error are tied to the `<input>` (`for`, `aria-describedby`, `aria-invalid`).',
      'The error has an icon as well as colour, so it doesn’t rely on red alone.',
      'The show-password and clear buttons have accessible names and are keyboard reachable.',
      'Built-in labels (show password, clear, open calendar) follow the nearest `lang` attribute.',
    ],
  },
};
