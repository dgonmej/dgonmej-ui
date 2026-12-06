// Ilustración de ejemplo de la demo (sin derechos de terceros)
import photo from '../../../demo/avatar.png?url';

export default {
  slug: 'avatar',
  group: 'base',
  name: { es: 'Avatar', en: 'Avatar' },
  summary: {
    es: 'Foto o iniciales sobre un degradado propio de cada nombre, con estado, aro de acento y una forma de gota que cambia sin moverse de sitio.',
    en: 'Photo or initials on a gradient unique to each name, with status, an accent ring and a blob shape that morphs in place.',
  },
  props: {
    name: {
      es: 'Nombre de la persona: da las iniciales, el color del degradado y el nombre accesible.',
      en: 'The person’s name: it gives the initials, the gradient colour and the accessible name.',
    },
    src: { es: 'URL de la foto. Si falta o no carga, se ven las iniciales.', en: 'Photo URL. If missing or broken, the initials show.' },
    size: { values: ['sm', 'md', 'lg', 'xl'], es: 'Tamaño. Para uno libre, usa `--ui-avatar-size` (p. ej. `128px`).', en: 'Size. For any other, use `--ui-avatar-size` (e.g. `128px`).' },
    ring: {
      es: 'Aro con el degradado del acento. Con `shape="blob"`, el aro gira.',
      en: 'Ring with the accent gradient. With `shape="blob"`, the ring spins.',
    },
    shape: {
      values: ['circle', 'rounded', 'blob'],
      es: 'Forma. blob es una gota que cambia de forma y flota suavemente; con movimiento reducido se queda redonda y quieta.',
      en: 'Shape. blob is a drop that morphs and floats gently; with reduced motion it stays round and still.',
    },
    status: { values: ['online', 'away', 'busy'], es: 'Punto de estado, que se anuncia junto al nombre.', en: 'Status dot, announced together with the name.' },
  },
  parts: {
    avatar: { es: 'El círculo (o la forma) completo.', en: 'The whole circle (or shape).' },
    image: {
      es: 'La foto. Útil para encuadrar: `::part(image) { object-position: 50% 20% }`.',
      en: 'The photo. Handy for framing: `::part(image) { object-position: 50% 20% }`.',
    },
  },
  examples: [
    {
      id: 'basico',
      title: { es: 'Foto, iniciales y estado', en: 'Photo, initials and status' },
      text: {
        es: 'Cada nombre tiene siempre el mismo degradado, así una persona se reconoce aunque no tenga foto.',
        en: 'Each name always gets the same gradient, so people are recognisable even without a photo.',
      },
      html: `<dgonmej-ui-avatar size="lg" name="Lucía Herrera" src="${photo}" status="online"></dgonmej-ui-avatar>
<dgonmej-ui-avatar size="lg" name="Alberto Pérez" status="away"></dgonmej-ui-avatar>
<dgonmej-ui-avatar size="lg" name="Laura Martín" status="busy"></dgonmej-ui-avatar>
<dgonmej-ui-avatar size="lg" name="Marta Ruiz" shape="rounded"></dgonmej-ui-avatar>`,
      code: `<dgonmej-ui-avatar size="lg" name="Lucía Herrera" src="/fotos/lucia.jpg" status="online"></dgonmej-ui-avatar>
<dgonmej-ui-avatar size="lg" name="Alberto Pérez" status="away"></dgonmej-ui-avatar>
<dgonmej-ui-avatar size="lg" name="Laura Martín" status="busy"></dgonmej-ui-avatar>
<dgonmej-ui-avatar size="lg" name="Marta Ruiz" shape="rounded"></dgonmej-ui-avatar>`,
    },
    {
      id: 'gota',
      title: { es: 'Gota con aro', en: 'Blob with ring' },
      text: {
        es: 'Para un perfil o una portada: la forma cambia despacio y el aro gira con los colores del acento.',
        en: 'For a profile or a hero: the shape morphs slowly and the ring spins in the accent colours.',
      },
      html: `<dgonmej-ui-avatar shape="blob" ring name="Lucía Herrera" src="${photo}" style="--ui-avatar-size: 120px"></dgonmej-ui-avatar>`,
      code: `<dgonmej-ui-avatar shape="blob" ring name="Lucía Herrera" src="/fotos/lucia.jpg"
  style="--ui-avatar-size: 120px"></dgonmej-ui-avatar>`,
    },
    {
      id: 'tamanos',
      title: { es: 'Tamaños', en: 'Sizes' },
      html: `<dgonmej-ui-avatar size="sm" name="Ana Gil"></dgonmej-ui-avatar>
<dgonmej-ui-avatar size="md" name="Ana Gil"></dgonmej-ui-avatar>
<dgonmej-ui-avatar size="lg" name="Ana Gil"></dgonmej-ui-avatar>
<dgonmej-ui-avatar size="xl" name="Ana Gil"></dgonmej-ui-avatar>`,
    },
  ],
  a11y: {
    es: [
      'Es una imagen con nombre (`role="img"`): se anuncia el nombre y, si lo hay, el estado («Lucía Herrera, conectado»).',
      'Las iniciales y el punto de estado no se leen por separado.',
      'Con `prefers-reduced-motion`, la gota se queda redonda y quieta, y el aro no gira.',
    ],
    en: [
      'It’s a named image (`role="img"`): the name is announced plus the status, if any (“Lucía Herrera, online”).',
      'Initials and the status dot aren’t read separately.',
      'With `prefers-reduced-motion`, the blob stays round and still, and the ring doesn’t spin.',
    ],
  },
};
