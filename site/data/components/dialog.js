const call = (target, method, args) => JSON.stringify({ target, method, ...(args ? { args } : {}) });

export default {
  slug: 'dialog',
  group: 'overlays',
  name: { es: 'Diálogo', en: 'Dialog' },
  summary: {
    es: 'Ventana modal sobre un `<dialog>` nativo: foco atrapado, Esc para cerrar, fondo difuminado y capa superior del navegador. Para confirmar algo importante sin salir de la página.',
    en: 'Modal window over a native `<dialog>`: trapped focus, Esc to close, blurred backdrop and the browser’s top layer. To confirm something important without leaving the page.',
  },
  props: {
    open: { es: 'Si está abierto. `show()` y `close()` hacen lo mismo con menos código.', en: 'Whether it’s open. `show()` and `close()` do the same with less code.' },
    heading: { es: 'Título. Es el nombre accesible del diálogo.', en: 'Title. It’s the dialog’s accessible name.' },
    description: { es: 'Texto bajo el título, unido con `aria-describedby`.', en: 'Text below the title, linked with `aria-describedby`.' },
    lightDismiss: { es: 'Se cierra también al pulsar fuera.', en: 'Also closes when clicking outside.' },
    size: { values: ['small', 'medium', 'large'], es: 'Ancho máximo.', en: 'Maximum width.' },
    inline: {
      es: 'Se muestra abierto dentro de la página, sin modal ni fondo. Para previsualizar o documentar (como aquí).',
      en: 'Shown open inside the page, without modal or backdrop. For previews or docs (like here).',
    },
  },
  events: {
    'ui-close': {
      detail: '{ returnValue }',
      es: 'Al cerrarse. `returnValue` es el valor del `data-close` pulsado, `cancel` con Esc o `dismiss` al pulsar fuera.',
      en: 'When it closes. `returnValue` is the pressed `data-close` value, `cancel` with Esc or `dismiss` when clicking outside.',
    },
  },
  methods: [
    { name: 'show()', es: 'Lo abre.', en: 'Opens it.' },
    { name: 'close(valor)', es: 'Lo cierra con ese `returnValue`.', en: 'Closes it with that `returnValue`.' },
  ],
  parts: {
    dialog: { es: 'La ventana.', en: 'The window.' },
    header: { es: 'Título y descripción.', en: 'Title and description.' },
    body: { es: 'El contenido.', en: 'The content.' },
    actions: { es: 'La fila de botones.', en: 'The button row.' },
  },
  slots: [
    { name: '', es: 'Contenido opcional bajo la descripción.', en: 'Optional content below the description.' },
    {
      name: 'actions',
      es: 'Los botones. Cualquier elemento con `data-close` cierra el diálogo y su valor llega como `returnValue`.',
      en: 'The buttons. Any element with `data-close` closes the dialog and its value arrives as `returnValue`.',
    },
  ],
  examples: [
    {
      id: 'confirmar',
      title: { es: 'Confirmar una acción', en: 'Confirming an action' },
      text: {
        es: 'El botón destructivo dice exactamente qué pasa. Abre el diálogo y ciérralo de varias formas para ver el `returnValue`.',
        en: 'The destructive button says exactly what happens. Open it and close it in different ways to see the `returnValue`.',
      },
      html: {
        es: `<dgonmej-ui-button variant="danger" data-call='${call('dgonmej-ui-dialog', 'show')}'>Eliminar factura</dgonmej-ui-button>
<dgonmej-ui-dialog heading="¿Eliminar la factura 0042?" description="Se borrará para siempre y no se podrá recuperar." size="small">
  <dgonmej-ui-button slot="actions" variant="secondary" data-close>Cancelar</dgonmej-ui-button>
  <dgonmej-ui-button slot="actions" variant="danger" data-close="confirm">Eliminar</dgonmej-ui-button>
</dgonmej-ui-dialog>`,
        en: `<dgonmej-ui-button variant="danger" data-call='${call('dgonmej-ui-dialog', 'show')}'>Delete invoice</dgonmej-ui-button>
<dgonmej-ui-dialog heading="Delete invoice 0042?" description="It will be deleted for good and can’t be recovered." size="small">
  <dgonmej-ui-button slot="actions" variant="secondary" data-close>Cancel</dgonmej-ui-button>
  <dgonmej-ui-button slot="actions" variant="danger" data-close="confirm">Delete</dgonmej-ui-button>
</dgonmej-ui-dialog>`,
      },
      code: {
        es: `<dgonmej-ui-button id="eliminar" variant="danger">Eliminar factura</dgonmej-ui-button>
<dgonmej-ui-dialog id="confirmar" heading="¿Eliminar la factura 0042?"
  description="Se borrará para siempre y no se podrá recuperar." size="small">
  <dgonmej-ui-button slot="actions" variant="secondary" data-close>Cancelar</dgonmej-ui-button>
  <dgonmej-ui-button slot="actions" variant="danger" data-close="confirm">Eliminar</dgonmej-ui-button>
</dgonmej-ui-dialog>`,
        en: `<dgonmej-ui-button id="delete" variant="danger">Delete invoice</dgonmej-ui-button>
<dgonmej-ui-dialog id="confirm" heading="Delete invoice 0042?"
  description="It will be deleted for good and can’t be recovered." size="small">
  <dgonmej-ui-button slot="actions" variant="secondary" data-close>Cancel</dgonmej-ui-button>
  <dgonmej-ui-button slot="actions" variant="danger" data-close="confirm">Delete</dgonmej-ui-button>
</dgonmej-ui-dialog>`,
      },
      js: {
        es: `eliminar.addEventListener('ui-click', () => confirmar.show());
confirmar.addEventListener('ui-close', (e) => {
  if (e.detail.returnValue === 'confirm') borrarFactura();
});`,
        en: `deleteButton.addEventListener('ui-click', () => confirm.show());
confirm.addEventListener('ui-close', (e) => {
  if (e.detail.returnValue === 'confirm') deleteInvoice();
});`,
      },
      log: true,
    },
    {
      id: 'en-linea',
      title: { es: 'Dentro de la página', en: 'Inside the page' },
      text: {
        es: 'Con `inline` se ve abierto y sin fondo, útil para enseñarlo en una guía de estilo.',
        en: 'With `inline` it shows open and without a backdrop, handy for a style guide.',
      },
      narrow: true,
      html: {
        es: `<dgonmej-ui-dialog inline heading="Guardar los cambios" description="Tienes cambios sin guardar en este borrador.">
  <dgonmej-ui-button slot="actions" variant="ghost">Descartar</dgonmej-ui-button>
  <dgonmej-ui-button slot="actions">Guardar</dgonmej-ui-button>
</dgonmej-ui-dialog>`,
        en: `<dgonmej-ui-dialog inline heading="Save changes" description="You have unsaved changes in this draft.">
  <dgonmej-ui-button slot="actions" variant="ghost">Discard</dgonmej-ui-button>
  <dgonmej-ui-button slot="actions">Save</dgonmej-ui-button>
</dgonmej-ui-dialog>`,
      },
    },
  ],
  a11y: {
    es: [
      'Es un `<dialog>` modal nativo: el foco queda dentro, Esc lo cierra y el resto de la página queda inerte.',
      'El título y la descripción le dan nombre y descripción accesibles.',
      'Al cerrarse, el foco vuelve al elemento que lo abrió.',
      'Con `prefers-reduced-motion`, aparece con un fundido, sin escalado.',
    ],
    en: [
      'It’s a native modal `<dialog>`: focus stays inside, Esc closes it and the rest of the page is inert.',
      'Title and description give it an accessible name and description.',
      'When it closes, focus returns to the element that opened it.',
      'With `prefers-reduced-motion`, it fades in without scaling.',
    ],
  },
};
