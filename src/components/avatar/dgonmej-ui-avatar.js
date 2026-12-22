import { LitElement, html, css } from 'lit';
import { hostBase } from '../../shared/styles.js';
import { t } from '../../shared/i18n.js';

// Pairs of neighbouring colours for the initials background (white text with AA contrast)
const GRADIENTS = [
  ['#0071e3', '#004fa3'],
  ['#5e5ce6', '#3634a3'],
  ['#c4001a', '#8f0013'],
  ['#1a7030', '#0f4d1f'],
  ['#b25000', '#7a3700'],
  ['#8944ab', '#5e2a78'],
  ['#0a7a8f', '#065463'],
];

const initials = (name = '') =>
  name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase() || '')
    .join('');

const hash = (s = '') => [...s].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7);

// The blob's ring spins by animating an angle. To animate it the property has to be
// registered, and @property doesn't work inside Shadow DOM: it is registered once from here.
if (typeof CSS !== 'undefined' && CSS.registerProperty) {
  try {
    CSS.registerProperty({ name: '--ui-avatar-angle', syntax: '<angle>', inherits: false, initialValue: '200deg' });
  } catch {
    // Already registered (for example, if the module is loaded twice)
  }
}

/**
 * <dgonmej-ui-avatar name="Diego Gonzalez" src="photo.jpg" size="sm|md|lg|xl"
 *   shape="circle|rounded|blob" status="online|away|busy" ring>
 * Without an image (or if it fails), shows the initials over a gradient that depends on the name.
 * `ring`: ring with the accent gradient. `status`: status dot (announced together with the name).
 * `shape="blob"`: water drop shape that morphs without moving and floats gently; with
 *   `ring`, the ring is a spinning gradient (colours --ui-color-ring-1/2/3, derived from the accent). With «reduce
 *   motion» it stays round and still.
 * `--ui-avatar-size`: free size (e.g. 128px), takes precedence over `size`.
 * Parts: 'avatar', 'image' (e.g. ::part(image) { object-position: 50% 20% } to frame the photo)
 */
export class DgonmejUiAvatar extends LitElement {
  static properties = {
    name: { type: String },
    src: { type: String },
    size: { type: String, reflect: true },
    ring: { type: Boolean, reflect: true },
    shape: { type: String, reflect: true },
    status: { type: String, reflect: true },
    _failed: { state: true },
  };

