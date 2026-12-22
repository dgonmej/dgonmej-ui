import dialog from './dialog.js';

const call = (target, method, args) => JSON.stringify({ target, method, ...(args ? { args } : {}) });

export default {
  slug: 'sheet',
  group: 'overlays',
  name: { es: 'Sheet', en: 'Sheet' },
  summary: {
    es: 'La misma API que el diálogo, con otra forma: en el móvil es una hoja que sube desde abajo, estilo iOS, y se cierra arrastrándola; en escritorio se ve centrada.',
    en: 'Same API as the dialog, different shape: on mobile it’s a sheet that slides up from the bottom, iOS style, and closes with a drag; on desktop it’s centred.',
  },
  // Inherits from dgonmej-ui-dialog: properties, event, methods, parts and slots are the same
  props: dialog.props,
  events: dialog.events,
  methods: dialog.methods,
  parts: dialog.parts,
  slots: dialog.slots,
  examples: [
    {
      id: 'filtros',
      title: { es: 'Filtros en el móvil', en: 'Filters on mobile' },
      text: {
        es: 'Ábrela en una pantalla estrecha para ver la hoja; arrástrala hacia abajo para cerrarla.',
        en: 'Open it on a narrow screen to see the sheet; drag it down to close it.',
      },
      html: {
        es: `<dgonmej-ui-button variant="secondary" data-call='${call('dgonmej-ui-sheet', 'show')}'><dgonmej-ui-icon name="sliders"></dgonmej-ui-icon>Filtros</dgonmej-ui-button>
<dgonmej-ui-sheet heading="Filtros" description="Elige qué quieres ver." light-dismiss>
  <dgonmej-ui-switch checked>Solo disponibles</dgonmej-ui-switch>
  <dgonmej-ui-button slot="actions" block data-close="apply">Ver 24 resultados</dgonmej-ui-button>
</dgonmej-ui-sheet>`,
        en: `<dgonmej-ui-button variant="secondary" data-call='${call('dgonmej-ui-sheet', 'show')}'><dgonmej-ui-icon name="sliders"></dgonmej-ui-icon>Filters</dgonmej-ui-button>
<dgonmej-ui-sheet heading="Filters" description="Choose what you want to see." light-dismiss>
  <dgonmej-ui-switch checked>Available only</dgonmej-ui-switch>
  <dgonmej-ui-button slot="actions" block data-close="apply">Show 24 results</dgonmej-ui-button>
</dgonmej-ui-sheet>`,
      },
      code: {
        es: `<dgonmej-ui-sheet id="filtros" heading="Filtros" description="Elige qué quieres ver." light-dismiss>
  <dgonmej-ui-switch checked>Solo disponibles</dgonmej-ui-switch>
  <dgonmej-ui-button slot="actions" block data-close="apply">Ver 24 resultados</dgonmej-ui-button>
</dgonmej-ui-sheet>`,
        en: `<dgonmej-ui-sheet id="filters" heading="Filters" description="Choose what you want to see." light-dismiss>
  <dgonmej-ui-switch checked>Available only</dgonmej-ui-switch>
  <dgonmej-ui-button slot="actions" block data-close="apply">Show 24 results</dgonmej-ui-button>
</dgonmej-ui-sheet>`,
      },
      js: { es: `document.getElementById('filtros').show();`, en: `document.getElementById('filters').show();` },
      log: true,
    },
  ],
  a11y: {
    es: [
      'Es el mismo `<dialog>` modal: foco atrapado, Esc para cerrar y el foco vuelve al botón que la abrió.',
      'Arrastrar es un atajo, no la única forma: Esc, `data-close` y (con `light-dismiss`) pulsar fuera también la cierran.',
      'Con `prefers-reduced-motion`, aparece sin subir desde abajo.',
    ],
    en: [
      'It’s the same modal `<dialog>`: trapped focus, Esc to close, and focus returns to the button that opened it.',
      'Dragging is a shortcut, not the only way: Esc, `data-close` and (with `light-dismiss`) clicking outside close it too.',
      'With `prefers-reduced-motion`, it appears without sliding up.',
    ],
  },
};
