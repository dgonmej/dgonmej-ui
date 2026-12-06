const call = (args) => JSON.stringify({ target: 'dgonmej-ui-toast', method: 'show', args });

export default {
  slug: 'toast',
  group: 'overlays',
  name: { es: 'Toast', en: 'Toast' },
  summary: {
    es: 'Avisos breves de vidrio que aparecen y se van solos. Se pone uno en la página y se lanza con `show()`; seis posiciones.',
    en: 'Short glass notices that appear and go away on their own. Put one on the page and fire it with `show()`; six positions.',
  },
  props: {
    placement: {
      values: ['top', 'bottom', 'top-start', 'top-end', 'bottom-start', 'bottom-end'],
      es: 'Dónde salen. top y bottom, centrados; *-start y *-end, en las esquinas.',
      en: 'Where they show. top and bottom are centred; *-start and *-end go in the corners.',
    },
  },
  methods: [
    {
      name: "show(texto, { variant, duration })",
      es: 'Lanza un aviso. `variant`: `info`, `success`, `warning` o `danger`; `duration` en ms (por defecto 3500; 0 = no se cierra solo). Devuelve su id.',
      en: 'Fires a notice. `variant`: `info`, `success`, `warning` or `danger`; `duration` in ms (3500 by default; 0 = stays). Returns its id.',
    },
    { name: 'dismiss(id)', es: 'Cierra un aviso concreto.', en: 'Closes a given notice.' },
  ],
  parts: { toast: { es: 'Cada aviso.', en: 'Each notice.' } },
  examples: [
    {
      id: 'variantes',
      title: { es: 'Lanzar avisos', en: 'Firing notices' },
      text: {
        es: 'Textos cortos que confirman lo que acaba de pasar. Para errores que bloquean, mejor un mensaje junto al problema.',
        en: 'Short texts confirming what just happened. For blocking errors, prefer a message next to the problem.',
      },
      html: {
        es: `<dgonmej-ui-toast placement="bottom"></dgonmej-ui-toast>
<dgonmej-ui-button data-call='${call(['Cambios guardados', { variant: 'success' }])}'>Guardar</dgonmej-ui-button>
<dgonmej-ui-button variant="secondary" data-call='${call(['Copiado al portapapeles'])}'>Copiar enlace</dgonmej-ui-button>
<dgonmej-ui-button variant="ghost" data-call='${call(['Sin conexión: lo guardaremos al volver', { variant: 'warning', duration: 5000 }])}'>Simular desconexión</dgonmej-ui-button>`,
        en: `<dgonmej-ui-toast placement="bottom"></dgonmej-ui-toast>
<dgonmej-ui-button data-call='${call(['Changes saved', { variant: 'success' }])}'>Save</dgonmej-ui-button>
<dgonmej-ui-button variant="secondary" data-call='${call(['Copied to clipboard'])}'>Copy link</dgonmej-ui-button>
<dgonmej-ui-button variant="ghost" data-call='${call(['Offline: we’ll save it when you’re back', { variant: 'warning', duration: 5000 }])}'>Simulate going offline</dgonmej-ui-button>`,
      },
      code: { es: `<dgonmej-ui-toast id="avisos" placement="bottom"></dgonmej-ui-toast>`, en: `<dgonmej-ui-toast id="toasts" placement="bottom"></dgonmej-ui-toast>` },
      js: {
        es: `const avisos = document.getElementById('avisos');
avisos.show('Cambios guardados', { variant: 'success' });
avisos.show('Sin conexión: lo guardaremos al volver', { variant: 'warning', duration: 5000 });`,
        en: `const toasts = document.getElementById('toasts');
toasts.show('Changes saved', { variant: 'success' });
toasts.show('Offline: we’ll save it when you’re back', { variant: 'warning', duration: 5000 });`,
      },
    },
  ],
  a11y: {
    es: [
      'Los avisos `danger` se anuncian de inmediato (`role="alert"`); el resto, sin interrumpir (`role="status"`).',
      'Cada aviso tiene un botón de cerrar con nombre accesible.',
      'No pongas en un toast nada que haya que leer sí o sí: se va solo.',
    ],
    en: [
      '`danger` notices are announced immediately (`role="alert"`); the rest without interrupting (`role="status"`).',
      'Each notice has a close button with an accessible name.',
      'Don’t put anything in a toast that must be read: it goes away by itself.',
    ],
  },
};
