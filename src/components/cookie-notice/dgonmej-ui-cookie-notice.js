import { LitElement, html, svg, css, nothing } from 'lit';
import { hostBase, material } from '../../shared/styles.js';
import { t } from '../../shared/i18n.js';

const STORAGE_KEY = 'dgonmej-ui-cookie-notice';
const BITE_MS = 120;
/* How long the vinyl takes to leave the notice when it is closed */
const EJECT_MS = 360;

/* Each shape: the dough, the initial bite, the chips, the bites when closing and the crumbs */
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
/* Vinyl (shape="vinyl"): it isn't bitten; it spins while the notice is open and leaves when closed */
const GROOVES = [9, 7.6, 6.2, 4.8];
let uid = 0;

const readDismissed = (key) => {
  try {
    return localStorage.getItem(key) === 'dismissed';
  } catch {
    return false;
  }
};

/**
 * Floating privacy notice: it explains, with humour, that no consent is asked for because
 * nothing that identifies anyone is stored. It appears once after `delay` ms and, when
 * closed, the cookie is eaten bite by bite and the dismissal is remembered in localStorage.
 *
 * <dgonmej-ui-cookie-notice href="/legal/#privacy" delay="1500"></dgonmej-ui-cookie-notice>
 * href: link to the privacy policy (without href the link isn't shown).
 * delay: ms until it appears (1500 by default).
 * storage-key: localStorage key ('dgonmej-ui-cookie-notice' by default).
 * shape: 'round' (round cookie, default), 'heart' (heart-shaped cookie) or 'vinyl'
 *   (a record that spins while the notice is open and leaves when closed; for music or radio sites).
 * force: shown even if it was already closed before (for demos).
 * heading / message / accept-label / link-label: replace the default texts
 * (heading is the question in bold; message, the answer below).
 * Methods: show() shows it right away; reset() forgets the dismissal.
 * Event: 'ui-dismiss' (no detail) when the button is pressed.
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
        --_vinyl: var(--ui-color-vinyl, #1d1d1f);
        --_groove: var(--ui-color-vinyl-groove, rgb(255 255 255 / 0.14));
        position: fixed;
        z-index: 900;
        left: 0;
        right: 0;
        bottom: calc(env(safe-area-inset-bottom) + var(--ui-space-4, 16px));
        pointer-events: none;
      }

      /* Centred inside the shadow DOM: a page reset (* { margin: 0 }) doesn't throw it off */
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
        /* backwards: when it ends it doesn't leave a transform set (WebKit loses the blur) */
        animation: notice-in var(--_slow) var(--_spring) backwards;
      }

      .notice.leaving {
        animation: notice-out var(--_base) var(--_ease) var(--_out-delay, 0ms) forwards;
      }

      /* The cookie: comes in with a wiggle and is eaten bite by bite when closed */
      .cookie {
        flex: none;
        width: 36px;
        height: 36px;
        overflow: visible;
        animation: wobble var(--_slow) var(--_ease) var(--_base) backwards;
      }
      /* Two identical names so that each bite restarts the animation */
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

      /* The vinyl: rolls in, spins slowly while it plays and when closed stops and leaves upwards */
      .vinyl {
        animation: roll-in var(--_slow) var(--_ease) var(--_base) backwards;
      }
      .vinyl .disc {
        fill: var(--_vinyl);
      }
      .vinyl .groove {
        fill: none;
        stroke: var(--_groove);
        stroke-width: 0.35;
      }
      .vinyl .sheen {
        fill: #fff;
        opacity: 0.16;
      }
      .vinyl .label-start {
        stop-color: var(--ui-color-vinyl-label, #ff9500);
      }
      .vinyl .label-end {
        stop-color: var(--ui-color-vinyl-label-end, #ff2d55);
      }
      .vinyl .hole {
        fill: var(--_vinyl);
      }
      .vinyl .spin {
        transform-origin: 12px 12px;
        animation: spin 6s linear infinite;
      }
      .leaving .vinyl {
        animation: eject ${EJECT_MS}ms var(--_ease) forwards;
      }
      .leaving .vinyl .spin {
        animation-play-state: paused;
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

      @keyframes roll-in {
        from {
          opacity: 0;
          transform: translateX(-12px) rotate(-200deg) scale(0.7);
        }
      }
      @keyframes spin {
        to {
          transform: rotate(360deg);
        }
      }
      @keyframes eject {
        30% {
          transform: translateY(3px);
        }
        100% {
          opacity: 0;
          transform: translateY(-28px) scale(0.9);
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
        .leaving .crumb,
        .vinyl .spin,
        .leaving .vinyl {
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

  /** Shows it right away, even if it was closed before. */
  show() {
    clearTimeout(this._timer);
    clearInterval(this._chewing);
    this._leaving = false;
    this._bites = 0;
    this.open = true;
  }

  /** Forgets the dismissal: it will appear again on the next visit. */
  reset() {
    try {
      localStorage.removeItem(this.storageKey);
    } catch {
      /* almacenamiento no disponible */
    }
  }

  render() {
    if (!this.open) return nothing;
    const vinyl = this.shape === 'vinyl';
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
        ${vinyl ? this._renderVinyl() : html`<svg class="cookie ${this._bites ? `chomp-${this._bites % 2}` : ''}" part="cookie" viewBox="0 0 24 24" aria-hidden="true">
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
        </svg>`}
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

  /* Record with grooves, a fixed shine and the label (with a stripe so the spin is noticeable) */
  _renderVinyl() {
    const label = `${this._mask}-label`;
    return html`<svg class="cookie vinyl" part="cookie" viewBox="0 0 24 24" aria-hidden="true">
      <defs>
        <linearGradient id=${label} x1="0" y1="0" x2="1" y2="1">
          <stop class="label-start" offset="0" />
          <stop class="label-end" offset="1" />
        </linearGradient>
      </defs>
      <circle class="disc" cx="12" cy="12" r="10.5" />
      ${GROOVES.map((r) => svg`<circle class="groove" cx="12" cy="12" r=${r} />`)}
      <path class="sheen" d="M12 12 4.6 4.6A10.5 10.5 0 0 1 8.2 2.2Z M12 12 19.4 19.4A10.5 10.5 0 0 1 15.8 21.8Z" />
      <g class="spin">
        <circle cx="12" cy="12" r="3.6" fill="url(#${label})" />
        <path d="M12 8.4a3.6 3.6 0 0 1 3.1 1.8" fill="none" stroke="#fff" stroke-opacity="0.7" stroke-width="0.7" stroke-linecap="round" />
        <circle class="hole" cx="12" cy="12" r="0.7" />
      </g>
    </svg>`;
  }

  /** Closes it (with the cookie eaten or the vinyl gone) and remembers the dismissal. */
  dismiss() {
    if (!this.open || this._leaving) return;
    try {
      localStorage.setItem(this.storageKey, 'dismissed');
    } catch {
      /* no storage: it will show up again on the next visit */
    }
    // Bites one at a time (changing the mask in the DOM repaints in every engine);
    // with reduced motion it just fades out.
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const vinyl = this.shape === 'vinyl';
    const total = reduced || vinyl ? 0 : 4;
    this._outDelay = reduced ? 0 : vinyl ? EJECT_MS : total * BITE_MS;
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
