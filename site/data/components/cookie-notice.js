const call = (method) => JSON.stringify({ target: 'dgonmej-ui-cookie-notice', method });
// In the documentation it doesn't show up on its own (one-day delay): it opens with the example's button
const DOCS = 'delay="86400000" storage-key="docs-cookie-notice"';

export default {
  slug: 'cookie-notice',
  group: 'overlays',
  name: { es: 'Aviso de cookies', en: 'Cookie notice' },
  summary: {
    es: 'Para webs que no rastrean: cuenta con humor que no hay nada que aceptar y enlaza a la privacidad. Sale una vez y, al cerrarlo, la galleta se come a bocados. No es un gestor de consentimiento.',
    en: 'For sites that don’t track: it says, with humour, that there’s nothing to accept and links to the privacy policy. It shows once and, when closed, the cookie gets eaten. It isn’t a consent manager.',
  },
  props: {
    href: { es: 'Enlace a la política de privacidad. Sin él, no hay enlace.', en: 'Link to the privacy policy. Without it, there’s no link.' },
    delay: { es: 'Milisegundos hasta que aparece.', en: 'Milliseconds until it appears.' },
    storageKey: {
      default: "'dgonmej-ui-cookie-notice'",
      es: 'Clave de `localStorage` donde se recuerda que se cerró.',
      en: '`localStorage` key that remembers it was closed.',
    },
    force: { es: 'Sale aunque ya se haya cerrado antes (para demos).', en: 'Shows even if it was closed before (for demos).' },
    shape: {
      values: ['round', 'heart', 'vinyl'],
      es: 'round: galleta redonda; heart: en forma de corazón; vinyl: un disco que gira mientras está abierto y sale al cerrarlo, para webs de música o radio (colores de `--ui-color-vinyl*`).',
      en: 'round: round cookie; heart: heart-shaped; vinyl: a record that spins while open and slides out on close, for music or radio sites (colours from `--ui-color-vinyl*`).',
    },
    heading: { es: 'Sustituye la pregunta en negrita.', en: 'Replaces the bold question.' },
    message: { es: 'Sustituye la respuesta de debajo.', en: 'Replaces the answer below.' },
    acceptLabel: { es: 'Texto del botón.', en: 'Button text.' },
    linkLabel: { es: 'Texto del enlace.', en: 'Link text.' },
    open: { es: 'Si se está viendo.', en: 'Whether it’s showing.' },
  },
  events: { 'ui-dismiss': { detail: null, es: 'Al pulsar el botón de cerrar.', en: 'When the close button is pressed.' } },
  methods: [
    { name: 'show()', es: 'Lo muestra ya, aunque se hubiera cerrado.', en: 'Shows it now, even if it was closed.' },
    { name: 'reset()', es: 'Olvida el cierre: volverá a salir en la próxima visita.', en: 'Forgets the dismissal: it’ll show again on the next visit.' },
  ],
  parts: {
    notice: { es: 'La tarjeta flotante.', en: 'The floating card.' },
    cookie: { es: 'La galleta (o el disco).', en: 'The cookie (or the record).' },
    heading: { es: 'La pregunta.', en: 'The question.' },
    message: { es: 'La respuesta.', en: 'The answer.' },
    link: { es: 'El enlace a la privacidad.', en: 'The privacy link.' },
    accept: { es: 'El botón.', en: 'The button.' },
  },
  examples: [
    {
      id: 'formas',
      title: { es: 'Tres formas', en: 'Three shapes' },
      text: {
        es: 'Ábrelo y ciérralo para ver cómo se come la galleta. En tu web aparece solo, una vez, tras `delay`.',
        en: 'Open and close it to watch the cookie get eaten. On your site it appears by itself, once, after `delay`.',
      },
      html: {
        es: `<dgonmej-ui-cookie-notice id="galleta" href="https://dgonmej.com/legal/" ${DOCS}></dgonmej-ui-cookie-notice>
<dgonmej-ui-cookie-notice id="corazon" shape="heart" href="https://dgonmej.com/legal/" ${DOCS}></dgonmej-ui-cookie-notice>
<dgonmej-ui-cookie-notice id="vinilo" shape="vinyl" href="https://dgonmej.com/legal/" ${DOCS}></dgonmej-ui-cookie-notice>
<dgonmej-ui-button variant="secondary" data-call='${JSON.stringify({ target: '#galleta', method: 'show' })}'>Galleta</dgonmej-ui-button>
<dgonmej-ui-button variant="secondary" data-call='${JSON.stringify({ target: '#corazon', method: 'show' })}'>Corazón</dgonmej-ui-button>
<dgonmej-ui-button variant="secondary" data-call='${JSON.stringify({ target: '#vinilo', method: 'show' })}'>Vinilo</dgonmej-ui-button>`,
        en: `<dgonmej-ui-cookie-notice id="cookie" href="https://dgonmej.com/en/legal/" ${DOCS}></dgonmej-ui-cookie-notice>
<dgonmej-ui-cookie-notice id="heart" shape="heart" href="https://dgonmej.com/en/legal/" ${DOCS}></dgonmej-ui-cookie-notice>
<dgonmej-ui-cookie-notice id="vinyl" shape="vinyl" href="https://dgonmej.com/en/legal/" ${DOCS}></dgonmej-ui-cookie-notice>
<dgonmej-ui-button variant="secondary" data-call='${JSON.stringify({ target: '#cookie', method: 'show' })}'>Cookie</dgonmej-ui-button>
<dgonmej-ui-button variant="secondary" data-call='${JSON.stringify({ target: '#heart', method: 'show' })}'>Heart</dgonmej-ui-button>
<dgonmej-ui-button variant="secondary" data-call='${JSON.stringify({ target: '#vinyl', method: 'show' })}'>Vinyl</dgonmej-ui-button>`,
      },
      code: {
        es: `<dgonmej-ui-cookie-notice href="/legal/#privacidad"></dgonmej-ui-cookie-notice>
<dgonmej-ui-cookie-notice href="/legal/#privacidad" shape="heart"></dgonmej-ui-cookie-notice>
<dgonmej-ui-cookie-notice href="/legal/#privacidad" shape="vinyl"></dgonmej-ui-cookie-notice>`,
        en: `<dgonmej-ui-cookie-notice href="/legal/#privacy"></dgonmej-ui-cookie-notice>
<dgonmej-ui-cookie-notice href="/legal/#privacy" shape="heart"></dgonmej-ui-cookie-notice>
<dgonmej-ui-cookie-notice href="/legal/#privacy" shape="vinyl"></dgonmej-ui-cookie-notice>`,
      },
      log: true,
    },
  ],
  a11y: {
    es: [
      'Es una región con nombre: se encuentra con la navegación por regiones del lector de pantalla.',
      'No roba el foco ni bloquea la página: se puede ignorar.',
      'La galleta es decorativa; con `prefers-reduced-motion`, sin bocados ni giros.',
      'Úsalo solo si de verdad no guardas nada que necesite consentimiento.',
    ],
    en: [
      'It’s a named region: screen reader users find it with region navigation.',
      'It doesn’t steal focus or block the page: it can be ignored.',
      'The cookie is decorative; with `prefers-reduced-motion`, no bites or spinning.',
      'Only use it if you truly store nothing that needs consent.',
    ],
  },
};
