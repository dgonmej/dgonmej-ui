// Own audio with no third-party rights, and a generic cover (the same as the demo)
import sample from '../../../demo/audio/sample.m4a?url';
import cover from '../../../demo/audio/cover.jpg?url';

export default {
  slug: 'audio-player',
  group: 'media',
  name: { es: 'Reproductor', en: 'Audio player' },
  summary: {
    es: 'Reproductor para radio en directo o pistas, en tarjeta o en una fila. La portada difuminada tiñe el fondo, como en Apple Music, y se integra con los controles del sistema (pantalla de bloqueo y auriculares).',
    en: 'Player for live radio or tracks, as a card or a single row. The blurred artwork tints the background, as in Apple Music, and it hooks into the system controls (lock screen and headphones).',
  },
  props: {
    src: { es: 'URL del audio o de la emisión.', en: 'URL of the audio or stream.' },
    heading: { es: 'Título (la emisora o la canción).', en: 'Title (the station or the song).' },
    subheading: { es: 'Subtítulo (el programa o el artista).', en: 'Subtitle (the show or the artist).' },
    headingLevel: {
      es: 'Nivel de título para los lectores de pantalla, de 1 a 6 (3 por defecto). Con 0 queda como texto normal, para un reproductor que no encabeza una sección (una barra fija, la portada).',
      en: 'Heading level for screen readers, 1 to 6 (3 by default). With 0 it stays as plain text, for a player that does not head a section (a fixed bar, a hero).',
    },
    artwork: { es: 'URL de la portada. Si no hay, se ve un icono de música.', en: 'Artwork URL. Without one, a music icon is shown.' },
    live: {
      es: 'Emisión en directo: sin barra de posición y con reconexión automática si se corta (espera 1, 2, 4… hasta 15 s; tras unos 2 minutos sin éxito, muestra el error con «Reintentar»).',
      en: 'Live stream: no seek bar, and it reconnects automatically if it drops (waiting 1, 2, 4… up to 15 s; after about 2 minutes without luck it shows the error with a Retry button).',
    },
    variant: { values: ['card', 'compact'], es: 'card: tarjeta con portada grande; compact: mini reproductor en una fila.', en: 'card: card with large artwork; compact: mini player on one row.' },
    volumeKey: {
      es: 'Si se da, el volumen y el silencio se recuerdan en este navegador (`localStorage`) con esa clave.',
      en: 'When set, volume and mute are remembered in this browser (`localStorage`) under that key.',
    },
    sleep: { es: 'Muestra el temporizador de apagado (la luna).', en: 'Shows the sleep timer (the moon).' },
    sleepOptions: {
      es: 'Opciones del temporizador: `[{ label, minutes }]` o `[{ label, until }]` (hora en ms). Por defecto, 15, 30 y 60 minutos. Al llegar la hora, el sonido se funde y se para.',
      en: 'Sleep timer options: `[{ label, minutes }]` or `[{ label, until }]` (time in ms). Defaults to 15, 30 and 60 minutes. When time is up, the sound fades out and stops.',
    },
  },
  events: {
    'ui-play': { detail: null, es: 'Empieza a sonar.', en: 'Playback starts.' },
    'ui-pause': { detail: null, es: 'Se pausa.', en: 'Playback pauses.' },
    'ui-error': { detail: null, es: 'No se puede reproducir (en directo, tras agotar los reintentos).', en: 'It can’t play (when live, after running out of retries).' },
    'ui-sleep': { detail: null, es: 'El temporizador ha llegado a su hora y ha parado el sonido.', en: 'The sleep timer ran out and stopped the sound.' },
  },
  parts: {
    player: { es: 'El contenedor del reproductor.', en: 'The player container.' },
    artwork: { es: 'La portada.', en: 'The artwork.' },
    play: { es: 'El botón de reproducir y pausar.', en: 'The play/pause button.' },
  },
  examples: [
    {
      id: 'tarjeta',
      title: { es: 'Tarjeta', en: 'Card' },
      text: {
        es: 'Se adapta al ancho de su contenedor: dale ancho desde fuera (bloque, grid o flex con `flex: 1`).',
        en: 'It adapts to its container’s width: size it from outside (block, grid or flex with `flex: 1`).',
      },
      narrow: true,
      html: {
        es: `<dgonmej-ui-audio-player heading="Atardecer en Lima" subheading="Sesión acústica" src="${sample}" artwork="${cover}" volume-key="docs-volumen" sleep></dgonmej-ui-audio-player>`,
        en: `<dgonmej-ui-audio-player heading="Lime sunset" subheading="Acoustic session" src="${sample}" artwork="${cover}" volume-key="docs-volume" sleep></dgonmej-ui-audio-player>`,
      },
      code: {
        es: `<dgonmej-ui-audio-player heading="Atardecer en Lima" subheading="Sesión acústica"
  src="/audio/atardecer.m4a" artwork="/audio/portada.jpg" volume-key="volumen" sleep></dgonmej-ui-audio-player>`,
        en: `<dgonmej-ui-audio-player heading="Lime sunset" subheading="Acoustic session"
  src="/audio/sunset.m4a" artwork="/audio/cover.jpg" volume-key="volume" sleep></dgonmej-ui-audio-player>`,
      },
      log: true,
    },
    {
      id: 'directo',
      title: { es: 'Radio en directo, compacto', en: 'Live radio, compact' },
      text: {
        es: 'En directo no hay barra de posición. Si la emisión se corta mientras suena, se reconecta sola.',
        en: 'Live streams have no seek bar. If the stream drops while playing, it reconnects on its own.',
      },
      html: {
        es: `<dgonmej-ui-audio-player variant="compact" live heading="Radio Aurora 101.5" subheading="Música y voces de la ciudad" src="${sample}" artwork="${cover}"></dgonmej-ui-audio-player>`,
        en: `<dgonmej-ui-audio-player variant="compact" live heading="Radio Aurora 101.5" subheading="Music and voices of the city" src="${sample}" artwork="${cover}"></dgonmej-ui-audio-player>`,
      },
      code: {
        es: `<dgonmej-ui-audio-player variant="compact" live heading="Radio Aurora 101.5"
  subheading="Música y voces de la ciudad" src="https://radio.example.com/stream"
  artwork="/logo.png"></dgonmej-ui-audio-player>`,
        en: `<dgonmej-ui-audio-player variant="compact" live heading="Radio Aurora 101.5"
  subheading="Music and voices of the city" src="https://radio.example.com/stream"
  artwork="/logo.png"></dgonmej-ui-audio-player>`,
      },
      log: true,
    },
    {
      id: 'temporizador',
      codeLang: 'js',
      title: { es: 'Temporizador a medida', en: 'Custom sleep timer' },
      text: {
        es: 'Con el atributo `sleep` aparece la luna. Para una radio, apagar al terminar el programa suele ser más útil que unos minutos fijos.',
        en: 'The `sleep` attribute shows the moon. For a radio, stopping when the show ends is often more useful than a fixed number of minutes.',
      },
      code: {
        es: `player.sleepOptions = [
  { label: '10 minutos', minutes: 10 },
  { label: 'Al acabar el programa', until: finDelPrograma.getTime() },
];
player.addEventListener('ui-sleep', () => console.log('Buenas noches'));`,
        en: `player.sleepOptions = [
  { label: '10 minutes', minutes: 10 },
  { label: 'When the show ends', until: showEnd.getTime() },
];
player.addEventListener('ui-sleep', () => console.log('Good night'));`,
      },
    },
  ],
  a11y: {
    es: [
      'Todos los controles son botones con nombre accesible, en el idioma del atributo `lang`.',
      'El volumen es un control deslizante nativo, manejable con las flechas.',
      'Media Session: los controles de la pantalla de bloqueo y de los auriculares funcionan, y muestran título, subtítulo y portada.',
      'Con `prefers-reduced-motion`, sin animaciones de estado.',
    ],
    en: [
      'Every control is a button with an accessible name, in the language of the `lang` attribute.',
      'Volume is a native slider, usable with the arrow keys.',
      'Media Session: lock-screen and headphone controls work and show title, subtitle and artwork.',
      'With `prefers-reduced-motion`, no state animations.',
    ],
  },
};
