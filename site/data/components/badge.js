export default {
  slug: 'badge',
  group: 'base',
  name: { es: 'Badge', en: 'Badge' },
  summary: {
    es: 'Etiqueta de estado tintada: pagada, pendiente, nueva… Cinco tonos, tres tamaños y un punto opcional.',
    en: 'Tinted status label: paid, pending, new… Five tones, three sizes and an optional dot.',
  },
  props: {
    variant: {
      values: ['neutral', 'accent', 'success', 'warning', 'danger'],
      es: 'Tono. success, warning y danger para estados; accent para destacar algo nuevo; neutral para el resto.',
      en: 'Tone. success, warning and danger for statuses; accent to highlight something new; neutral for the rest.',
    },
    dot: { es: 'Añade un punto del color del tono delante del texto.', en: 'Adds a dot in the tone’s colour before the text.' },
    size: { values: ['small', 'medium', 'large'], es: 'Tamaño.', en: 'Size.' },
  },
  parts: { badge: { es: 'La pastilla: fondo, radio y tipografía.', en: 'The pill: background, radius and type.' } },
  slots: [{ name: '', es: 'El texto del estado.', en: 'The status text.' }],
  examples: [
    {
      id: 'tonos',
      title: { es: 'Tonos', en: 'Tones' },
      text: {
        es: 'El color acompaña, no informa solo: el texto tiene que decir el estado.',
        en: 'Colour supports, it doesn’t inform alone: the text must state the status.',
      },
      html: {
        es: `<dgonmej-ui-badge variant="success" dot>Pagada</dgonmej-ui-badge>
<dgonmej-ui-badge variant="warning" dot>Pendiente</dgonmej-ui-badge>
<dgonmej-ui-badge variant="danger" dot>Vencida</dgonmej-ui-badge>
<dgonmej-ui-badge variant="accent">Nueva</dgonmej-ui-badge>
<dgonmej-ui-badge>Borrador</dgonmej-ui-badge>`,
        en: `<dgonmej-ui-badge variant="success" dot>Paid</dgonmej-ui-badge>
<dgonmej-ui-badge variant="warning" dot>Pending</dgonmej-ui-badge>
<dgonmej-ui-badge variant="danger" dot>Overdue</dgonmej-ui-badge>
<dgonmej-ui-badge variant="accent">New</dgonmej-ui-badge>
<dgonmej-ui-badge>Draft</dgonmej-ui-badge>`,
      },
    },
    {
      id: 'tamanos',
      title: { es: 'Tamaños', en: 'Sizes' },
      html: {
        es: `<dgonmej-ui-badge size="small" variant="accent">Pequeño</dgonmej-ui-badge>
<dgonmej-ui-badge variant="accent">Mediano</dgonmej-ui-badge>
<dgonmej-ui-badge size="large" variant="accent">Grande</dgonmej-ui-badge>`,
        en: `<dgonmej-ui-badge size="small" variant="accent">Small</dgonmej-ui-badge>
<dgonmej-ui-badge variant="accent">Medium</dgonmej-ui-badge>
<dgonmej-ui-badge size="large" variant="accent">Large</dgonmej-ui-badge>`,
      },
    },
  ],
  a11y: {
    es: [
      'Es texto: el lector de pantalla lee la etiqueta tal cual. El punto es decorativo.',
      'Los tintes cumplen contraste AA en claro y en oscuro.',
      'Si el estado cambia en vivo y hay que anunciarlo, envuélvelo en una región con `aria-live`.',
    ],
    en: [
      'It’s text: screen readers read the label as is. The dot is decorative.',
      'Tints meet AA contrast in light and dark.',
      'If the status changes live and must be announced, wrap it in an `aria-live` region.',
    ],
  },
};
