export default {
  slug: 'spinner',
  group: 'overlays',
  name: { es: 'Spinner', en: 'Spinner' },
  summary: {
    es: 'Indicador de carga: una estela con el degradado del acento que recorre el contorno. Su forma sigue la redondez global: disco, cuadrado redondeado o casi cuadrado.',
    en: 'Loading indicator: an accent-gradient trail running around its outline. Its shape follows the global roundness: disc, rounded square or nearly square.',
  },
  props: {
    size: { values: ['small', 'medium', 'large', 'xlarge'], es: '16, 24, 36 o 56 px.', en: '16, 24, 36 or 56 px.' },
    tone: {
      values: ['accent', 'neutral', 'current'],
      es: 'accent: color de acento; neutral: gris; current: hereda el color del texto, para usarlo dentro de botones.',
      en: 'accent: accent colour; neutral: grey; current: inherits the text colour, for use inside buttons.',
    },
    label: { es: 'Nombre accesible («Cargando pedidos»).', en: 'Accessible name (“Loading orders”).' },
  },
  examples: [
    {
      id: 'tamanos',
      title: { es: 'Tamaños y tonos', en: 'Sizes and tones' },
      html: `<dgonmej-ui-spinner size="small"></dgonmej-ui-spinner>
<dgonmej-ui-spinner></dgonmej-ui-spinner>
<dgonmej-ui-spinner size="large"></dgonmej-ui-spinner>
<dgonmej-ui-spinner size="xlarge"></dgonmej-ui-spinner>
<dgonmej-ui-spinner size="large" tone="neutral"></dgonmej-ui-spinner>`,
    },
    {
      id: 'boton',
      title: { es: 'Dentro de un botón', en: 'Inside a button' },
      text: { es: 'Con `tone="current"` toma el color del texto del botón.', en: 'With `tone="current"` it takes the button’s text colour.' },
      html: {
        es: `<dgonmej-ui-button disabled><dgonmej-ui-spinner size="small" tone="current" label="Guardando"></dgonmej-ui-spinner>Guardando…</dgonmej-ui-button>`,
        en: `<dgonmej-ui-button disabled><dgonmej-ui-spinner size="small" tone="current" label="Saving"></dgonmej-ui-spinner>Saving…</dgonmej-ui-button>`,
      },
    },
  ],
  a11y: {
    es: [
      'Rol `status` con nombre: el lector anuncia que algo está cargando.',
      'Dale un `label` concreto si hay varios en pantalla.',
      'Con `prefers-reduced-motion`, la estela va más despacio en vez de desaparecer, para seguir indicando actividad.',
    ],
    en: [
      '`status` role with a name: readers announce that something is loading.',
      'Give it a specific `label` when there are several on screen.',
      'With `prefers-reduced-motion`, the trail slows down instead of disappearing, so it still signals activity.',
    ],
  },
};