  static styles = [
    hostBase,
    css`
      :host {
        --_size: 44px;
        /* Final size: the free one (--ui-avatar-size) or the one from "size" */
        --_s: var(--ui-avatar-size, var(--_size));
        --_shape: 50%;
        position: relative;
        display: inline-block;
        width: var(--_s);
        height: var(--_s);
        flex: none;
        vertical-align: middle;
      }

      :host([size='sm']) {
        --_size: 32px;
      }
      :host([size='lg']) {
        --_size: 64px;
      }
      :host([size='xl']) {
        --_size: 112px;
      }
      :host([shape='rounded']) {
        --_shape: calc(var(--_s) * 0.24 * var(--ui-radius-scale, 1));
      }

      .status {
        position: absolute;
        right: 0;
        bottom: 0;
        width: max(10px, calc(var(--_s) * 0.24));
        height: max(10px, calc(var(--_s) * 0.24));
        border-radius: 50%;
        box-shadow: 0 0 0 2px var(--ui-color-surface, #fff);
      }
      :host([shape='rounded']) .status {
        right: -2px;
        bottom: -2px;
      }
      .status.online {
        background: var(--ui-color-success, #1a7030);
      }
      .status.away {
        background: var(--ui-color-warning, #9a4a00);
      }
      .status.busy {
        background: var(--ui-color-danger, #c4001a);
      }

      .avatar {
        display: grid;
        place-items: center;
        box-sizing: border-box;
        width: 100%;
        height: 100%;
        overflow: hidden;
        border-radius: var(--_shape);
        color: #fff;
        font-size: calc(var(--_s) * 0.38);
        font-weight: 600;
        letter-spacing: 0.01em;
        user-select: none;
      }

      :host([ring]) .avatar {
        padding: calc(var(--_s) * 0.04);
        background: var(--ui-gradient-primary, linear-gradient(180deg, #0071e3 0%, #005bbf 100%));
      }

      .inner {
        display: grid;
        place-items: center;
        width: 100%;
        height: 100%;
        overflow: hidden;
        border-radius: var(--_shape);
        background: linear-gradient(160deg, var(--_from), var(--_to));
      }

      /* With a photo, the transparent areas show the surface, not the initials gradient */
      .inner.has-image {
        background: var(--ui-color-surface, #fff);
      }

      :host([ring]) .inner {
        box-shadow: 0 0 0 calc(var(--_s) * 0.03) var(--ui-color-surface, #fff);
      }

      img {
        width: 100%;
        height: 100%;
        object-fit: cover;
      }

      /*
       * Water drop. What works in Safari (iPhone):
       * - .avatar animates the shape and clips it (overflow), and the photo follows it with "inherit".
       * - The ring's spin goes on another layer (::before): if the shape and the spin are animated on the
       *   same element, Safari stops animating the shape.
       * - The ring layer is the same size as the photo (no bigger) so that no square peeks out.
       */
      :host([shape='blob']) .inner {
        border-radius: inherit;
      }

      :host([shape='blob'][ring]) .avatar {
        position: relative;
        isolation: isolate;
        background: none;
        box-shadow: 0 calc(var(--_s) * 0.1) calc(var(--_s) * 0.26) calc(var(--_s) * -0.08)
          var(--ui-color-primary-glow, rgb(0 113 227 / 0.4));
      }

      :host([shape='blob'][ring]) .avatar::before {
        content: '';
        position: absolute;
        inset: 0;
        z-index: -1;
        border-radius: inherit;
        background: conic-gradient(
          from var(--ui-avatar-angle, 200deg),
          var(--ui-color-ring-1, #0066cc),
          var(--ui-color-ring-2, #32ade6),
          var(--ui-color-ring-3, #5e5ce6),
          var(--ui-color-ring-1, #0066cc)
        );
      }

      @media (prefers-reduced-motion: no-preference) {
        :host([shape='blob']) .avatar {
          animation:
            blob var(--ui-duration-ambient, 4s) ease-in-out infinite alternate,
            float calc(var(--ui-duration-ambient, 4s) * 0.65) ease-in-out infinite alternate;
        }
        :host([shape='blob'][ring]) .avatar::before {
          animation: spin calc(var(--ui-duration-ambient, 4s) * 1.25) linear infinite;
        }
      }

      @keyframes blob {
        0% {
          border-radius: 62% 38% 56% 44% / 50% 62% 38% 50%;
        }
        33% {
          border-radius: 42% 58% 38% 62% / 62% 42% 58% 38%;
        }
        66% {
          border-radius: 63% 37% 46% 54% / 40% 56% 44% 60%;
        }
        100% {
          border-radius: 46% 54% 62% 38% / 56% 40% 60% 44%;
        }
      }

      @keyframes float {
        from {
          transform: translateY(0) scale(1);
        }
        to {
          transform: translateY(calc(var(--_s) * -0.025)) scale(1.02);
        }
      }

      @keyframes spin {
        from {
          --ui-avatar-angle: 200deg;
        }
        to {
          --ui-avatar-angle: 560deg;
        }
      }
    `,
  ];

  constructor() {
    super();
    this.name = '';
    this.src = '';
    this.size = 'md';
    this.ring = false;
    this.shape = 'circle';
    this.status = '';
    this._failed = false;
  }

  updated(changed) {
    if (changed.has('src')) this._failed = false;
  }

  get _statusText() {
    return ['online', 'away', 'busy'].includes(this.status) ? t(this, `avatar.${this.status}`) : '';
  }

  render() {
    const [from, to] = GRADIENTS[hash(this.name) % GRADIENTS.length];
    const showImage = this.src && !this._failed;
    return html`
      <div class="avatar" part="avatar" role="img" aria-label=${[this.name || t(this, 'avatar.label'), this._statusText].filter(Boolean).join(', ')}>
        <div class="inner ${showImage ? 'has-image' : ''}" style="--_from: ${from}; --_to: ${to}">
          ${showImage
            ? html`<img part="image" src=${this.src} alt="" @error=${() => (this._failed = true)} />`
            : html`<span aria-hidden="true">${initials(this.name)}</span>`}
        </div>
      </div>
      ${this._statusText ? html`<span class="status ${this.status}" aria-hidden="true"></span>` : ''}
    `;
  }
}

customElements.define('dgonmej-ui-avatar', DgonmejUiAvatar);
