export default {
  slug: 'icon',
  group: 'base',
  name: { es: 'Icono', en: 'Icon' },
  summary: {
    es: 'Iconos de línea de Lucide (rejilla de 24, trazo 2) que heredan el color del texto. Los mismos que usan los componentes por dentro.',
    en: 'Lucide line icons (24 grid, 2 stroke) that inherit the text colour. The same ones the components use inside.',
  },
  props: {
    name: {
      es: 'Nombre del icono: `house`, `search`, `star`, `share`, `trash`, `music`, `calendar`… La lista completa se exporta como `iconNames`.',
      en: 'Icon name: `house`, `search`, `star`, `share`, `trash`, `music`, `calendar`… The full list is exported as `iconNames`.',
    },
    size: { es: 'Tamaño en píxeles.', en: 'Size in pixels.' },
    label: {
      es: 'Nombre accesible. Sin él, el icono es decorativo y el lector de pantalla lo salta.',
      en: 'Accessible name. Without it, the icon is decorative and screen readers skip it.',
    },
  },
  examples: [
    {
      id: 'basico',
      title: { es: 'Heredan el color', en: 'They inherit colour' },
      text: {
        es: 'Usan `currentColor`: dentro de un botón o un enlace toman su color sin hacer nada.',
        en: 'They use `currentColor`: inside a button or link they take its colour for free.',
      },
      html: `<dgonmej-ui-icon name="house"></dgonmej-ui-icon>
<dgonmej-ui-icon name="search"></dgonmej-ui-icon>
<dgonmej-ui-icon name="calendar"></dgonmej-ui-icon>
<dgonmej-ui-icon name="music"></dgonmej-ui-icon>
<dgonmej-ui-icon name="star" size="28" style="color: var(--ui-color-warning)"></dgonmej-ui-icon>
<dgonmej-ui-icon name="trash" size="28" style="color: var(--ui-color-danger)"></dgonmej-ui-icon>`,
    },
    {
      id: 'etiqueta',
      title: { es: 'Con significado propio', en: 'With their own meaning' },
      text: {
        es: 'Si el icono dice algo que no está en el texto de al lado, dale `label`.',
        en: 'If the icon says something the nearby text doesn’t, give it a `label`.',
      },
      html: {
        es: `<p style="display:flex;align-items:center;gap:8px;margin:0">Envío <dgonmej-ui-icon name="check-circle" label="confirmado" style="color: var(--ui-color-success)"></dgonmej-ui-icon></p>`,
        en: `<p style="display:flex;align-items:center;gap:8px;margin:0">Shipping <dgonmej-ui-icon name="check-circle" label="confirmed" style="color: var(--ui-color-success)"></dgonmej-ui-icon></p>`,
      },
    },
  ],
  a11y: {
    es: [
      'Sin `label` lleva `aria-hidden`: no estorba al lector de pantalla.',
      'Con `label` es una imagen con nombre (`role="img"`).',
      'Un icono solo no es un botón: para acciones, usa `dgonmej-ui-button icon` con su `label`.',
    ],
    en: [
      'Without `label` it’s `aria-hidden`: it doesn’t get in the screen reader’s way.',
      'With `label` it’s a named image (`role="img"`).',
      'An icon alone isn’t a button: for actions, use `dgonmej-ui-button icon` with a `label`.',
    ],
  },
};
