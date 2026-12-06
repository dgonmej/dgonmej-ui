import cover from '../../../demo/audio/cover.jpg?url';

export default {
  slug: 'card',
  group: 'structure',
  name: { es: 'Card', en: 'Card' },
  summary: {
    es: 'Tarjeta con imagen, cabecera y pie opcionales. Tres elevaciones, disposición vertical u horizontal, vidrio, y puede ser un enlace entero. Se adapta al ancho de su contenedor.',
    en: 'Card with optional image, header and footer. Three elevations, vertical or horizontal layout, glass, and it can be a whole link. It adapts to its container’s width.',
  },
  props: {
    elevation: { values: ['flat', 'raised', 'floating'], es: 'Profundidad de la sombra.', en: 'Shadow depth.' },
    layout: {
      values: ['vertical', 'horizontal'],
      es: 'horizontal pone la imagen al lado; vuelve a vertical si la tarjeta es estrecha.',
      en: 'horizontal puts the image alongside; it falls back to vertical when the card is narrow.',
    },
    padding: { values: ['compact', 'regular', 'spacious'], es: 'Aire interior.', en: 'Inner spacing.' },
    glass: { es: 'Material translúcido, solo sobre fotos o fondos con color.', en: 'Translucent material, only over photos or coloured backgrounds.' },
    interactive: { es: 'Responde al pasar y al pulsar sin ser un enlace.', en: 'Responds to hover and press without being a link.' },
    href: { es: 'Toda la tarjeta es un enlace.', en: 'The whole card is a link.' },
    target: { es: 'Destino del enlace, como en `<a>`.', en: 'Link target, as in `<a>`.' },
  },
  parts: {
    card: { es: 'La tarjeta.', en: 'The card.' },
    media: { es: 'La zona de la imagen.', en: 'The image area.' },
    header: { es: 'La cabecera.', en: 'The header.' },
    body: { es: 'El contenido.', en: 'The content.' },
    footer: { es: 'El pie.', en: 'The footer.' },
  },
  slots: [
    { name: 'media', es: 'Imagen o vídeo (lleva `alt`).', en: 'Image or video (with `alt`).' },
    { name: 'header', es: 'Cabecera: título, avatar…', en: 'Header: title, avatar…' },
    { name: '', es: 'El contenido.', en: 'The content.' },
    { name: 'footer', es: 'Acciones o datos al pie.', en: 'Actions or details at the bottom.' },
  ],
  examples: [
    {
      id: 'basica',
      title: { es: 'Imagen, contenido y acciones', en: 'Image, content and actions' },
      text: {
        es: 'Las zonas solo aparecen si tienen contenido. Dale ancho desde fuera (grid, bloque o `flex: 1`).',
        en: 'Areas only show when they have content. Size it from outside (grid, block or `flex: 1`).',
      },
      grid: true,
      html: {
        es: `<dgonmej-ui-card>
  <img slot="media" src="${cover}" alt="Portada abstracta en azul" />
  <strong slot="header">Sesión acústica</strong>
  Grabada en directo en el estudio, con dos guitarras y una voz.
  <dgonmej-ui-button slot="footer" variant="secondary" size="small">Escuchar</dgonmej-ui-button>
</dgonmej-ui-card>
<dgonmej-ui-card elevation="flat" href="#api">
  <strong slot="header">Toda la tarjeta enlaza</strong>
  Con <code>href</code>, la tarjeta entera es un enlace.
</dgonmej-ui-card>`,
        en: `<dgonmej-ui-card>
  <img slot="media" src="${cover}" alt="Abstract blue artwork" />
  <strong slot="header">Acoustic session</strong>
  Recorded live in the studio, with two guitars and a voice.
  <dgonmej-ui-button slot="footer" variant="secondary" size="small">Listen</dgonmej-ui-button>
</dgonmej-ui-card>
<dgonmej-ui-card elevation="flat" href="#api">
  <strong slot="header">The whole card links</strong>
  With <code>href</code>, the entire card is a link.
</dgonmej-ui-card>`,
      },
      code: {
        es: `<dgonmej-ui-card>
  <img slot="media" src="/portada.jpg" alt="Portada abstracta en azul" />
  <strong slot="header">Sesión acústica</strong>
  Grabada en directo en el estudio, con dos guitarras y una voz.
  <dgonmej-ui-button slot="footer" variant="secondary" size="small">Escuchar</dgonmej-ui-button>
</dgonmej-ui-card>`,
        en: `<dgonmej-ui-card>
  <img slot="media" src="/cover.jpg" alt="Abstract blue artwork" />
  <strong slot="header">Acoustic session</strong>
  Recorded live in the studio, with two guitars and a voice.
  <dgonmej-ui-button slot="footer" variant="secondary" size="small">Listen</dgonmej-ui-button>
</dgonmej-ui-card>`,
      },
    },
    {
      id: 'vidrio',
      title: { es: 'Horizontal y de vidrio', en: 'Horizontal and glass' },
      surface: 'color',
      stack: true,
      html: {
        es: `<dgonmej-ui-card glass layout="horizontal" padding="compact">
  <img slot="media" src="${cover}" alt="" />
  <strong slot="header">Radio Aurora 101.5</strong>
  Música y voces de la ciudad.
</dgonmej-ui-card>`,
        en: `<dgonmej-ui-card glass layout="horizontal" padding="compact">
  <img slot="media" src="${cover}" alt="" />
  <strong slot="header">Radio Aurora 101.5</strong>
  Music and voices of the city.
</dgonmej-ui-card>`,
      },
      code: {
        es: `<dgonmej-ui-card glass layout="horizontal" padding="compact">
  <img slot="media" src="/logo.jpg" alt="" />
  <strong slot="header">Radio Aurora 101.5</strong>
  Música y voces de la ciudad.
</dgonmej-ui-card>`,
        en: `<dgonmej-ui-card glass layout="horizontal" padding="compact">
  <img slot="media" src="/logo.jpg" alt="" />
  <strong slot="header">Radio Aurora 101.5</strong>
  Music and voices of the city.
</dgonmej-ui-card>`,
      },
    },
  ],
  a11y: {
    es: [
      'Con `href` es un enlace de verdad: el texto de la tarjeta es su nombre, así que conviene que sea breve.',
      'No metas botones dentro de una tarjeta con `href`: un enlace no puede contener otros controles.',
      'Las imágenes de `media` necesitan `alt` (vacío si son decorativas).',
    ],
    en: [
      'With `href` it’s a real link: the card’s text is its name, so keep it short.',
      'Don’t put buttons inside a card with `href`: a link can’t contain other controls.',
      'Images in `media` need `alt` (empty when decorative).',
    ],
  },
};
