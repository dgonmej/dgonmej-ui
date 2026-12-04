import { LitElement, html, svg, css, nothing } from 'lit';
import { hostBase, material } from '../../shared/styles.js';
import { t } from '../../shared/i18n.js';

const STORAGE_KEY = 'dgonmej-ui-cookie-notice';
const BITE_MS = 120;

/* Cada forma: la masa, el mordisco inicial, las pepitas, los bocados al cerrar y las migas */
const SHAPES = {
  round: {
    dough: svg`<circle class="dough" cx="12" cy="12" r="10" />`,
    firstBite: [21, 4, 4.5],
    chips: [
      [8, 8.5, 1.4],
      [14.5, 9, 1.1],
      [9.5, 15, 1.3],
      [15.5, 15.5, 1.5],
      [12, 12, 0.9],
    ],
    bites: [
      [5, 7, 5.5],
      [16, 21, 6.5],
      [4, 18, 6],
      [13, 12, 10],
    ],
    crumbs: [
      [6, 10, -6],
      [15, 19, 5],
      [8, 17, -3],
    ],
  },
  heart: {
    dough: svg`<path
      class="dough"
      d="M12 21.4 10.6 20.1C5.4 15.4 2 12.3 2 8.5 2 5.4 4.4 3 7.5 3c1.7 0 3.4.8 4.5 2.1C13.1 3.8 14.8 3 16.5 3 19.6 3 22 5.4 22 8.5c0 3.8-3.4 6.9-8.6 11.6L12 21.4Z"
    />`,
    firstBite: [21.5, 4.5, 4],
    chips: [
      [7, 8, 1.3],
      [12, 9.5, 1],
      [15.5, 8, 1.2],
      [9.5, 13.5, 1.3],
      [14, 14, 1.1],
    ],
    bites: [
      [3.5, 6, 5],
      [15, 19, 5.5],
      [5, 14, 5.5],
      [12, 11, 10.5],
    ],
    crumbs: [
      [5, 9, -6],
      [14, 17, 5],
      [8, 15, -3],
    ],
  },
};
let uid = 0;

const readDismissed = (key) => {
  try {
    return localStorage.getItem(key) === 'dismissed';
  } catch {
    return false;
  }
};

/**
 * Aviso flotante de privacidad: cuenta, con humor, que no se pide consentimiento porque
 * no se guarda nada que identifique a nadie. Aparece una vez tras `delay` ms y, al
 * cerrarlo, la galleta se come a bocados y el cierre se recuerda en localStorage.
 *
 * <dgonmej-ui-cookie-notice href="/legal/#privacidad" delay="1500"></dgonmej-ui-cookie-notice>
 * href: enlace a la politica de privacidad (sin href no se muestra el enlace).
 * delay: ms hasta que aparece (por defecto 1500).
 * storage-key: clave de localStorage (por defecto 'dgonmej-ui-cookie-notice').
 * shape: 'round' (galleta redonda, por defecto) o 'heart' (galleta en forma de corazon).
 * force: se muestra aunque ya se haya cerrado antes (para demos).
 * heading / message / accept-label / link-label: sustituyen los textos por defecto
 * (heading es la pregunta en negrita; message, la respuesta debajo).
 * Metodos: show() lo muestra ya; reset() olvida el cierre.
 * Evento: 'ui-dismiss' (sin detail) al pulsar el boton.
 * Parts: 'notice', 'cookie', 'heading', 'message', 'link', 'accept'
 */
export class DgonmejUiCookieNotice extends LitElement {
  static properties = {
    href: { type: String },
    delay: { type: Number },
    storageKey: { type: String, attribute: 'storage-key' },
    force: { type: Boolean },
    shape: { type: String, reflect: true },
    heading: { type: String },
    message: { type: String },
    acceptLabel: { type: String, attribute: 'accept-label' },
    linkLabel: { type: String, attribute: 'link-label' },
    open: { type: Boolean, reflect: true },
    _leaving: { state: true },
    _bites: { state: true },
  };

