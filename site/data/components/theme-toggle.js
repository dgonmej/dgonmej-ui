export default {
  slug: 'theme-toggle',
  group: 'media',
  name: { es: 'Selector de tema', en: 'Theme toggle' },
  summary: {
    es: 'Cambia entre el tema del sistema, claro y oscuro poniendo `data-theme` en `<html>`, y lo recuerda entre visitas. Varias instancias se mantienen sincronizadas.',
    en: 'Switches between the system, light and dark themes by setting `data-theme` on `<html>`, and remembers the choice. Several instances stay in sync.',
  },
  props: {
    variant: {
      values: ['segmented', 'button'],
      es: 'segmented: control segmentado con las tres opciones; button: botón de icono que pasa a la siguiente.',
      en: 'segmented: segmented control with the three options; button: icon button that moves to the next one.',
    },
    theme: {
      values: ['system', 'light', 'dark'],
      default: "'system'",
      es: 'Tema actual. Al cargar, el último elegido (guardado en `localStorage`) o `system`.',
      en: 'Current theme. On load, the last one chosen (saved in `localStorage`) or `system`.',
    },
    compact: { es: 'En `segmented`, solo iconos.', en: 'In `segmented`, icons only.' },
  },
  events: {
    'ui-change': { detail: '{ theme }', es: 'Al elegir otro tema, ya aplicado al documento.', en: 'When another theme is chosen, already applied to the document.' },
  },
  parts: {},
  methods: [
    { name: 'focus(options)', es: 'Lleva el foco al control. Admite las opciones del `focus()` nativo, como `preventScroll`.', en: 'Moves focus to the control. Takes the native `focus()` options, such as `preventScroll`.' },
    {
      name: 'applyTheme(tema)',
      es: 'Función exportada del módulo (no un método del elemento): aplica y guarda un tema sin pasar por el control, y sincroniza los selectores de la página.',
      en: 'Function exported by the module (not an element method): applies and saves a theme without going through the control, and syncs the toggles on the page.',
    },
  ],
  examples: [
    {
      id: 'variantes',
      title: { es: 'Tres formas', en: 'Three forms' },
      text: {
        es: 'Cambian el tema de esta misma página y se sincronizan entre sí y con el de la barra de arriba.',
        en: 'They change the theme of this very page and stay in sync with each other and with the one in the top bar.',
      },
      html: `<dgonmej-ui-theme-toggle></dgonmej-ui-theme-toggle>
<dgonmej-ui-theme-toggle compact></dgonmej-ui-theme-toggle>
<dgonmej-ui-theme-toggle variant="button"></dgonmej-ui-theme-toggle>`,
      log: true,
    },
    {
      id: 'sin-destello',
      title: { es: 'Sin destello al cargar', en: 'No flash on load' },
      text: {
        es: 'El componente aplica el tema guardado al conectarse. Si tu página se pinta antes, pon este script en el `<head>`; si tu CSP no admite scripts en línea, llévalo a un archivo.',
        en: 'The component applies the saved theme when it connects. If your page paints before that, put this script in the `<head>`; if your CSP doesn’t allow inline scripts, move it to a file.',
      },
      code: `<script>
  try {
    const theme = localStorage.getItem('dgonmej-ui-theme');
    if (theme === 'light' || theme === 'dark') document.documentElement.dataset.theme = theme;
  } catch {}
</script>`,
    },
  ],
  a11y: {
    es: [
      '`segmented` usa el control segmentado: grupo de opciones con flechas y la opción elegida anunciada.',
      '`button` tiene un nombre que dice el tema actual y la acción («Tema: Oscuro. Cambiar tema»).',
      'Con `system`, la página sigue a `prefers-color-scheme` también si cambia mientras está abierta.',
    ],
    en: [
      '`segmented` uses the segmented control: a group of options with arrow keys and the chosen one announced.',
      '`button` has a name that states the current theme and the action (“Theme: Dark. Change theme”).',
      'With `system`, the page follows `prefers-color-scheme`, even if it changes while open.',
    ],
  },
};
