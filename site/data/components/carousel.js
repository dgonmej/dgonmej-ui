const slide = (bg, text) => `<div style="display:grid;place-items:center;aspect-ratio:16/9;background:${bg};color:#fff;font-size:1.5rem;font-weight:700">${text}</div>`;
const slides = (t) => [
  slide('linear-gradient(140deg, #0a84ff, #64d2ff)', t[0]),
  slide('linear-gradient(140deg, #30b158, #bef264)', t[1]),
  slide('linear-gradient(140deg, #bf5af2, #ff9f0a)', t[2]),
].join('\n');

export default {
  slug: 'carousel',
  group: 'structure',
  name: { es: 'Carrusel', en: 'Carousel' },
  summary: {
    es: 'Diapositivas con controles de vidrio sobre el contenido: deslizar en táctil, flechas con ratón y teclado, y autoplay que se pausa solo. Con más de 7 diapositivas, un contador en vez de puntos.',
    en: 'Slides with glass controls over the content: swipe on touch, arrows with mouse and keyboard, and autoplay that pauses itself. With more than 7 slides, a counter instead of dots.',
  },
  props: {
    index: { es: 'Diapositiva actual (desde 0).', en: 'Current slide (from 0).' },
    label: { es: 'Nombre accesible del carrusel.', en: 'Accessible name of the carousel.' },
    autoplay: {
      es: 'Segundos entre diapositivas (0 = desactivado). Se pausa al pasar el ratón o enfocar, con el botón de pausa, y no arranca con movimiento reducido.',
      en: 'Seconds between slides (0 = off). It pauses on hover or focus and with the pause button, and doesn’t start with reduced motion.',
    },
  },
  events: { 'ui-change': { detail: '{ index }', es: 'Al cambiar de diapositiva.', en: 'When the slide changes.' } },
  parts: {
    viewport: { es: 'La ventana que recorta las diapositivas.', en: 'The window that clips the slides.' },
    dots: { es: 'Los puntos (o el contador).', en: 'The dots (or the counter).' },
  },
  slots: [{ name: '', es: 'Las diapositivas, una por hijo (imágenes con `alt`, tarjetas…).', en: 'The slides, one per child (images with `alt`, cards…).' }],
  examples: [
    {
      id: 'basico',
      title: { es: 'Deslizar y flechas', en: 'Swipe and arrows' },
      text: { es: 'Con el foco dentro, las flechas del teclado cambian de diapositiva.', en: 'With focus inside, the arrow keys change slides.' },
      stack: true,
      html: {
        es: `<dgonmej-ui-carousel label="Destacados">\n${slides(['Uno', 'Dos', 'Tres'])}\n</dgonmej-ui-carousel>`,
        en: `<dgonmej-ui-carousel label="Highlights">\n${slides(['One', 'Two', 'Three'])}\n</dgonmej-ui-carousel>`,
      },
      code: {
        es: `<dgonmej-ui-carousel label="Destacados" autoplay="5">
  <img src="/fotos/1.jpg" alt="Escenario al atardecer" />
  <img src="/fotos/2.jpg" alt="Público cantando" />
  <img src="/fotos/3.jpg" alt="El grupo saludando" />
</dgonmej-ui-carousel>`,
        en: `<dgonmej-ui-carousel label="Highlights" autoplay="5">
  <img src="/photos/1.jpg" alt="Stage at sunset" />
  <img src="/photos/2.jpg" alt="Crowd singing" />
  <img src="/photos/3.jpg" alt="The band waving" />
</dgonmej-ui-carousel>`,
      },
      log: true,
    },
  ],
  a11y: {
    es: [
      'Región con `aria-roledescription` de carrusel y nombre; las diapositivas ocultas no se leen.',
      'Cada punto es un botón («Ir a la diapositiva 2 de 3»); el actual lleva `aria-current`.',
      'Si avanza solo, no anuncia cada cambio; si lo mueves tú, sí (`aria-live`).',
      'El autoplay se puede pausar y no arranca con `prefers-reduced-motion`.',
    ],
    en: [
      'Region with a carousel `aria-roledescription` and a name; hidden slides aren’t read.',
      'Each dot is a button (“Go to slide 2 of 3”); the current one has `aria-current`.',
      'When it advances by itself it doesn’t announce each change; when you move it, it does (`aria-live`).',
      'Autoplay can be paused and doesn’t start with `prefers-reduced-motion`.',
    ],
  },
};