  static styles = [
    hostBase,
    material,
    css`
      :host {
        --_cookie: var(--ui-color-cookie, #d9a25e);
        --_chip: var(--ui-color-cookie-chip, #5c3a1e);
        --_spring: var(--ui-ease-spring, cubic-bezier(0.34, 1.4, 0.64, 1));
        position: fixed;
        z-index: 900;
        left: 0;
        right: 0;
        bottom: calc(env(safe-area-inset-bottom) + var(--ui-space-4, 16px));
        pointer-events: none;
      }

      /* Centrado dentro del shadow DOM: un reset de la pagina (* { margin: 0 }) no lo descoloca */
      .notice {
        width: min(600px, calc(100vw - 2 * var(--ui-space-4, 16px)));
        margin-inline: auto;
        box-sizing: border-box;
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        column-gap: var(--ui-space-3, 12px);
        row-gap: var(--ui-space-2, 8px);
        padding: var(--ui-space-2, 8px) var(--ui-space-2, 8px) var(--ui-space-2, 8px) var(--ui-space-3, 12px);
        border-radius: var(--ui-radius-lg, 16px);
        box-shadow: var(--ui-shadow-lg, 0 2px 6px rgb(0 0 0 / 0.06), 0 24px 48px -16px rgb(0 0 0 / 0.22));
        font-size: var(--ui-font-size-footnote, 0.8125rem);
        line-height: 1.4;
        pointer-events: auto;
        transform-origin: 50% 100%;
        /* backwards: al acabar no deja transform puesto (WebKit pierde el desenfoque) */
        animation: notice-in var(--_slow) var(--_spring) backwards;
      }

      .notice.leaving {
        animation: notice-out var(--_base) var(--_ease) var(--_out-delay, 0ms) forwards;
      }

      /* La galleta: entra con un meneo y se come a bocados al cerrar */
      .cookie {
        flex: none;
        width: 36px;
        height: 36px;
        overflow: visible;
        animation: wobble var(--_slow) var(--_ease) var(--_base) backwards;
      }
      /* Dos nombres iguales para que cada bocado reinicie la animacion */
      .cookie.chomp-1 {
        animation: chomp var(--_fast) var(--_spring);
      }
      .cookie.chomp-0 {
        animation: chomp-again var(--_fast) var(--_spring);
      }
      .dough {
        fill: var(--_cookie);
      }
      .chip {
        fill: var(--_chip);
      }
      .crumb {
        fill: var(--_cookie);
        opacity: 0;
      }
      .leaving .crumb {
        animation: crumb var(--_slow) var(--_ease) calc(var(--i) * 120ms) both;
      }

      .message {
        flex: 1 1 200px;
        margin: 0;
        min-width: 0;
        text-wrap: pretty;
      }
      .heading {
        display: block;
        margin-bottom: 2px;
        font-size: var(--ui-font-size-subhead, 0.9375rem);
        font-weight: 600;
        letter-spacing: -0.01em;
      }

      .actions {
        display: flex;
        align-items: center;
        gap: var(--ui-space-1, 4px);
        margin-inline-start: auto;
      }

      .link,
      .accept {
        display: inline-flex;
        align-items: center;
        min-height: 44px;
        padding: 0 var(--ui-space-3, 12px);
        border-radius: var(--ui-radius-control, 999px);
        font: inherit;
        font-weight: 600;
        white-space: nowrap;
        text-decoration: none;
        transition:
          transform var(--_fast) var(--_ease),
          background-color var(--_fast) var(--_ease);
      }

      .link {
        color: var(--ui-color-primary-text, #0066cc);
      }

      .accept {
        border: 0;
        color: var(--ui-color-primary-contrast, #ffffff);
        background:
          var(--ui-gradient-sheen, linear-gradient(180deg, rgb(255 255 255 / 0.22) 0%, rgb(255 255 255 / 0) 55%)),
          var(--ui-gradient-primary, linear-gradient(180deg, #0071e3 0%, #005bbf 100%));
        box-shadow: 0 6px 16px -6px var(--ui-color-primary-glow, rgb(0 113 227 / 0.4));
        cursor: pointer;
      }

      @media (hover: hover) {
        .link:hover {
          background: var(--ui-color-primary-tint, rgb(0 113 227 / 0.12));
        }
        .accept:hover {
          transform: translateY(-1px);
        }
      }

      .link:active,
      .accept:active {
        transform: scale(0.97);
      }

      .link:focus-visible,
      .accept:focus-visible {
        outline: 2px solid var(--_focus);
        outline-offset: 2px;
      }

      @keyframes notice-in {
        from {
          opacity: 0;
          transform: translateY(24px) scale(0.92);
        }
      }

      @keyframes notice-out {
        to {
          opacity: 0;
          transform: translateY(12px) scale(0.9);
        }
      }

      @keyframes wobble {
        0% {
          transform: rotate(-30deg) scale(0.6);
        }
        60% {
          transform: rotate(12deg) scale(1.08);
        }
        100% {
          transform: none;
        }
      }

      @keyframes chomp {
        50% {
          transform: scale(0.88) rotate(-6deg);
        }
      }
      @keyframes chomp-again {
        50% {
          transform: scale(0.88) rotate(6deg);
        }
      }

      @keyframes crumb {
        0% {
          opacity: 1;
          transform: translate(0, 0);
        }
        100% {
          opacity: 0;
          transform: translate(var(--dx), 14px);
        }
      }

      @media (prefers-reduced-motion: reduce) {
        .notice {
          animation-name: fade-in;
        }
        .notice.leaving {
          animation: fade-out var(--_base) linear both;
        }
        .cookie,
        .cookie[class*='chomp'],
        .leaving .crumb {
          animation: none;
        }
        .link,
        .accept {
          transition: background-color var(--_fast) linear;
        }
        .link:active,
        .accept:active,
        .accept:hover {
          transform: none;
        }
      }

      @keyframes fade-in {
        from {
          opacity: 0;
        }
      }
      @keyframes fade-out {
        to {
          opacity: 0;
        }
      }
    `,
  ];

