/*
 * Catálogo de la librería, por grupos (los mismos que el README y la demo). Cada componente con datos en
 * site/data/components/ tiene página propia; el resto enlaza a su sección del playground.
 */
import button from './components/button.js';
import badge from './components/badge.js';
import avatar from './components/avatar.js';
import icon from './components/icon.js';
import textField from './components/text-field.js';
import textarea from './components/textarea.js';
import markdownField from './components/markdown-field.js';
import select from './components/select.js';
import switchData from './components/switch.js';
import checkbox from './components/checkbox.js';
import radioGroup from './components/radio-group.js';
import segmentedControl from './components/segmented-control.js';
import dialog from './components/dialog.js';
import sheet from './components/sheet.js';
import toast from './components/toast.js';
import cookieNotice from './components/cookie-notice.js';
import progress from './components/progress.js';
import spinner from './components/spinner.js';
import menu from './components/menu.js';
import card from './components/card.js';
import list from './components/list.js';
import table from './components/table.js';
import carousel from './components/carousel.js';
import timeline from './components/timeline.js';
import navBar from './components/nav-bar.js';
import tabBar from './components/tab-bar.js';
import audioPlayer from './components/audio-player.js';
import themeToggle from './components/theme-toggle.js';

/** Componentes con página propia, en el orden de la barra lateral */
export const documented = [button, badge, avatar, icon, textField, textarea, markdownField, select, switchData, checkbox, radioGroup, segmentedControl, dialog, sheet, toast, cookieNotice, progress, spinner, menu, card, list, table, carousel, timeline, navBar, tabBar, audioPlayer, themeToggle];

export const groups = [
  {
    id: 'base',
    name: { es: 'Base', en: 'Basics' },
    items: [
      ['button', 'Botón', 'Button', 'Cinco variantes, tres tamaños, solo icono y ancho completo.', 'Five variants, three sizes, icon-only and full width.'],
      ['badge', 'Badge', 'Badge', 'Estados tintados con punto opcional.', 'Tinted statuses with an optional dot.'],
      ['avatar', 'Avatar', 'Avatar', 'Foto o iniciales sobre degradado, estado y aro de acento.', 'Photo or initials on a gradient, status and accent ring.'],
      ['icon', 'Icono', 'Icon', 'Iconos de línea de Lucide que heredan el color del texto.', 'Lucide line icons that inherit the text colour.'],
    ],
  },
  {
    id: 'forms',
    name: { es: 'Formularios', en: 'Forms' },
    items: [
      ['text-field', 'Campo de texto', 'Text field', 'Iconos por tipo: búsqueda, fechas, horas, año y contraseña.', 'Icons by type: search, dates, times, year and password.'],
      ['textarea', 'Área de texto', 'Textarea', 'Crece con el contenido y cuenta caracteres.', 'Grows with its content and counts characters.'],
      ['markdown-field', 'Editor de Markdown', 'Markdown editor', 'Barra de formato, atajos y vista previa.', 'Format bar, shortcuts and preview.'],
      ['select', 'Select', 'Select', 'Desplegable nativo con estilo propio.', 'Native dropdown with its own style.'],
      ['switch', 'Switch', 'Switch', 'Interruptor estilo iOS, en dos tamaños.', 'iOS-style toggle, in two sizes.'],
      ['checkbox', 'Checkbox', 'Checkbox', 'Casilla accesible con animación de marcado.', 'Accessible checkbox with a check animation.'],
      ['radio-group', 'Grupo de radios', 'Radio group', 'Opciones con descripción y teclado.', 'Options with descriptions and keyboard support.'],
      ['segmented-control', 'Control segmentado', 'Segmented control', 'Indicador que se desliza; neutro o de acento.', 'Sliding indicator; neutral or accent.'],
    ],
  },
  {
    id: 'overlays',
    name: { es: 'Avisos y capas', en: 'Feedback and overlays' },
    items: [
      ['dialog', 'Diálogo', 'Dialog', 'Modal nativo con foco atrapado y fondo difuminado.', 'Native modal with trapped focus and a blurred backdrop.'],
      ['sheet', 'Sheet', 'Sheet', 'Hoja que sube desde abajo y se cierra arrastrando.', 'Bottom sheet that closes with a drag.'],
      ['toast', 'Toast', 'Toast', 'Avisos de vidrio en seis posiciones.', 'Glass notifications in six positions.'],
      ['cookie-notice', 'Aviso de cookies', 'Cookie notice', 'Avisa con humor de que no hay nada que aceptar.', 'Says, with humour, that there’s nothing to accept.'],
      ['progress', 'Progreso', 'Progress', 'Determinado o indeterminado, con tonos y grosores.', 'Determinate or indeterminate, with tones and thicknesses.'],
      ['spinner', 'Spinner', 'Spinner', 'Estela de acento que sigue la redondez global.', 'Accent trail that follows the global roundness.'],
      ['menu', 'Menú', 'Menu', 'Menú contextual de vidrio con teclado.', 'Glass context menu with keyboard support.'],
    ],
  },
  {
    id: 'structure',
    name: { es: 'Estructura', en: 'Structure' },
    items: [
      ['card', 'Card', 'Card', 'Imagen, cabecera y pie opcionales; elevación y vidrio.', 'Optional image, header and footer; elevation and glass.'],
      ['list', 'Lista', 'List', 'Filas agrupadas estilo Ajustes de iOS.', 'Grouped rows in the style of iOS Settings.'],
      ['table', 'Tabla', 'Table', 'Densidad, filas alternas y scroll horizontal en móvil.', 'Density, striped rows and horizontal scroll on mobile.'],
      ['carousel', 'Carrusel', 'Carousel', 'Deslizar, teclado y autoplay con pausa.', 'Swipe, keyboard and autoplay with pause.'],
      ['timeline', 'Timeline', 'Timeline', 'Trayectoria alterna o a un lado, con hitos.', 'Alternating or one-sided timeline with milestones.'],
    ],
  },
  {
    id: 'navigation',
    name: { es: 'Navegación', en: 'Navigation' },
    items: [
      ['nav-bar', 'Barra de navegación', 'Navigation bar', 'Título grande que se recoge y pasa a vidrio.', 'Large title that collapses into glass.'],
      ['tab-bar', 'Barra de pestañas', 'Tab bar', 'Barra flotante de vidrio con resaltado deslizante.', 'Floating glass bar with a sliding highlight.'],
    ],
  },
  {
    id: 'media',
    name: { es: 'Medios y preferencias', en: 'Media and preferences' },
    items: [
      ['audio-player', 'Reproductor', 'Audio player', 'Radio en directo o pistas; tarjeta o mini reproductor.', 'Live radio or tracks; card or mini player.'],
      ['theme-toggle', 'Selector de tema', 'Theme toggle', 'Sistema, claro u oscuro; se recuerda entre visitas.', 'System, light or dark; remembered between visits.'],
    ],
  },
].map((g) => ({
  ...g,
  items: g.items.map(([slug, es, en, descEs, descEn]) => ({ slug, name: { es, en }, desc: { es: descEs, en: descEn }, documented: documented.some((d) => d.slug === slug) })),
}));

export const total = groups.reduce((n, g) => n + g.items.length, 0);
