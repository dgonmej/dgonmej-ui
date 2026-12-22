import { LitElement, html, css } from 'lit';
import { hostBase } from '../../shared/styles.js';
import { t } from '../../shared/i18n.js';

// The gradient's angle is animated as a registered property: that way the trail spins
// and the frame stays still (a spinning square would look wobbly).
const ANGLE = '--ui-spinner-angle';
const canAnimateAngle = typeof CSS !== 'undefined' && 'registerProperty' in CSS;
if (canAnimateAngle) {
  try {
    CSS.registerProperty({ name: ANGLE, syntax: '<angle>', inherits: false, initialValue: '0deg' });
  } catch {
    /* already registered by another copy of the library */
  }
}

/**
 * <dgonmej-ui-spinner size="small|medium|large|xlarge" tone="accent|neutral|current" label="Loading">
 * Loading indicator: a frame with a gradient trail running around its outline.
 * - size: 16 / 24 / 36 / 56 px (medium by default).
 * - tone: accent (accent colour), neutral (grey), current (inherits the text colour,
 *   for use inside buttons or other controls).
 * - Its shape follows the global roundness (--ui-radius-scale): a disc with the maximum,
 *   a very rounded square with the normal one and almost square with the straight one.
 */
export class DgonmejUiSpinner extends LitElement {
  static properties = {
    size: { type: String, reflect: true },
    tone: { type: String, reflect: true },
    label: { type: String },
  };

  static styles = [
    hostBase,
    css`
      :host {
        --_size: 24px;
        --_stroke: 3px;
        --_color: var(--ui-color-primary, #0066cc);
        /* 1.5 or more = disc; 1 = very rounded square; less = straighter */
        --_radius: min(50%, calc(34% * var(--ui-radius-scale, 1)));
        display: inline-block;
        position: relative;
        width: var(--_size);
        height: var(--_size);
        flex: none;
        vertical-align: middle;
      }

      :host([size='small']) {
        --_size: 16px;
        --_stroke: 2.5px;
      }
      :host([size='large']) {
        --_size: 36px;
        --_stroke: 4px;
      }
      :host([size='xlarge']) {
        --_size: 56px;
        --_stroke: 5px;
      }

      :host([tone='neutral']) {
        --_color: var(--ui-color-text-muted, #5e5e63);
      }
      :host([tone='current']) {
        --_color: currentColor;
      }

      /* Outline mask that respects any border-radius */
      .track,
      .arc {
        position: absolute;
        inset: 0;
        box-sizing: border-box;
        padding: var(--_stroke);
        border-radius: var(--_radius);
        -webkit-mask:
          linear-gradient(#000 0 0) content-box,
          linear-gradient(#000 0 0);
        -webkit-mask-composite: xor;
        mask:
          linear-gradient(#000 0 0) content-box exclude,
          linear-gradient(#000 0 0);
      }

      .track {
        background: var(--_color);
        opacity: 0.16;
      }

      .arc {
        background: conic-gradient(from var(--ui-spinner-angle, 0deg), transparent 0 18%, var(--_color) 100%);
        animation: sweep 0.9s linear infinite;
      }

      @keyframes sweep {
        to {
          --ui-spinner-angle: 360deg;
        }
      }

      /* Without registered properties: the whole frame spins */
      :host([fallback]) .arc {
        animation: spin 0.9s linear infinite;
      }

      @keyframes spin {
        to {
          transform: rotate(1turn);
        }
      }

      @media (prefers-reduced-motion: reduce) {
        .arc,
        :host([fallback]) .arc {
          animation-duration: 2.4s;
        }
      }
    `,
  ];

  constructor() {
    super();
    this.size = 'medium';
    this.tone = 'accent';
    this.label = '';
  }

  connectedCallback() {
    super.connectedCallback();
    this.toggleAttribute('fallback', !canAnimateAngle);
  }

  render() {
    return html`
      <span role="status" aria-label=${this.label || t(this, 'spinner.label')}>
        <span class="track"></span>
        <span class="arc"></span>
      </span>
    `;
  }
}

customElements.define('dgonmej-ui-spinner', DgonmejUiSpinner);