  constructor() {
    super();
    this.href = '';
    this.delay = 1500;
    this.storageKey = STORAGE_KEY;
    this.force = false;
    this.shape = 'round';
    this.open = false;
    this._leaving = false;
    this._bites = 0;
    this._mask = `ui-cookie-bites-${++uid}`;
  }

  connectedCallback() {
    super.connectedCallback();
    if (this.force || !readDismissed(this.storageKey)) {
      this._timer = setTimeout(() => this.show(), this.delay);
    }
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    clearTimeout(this._timer);
    clearInterval(this._chewing);
  }

  /** Lo muestra ya, aunque se hubiera cerrado antes. */
  show() {
    clearTimeout(this._timer);
    clearInterval(this._chewing);
    this._leaving = false;
    this._bites = 0;
    this.open = true;
  }

  /** Olvida el cierre: volvera a aparecer en la proxima visita. */
  reset() {
    try {
      localStorage.removeItem(this.storageKey);
    } catch {
      /* almacenamiento no disponible */
    }
  }

  render() {
    if (!this.open) return nothing;
    const shape = SHAPES[this.shape] || SHAPES.round;
    const [fx, fy, fr] = shape.firstBite;
    return html`
      <div
        class="notice material ${this._leaving ? 'leaving' : ''}"
        style="--_out-delay: ${this._outDelay || 0}ms"
        part="notice"
        role="region"
        aria-label=${t(this, 'cookie.label')}
        @animationend=${this._onAnimationEnd}
      >
        <svg class="cookie ${this._bites ? `chomp-${this._bites % 2}` : ''}" part="cookie" viewBox="0 0 24 24" aria-hidden="true">
          <mask id=${this._mask} maskUnits="userSpaceOnUse" x="-2" y="-2" width="28" height="28">
            <rect x="-2" y="-2" width="28" height="28" fill="#fff" />
            <circle cx=${fx} cy=${fy} r=${fr} fill="#000" />
            ${shape.bites.slice(0, this._bites).map(([cx, cy, r]) => svg`<circle cx=${cx} cy=${cy} r=${r} fill="#000" />`)}
          </mask>
          <g mask="url(#${this._mask})">
            ${shape.dough}
            ${shape.chips.map(([cx, cy, r]) => svg`<circle class="chip" cx=${cx} cy=${cy} r=${r} />`)}
          </g>
          ${shape.crumbs.map(([cx, cy, dx], i) => svg`<circle class="crumb" style="--i: ${i}; --dx: ${dx}px" cx=${cx} cy=${cy} r="1" />`)}
        </svg>
        <p class="message">
          <strong class="heading" part="heading">${this.heading ?? t(this, 'cookie.heading')}</strong>
          <span part="message">${this.message || t(this, 'cookie.message')}</span>
        </p>
        <div class="actions">
          ${this.href
            ? html`<a class="link" part="link" href=${this.href}>${this.linkLabel || t(this, 'cookie.link')}</a>`
            : nothing}
          <button class="accept" part="accept" type="button" ?disabled=${this._leaving} @click=${this.dismiss}>
            ${this.acceptLabel || t(this, 'cookie.accept')}
          </button>
        </div>
      </div>
    `;
  }

  /** Lo cierra (con la galleta comida) y recuerda el cierre. */
  dismiss() {
    if (!this.open || this._leaving) return;
    try {
      localStorage.setItem(this.storageKey, 'dismissed');
    } catch {
      /* sin almacenamiento: volvera a salir en la proxima visita */
    }
    // Bocados de uno en uno (cambiar la mascara en el DOM se repinta en todos los motores);
    // con movimiento reducido solo se desvanece.
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const total = reduced ? 0 : 4;
    this._outDelay = total * BITE_MS;
    this._leaving = true;
    this._bites = 0;
    this._chewing = setInterval(() => {
      if (this._bites >= total) return clearInterval(this._chewing);
      this._bites += 1;
    }, BITE_MS);
    this.dispatchEvent(new CustomEvent('ui-dismiss', { bubbles: true, composed: true }));
  }

  _onAnimationEnd(e) {
    if (this._leaving && e.target === e.currentTarget && e.animationName.endsWith('out')) {
      clearInterval(this._chewing);
      this.open = false;
      this._leaving = false;
      this._bites = 0;
    }
  }
}

customElements.define('dgonmej-ui-cookie-notice', DgonmejUiCookieNotice);
