export default {
  slug: 'progress',
  group: 'overlays',
  name: { es: 'Progreso', en: 'Progress' },
  summary: {
    es: 'Barra de progreso determinada (con valor) o indeterminada (sin duración conocida), con cuatro tonos y tres grosores.',
    en: 'Determinate (with a value) or indeterminate (unknown duration) progress bar, with four tones and three thicknesses.',
  },
  props: {
    value: { es: 'Valor actual. Sin él, la barra es indeterminada.', en: 'Current value. Without it, the bar is indeterminate.' },
    max: { es: 'Valor máximo.', en: 'Maximum value.' },
    label: { es: 'Etiqueta visible y nombre accesible («Subiendo archivo»).', en: 'Visible label and accessible name (“Uploading file”).' },
    showValue: { es: 'Muestra el porcentaje junto a la etiqueta.', en: 'Shows the percentage next to the label.' },
    tone: { values: ['accent', 'success', 'warning', 'danger'], es: 'Color de la barra.', en: 'Bar colour.' },
    size: { values: ['thin', 'regular', 'thick'], es: 'Grosor.', en: 'Thickness.' },
  },
  parts: {
    track: { es: 'El carril.', en: 'The track.' },
    fill: { es: 'El relleno.', en: 'The fill.' },
  },
  examples: [
    {
      id: 'determinada',
      title: { es: 'Con valor', en: 'With a value' },
      stack: true,
      html: {
        es: `<dgonmej-ui-progress value="40" label="Subiendo archivo" show-value></dgonmej-ui-progress>
<dgonmej-ui-progress value="100" tone="success" label="Copia de seguridad" show-value size="thick"></dgonmej-ui-progress>
<dgonmej-ui-progress value="92" tone="warning" label="Espacio usado" show-value size="thin"></dgonmej-ui-progress>`,
        en: `<dgonmej-ui-progress value="40" label="Uploading file" show-value></dgonmej-ui-progress>
<dgonmej-ui-progress value="100" tone="success" label="Backup" show-value size="thick"></dgonmej-ui-progress>
<dgonmej-ui-progress value="92" tone="warning" label="Storage used" show-value size="thin"></dgonmej-ui-progress>`,
      },
    },
    {
      id: 'indeterminada',
      title: { es: 'Sin duración conocida', en: 'Unknown duration' },
      text: { es: 'Sin `value`: algo está pasando, pero no se sabe cuánto falta.', en: 'Without `value`: something is happening, but there’s no telling how long.' },
      stack: true,
      html: { es: `<dgonmej-ui-progress label="Conectando…"></dgonmej-ui-progress>`, en: `<dgonmej-ui-progress label="Connecting…"></dgonmej-ui-progress>` },
    },
  ],
  a11y: {
    es: [
      'Rol `progressbar` con `aria-valuenow` en porcentaje; sin valor no lo lleva, que es como se marca una barra indeterminada.',
      'La etiqueta es su nombre accesible; sin ella, uno genérico en el idioma de la página.',
      'Con `prefers-reduced-motion`, la indeterminada se queda llena y quieta.',
    ],
    en: [
      '`progressbar` role with `aria-valuenow` as a percentage; without a value it’s omitted, which is how an indeterminate bar is marked.',
      'The label is its accessible name; without one, a generic name in the page’s language.',
      'With `prefers-reduced-motion`, the indeterminate bar stays full and still.',
    ],
  },
};
