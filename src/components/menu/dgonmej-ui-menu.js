import { LitElement, html, css, nothing } from 'lit';
import { hostBase, material } from '../../shared/styles.js';
import { renderIcon } from '../../shared/icons.js';
import { t } from '../../shared/i18n.js';

let uid = 0;

/**
 * <dgonmej-ui-menu placement="bottom-end" label="Actions"
 *   .items=${[{ value, label, icon?, destructive?, disabled? }, { separator: true }]}>
 *   <dgonmej-ui-button slot="trigger" variant="secondary" icon label="More options">...</dgonmej-ui-button>
 * </dgonmej-ui-menu>
 * Glass context menu anchored to its trigger. Keyboard: arrows, Home/End, Esc.
 * It is painted in the browser's top layer (Popover API), so no container with
 * overflow: hidden and no stacking context clips it. If it doesn't fit below, it opens
 * above (and vice versa), and it never goes off screen at the sides.
 * placement: 'bottom-start' | 'bottom-end' | 'top-start' | 'top-end'
 * Event: 'ui-select' with detail = { value }
 * Parts: 'menu', 'item'
 */
export class DgonmejUiMenu extends LitElement {
  static properties = {
    items: { type: Array },
    placement: { type: String, reflect: true },
    label: { type: String },
    open: { type: Boolean, reflect: true },
  };

  static styles = [
    hostBase,
    material,
    css`
      :host {
        position: relative;
        display: inline-block;
      }

      .menu {
        position: absolute;
        z-index: 30;
        top: calc(100% + 6px);
        left: 0;
        min-width: 220px;
        max-width: min(320px, calc(100vw - 32px));
        padding: 6px;
        border-radius: var(--ui-radius-md, 10px);
        box-shadow: var(--ui-shadow-lg, 0 2px 6px rgb(0 0 0 / 0.06), 0 24px 48px -16px rgb(0 0 0 / 0.22));
        transform-origin: top left;
        opacity: 0;
        transform: scale(0.94) translateY(-4px);
        transition:
          opacity var(--_fast) ease-out,
          transform var(--_base) var(--_ease);
      }

      /* Fully closed: out of the layout, so it doesn't cause scrolling even if it is next to the edge */
      .menu[hidden] {
        display: none;
      }

      /* With the Popover API: top layer and fixed position computed on open (inline top/left) */
      .menu[popover] {
        position: fixed;
        inset: auto;
        margin: 0;
        border: 0;
        /* _place limits the height to the room on screen; the options scroll inside */
        box-sizing: border-box;
        overflow-x: hidden;
        overflow-y: auto;
        overscroll-behavior: contain;
        scroll-padding-block: 6px;
        color: inherit;
      }

      /* If it doesn't fit on its side, it aligns to the opposite one */
      .menu.flip-x {
        left: auto;
        right: 0;
        transform-origin: top right;
      }

      :host([placement$='end']) .menu.flip-x {
        left: 0;
        right: auto;
        transform-origin: top left;
      }

      :host([placement$='end']) .menu {
        left: auto;
        right: 0;
        transform-origin: top right;
      }

      :host([placement^='top']) .menu {
        top: auto;
        bottom: calc(100% + 6px);
        transform-origin: bottom left;
      }

      :host([placement='top-end']) .menu {
        transform-origin: bottom right;
      }

      :host([open]) .menu {
        opacity: 1;
        transform: none;
      }

      /* Entry animation from display: none */
      @starting-style {
        :host([open]) .menu {
          opacity: 0;
          transform: scale(0.94) translateY(-4px);
        }
      }

      [role='menuitem'] {
        display: flex;
        align-items: center;
        gap: var(--ui-space-3, 12px);
        width: 100%;
        min-height: 40px;
        padding: 0 var(--ui-space-3, 12px);
        border: 0;
        border-radius: var(--ui-radius-sm, 6px);
        background: transparent;
        color: inherit;
        font: inherit;
        font-size: var(--ui-font-size-body, 1.0625rem);
        text-align: left;
        cursor: pointer;
        -webkit-tap-highlight-color: transparent;
      }

      [role='menuitem'] .text {
        flex: 1;
      }

      [role='menuitem'] .icon {
        flex: none;
        opacity: 0.8;
      }

      [role='menuitem'].destructive {
        color: var(--ui-color-danger, #c4001a);
      }

      [role='menuitem']:focus-visible,
      [role='menuitem']:active {
        outline: none;
        background: var(--ui-color-fill, rgb(120 120 128 / 0.12));
      }

      @media (hover: hover) {
        [role='menuitem']:hover:not(:disabled) {
          background: var(--ui-color-fill, rgb(120 120 128 / 0.12));
        }
      }

      [role='menuitem']:disabled {
        opacity: 0.4;
        cursor: not-allowed;
      }

      [role='separator'] {
        height: 1px;
        margin: 6px var(--ui-space-2, 8px);
        background: var(--ui-color-separator, rgb(60 60 67 / 0.14));
      }

      @media (prefers-reduced-motion: reduce) {
        .menu,
        :host([open]) .menu {
          transform: none;
        }
      }
    `,
  ];

  constructor() {
    super();
    this._id = `ui-menu-${++uid}`;
    this.items = [];
    this.placement = 'bottom-start';
    this.label = '';
    this.open = false;
    this._onDocPointer = this._onDocPointer.bind(this);
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    document.removeEventListener('pointerdown', this._onDocPointer, true);
    window.removeEventListener('scroll', this._reposition, { capture: true });
    window.removeEventListener('resize', this._reposition);
  }

  get _trigger() {
    return this.renderRoot.querySelector('slot[name="trigger"]')?.assignedElements()[0];
  }

  get _menuItems() {
    return [...this.renderRoot.querySelectorAll('[role="menuitem"]:not(:disabled)')];
  }

  get _popover() {
    return typeof HTMLElement !== 'undefined' && 'showPopover' in HTMLElement.prototype;
  }

  connectedCallback() {
    super.connectedCallback();
    this._reposition = () => this.open && this._place(this.renderRoot.querySelector('.menu'));
  }

  updated(changed) {
    const trigger = this._trigger;
    if (trigger) {
      // A dgonmej-ui-button forwards the state to its inner <button>; a native button carries it directly
      if ('expanded' in trigger) {
        trigger.haspopup = 'menu';
        trigger.expanded = String(this.open);
      } else {
        trigger.setAttribute('aria-haspopup', 'menu');
        trigger.setAttribute('aria-expanded', String(this.open));
      }
    }
    if (changed.has('open')) {
      const menu = this.renderRoot.querySelector('.menu');
      clearTimeout(this._hideTimer);
      if (this.open) {
        if (this._popover) {
          if (!menu.matches(':popover-open')) menu.showPopover();
          this._place(menu);
          menu.scrollTop = 0;
          window.addEventListener('scroll', this._reposition, { capture: true, passive: true });
          window.addEventListener('resize', this._reposition, { passive: true });
        } else {
          menu.hidden = false;
          this._fitInViewport(menu);
        }
        document.addEventListener('pointerdown', this._onDocPointer, true);
        this._focusItem(0);
      } else {
        document.removeEventListener('pointerdown', this._onDocPointer, true);
        window.removeEventListener('scroll', this._reposition, { capture: true });
        window.removeEventListener('resize', this._reposition);
        // Removed from the layout when the closing animation ends
        const duration = parseFloat(getComputedStyle(menu).transitionDuration.split(',').pop()) * 1000 || 0;
        this._hideTimer = setTimeout(() => {
          if (this.open) return;
          if (this._popover) {
            if (menu.matches(':popover-open')) menu.hidePopover();
          } else menu.hidden = true;
        }, duration);
      }
    }
  }

  /**
   * Places the menu (fixed position) next to the trigger, inside the screen. If it fits on
   * neither side, it takes the one with more room and limits its height.
   */
  _place(menu) {
    const anchor = (this._trigger || this).getBoundingClientRect();
    const gap = 6;
    const margin = 8;
    const minHeight = 96;
    const vw = document.documentElement.clientWidth;
    const vh = window.innerHeight;
    const [side, align] = (this.placement || 'bottom-start').split('-');
    // Height of the whole content, even if it is already limited (keeps the scroll position)
    const natural = menu.scrollHeight + menu.offsetHeight - menu.clientHeight;
    const roomBelow = vh - margin - anchor.bottom - gap;
    const roomAbove = anchor.top - gap - margin;
    const [preferred, other] = side === 'top' ? [roomAbove, roomBelow] : [roomBelow, roomAbove];
    const flip = natural > preferred && (natural <= other || other > preferred);
    const opensUp = (side === 'top') !== flip;
    const room = Math.max(opensUp ? roomAbove : roomBelow, Math.min(natural, minHeight));
    menu.style.maxHeight = natural > room ? `${Math.floor(room)}px` : '';
    const w = menu.offsetWidth;
    const h = menu.offsetHeight;
    let top = opensUp ? anchor.top - gap - h : anchor.bottom + gap;
    // With hardly any room on either side it overlaps the trigger, while the trigger is on screen
    if (anchor.bottom > 0 && anchor.top < vh) top = Math.max(margin, Math.min(top, vh - margin - h));
    let left = align === 'end' ? anchor.right - w : anchor.left;
    left = Math.min(Math.max(left, margin), vw - margin - w);
    const opensFrom = top < anchor.top ? 'bottom' : 'top';
    // right/bottom set to auto: the placement rules (absolute) must not stretch it
    menu.style.right = 'auto';
    menu.style.bottom = 'auto';
    menu.style.top = `${Math.round(top)}px`;
    menu.style.left = `${Math.round(left)}px`;
    menu.style.transformOrigin = `${opensFrom} ${align === 'end' ? 'right' : 'left'}`;
  }

  _fitInViewport(menu) {
    menu.classList.remove('flip-x');
    const r = menu.getBoundingClientRect();
    const margin = 8;
    if (r.right > window.innerWidth - margin || r.left < margin) menu.classList.add('flip-x');
  }

  render() {
    return html`
      <slot name="trigger" @click=${this._toggle} @slotchange=${() => this.requestUpdate()}></slot>
      <div
        id=${this._id}
        class="menu material"
        part="menu"
        popover=${this._popover ? 'manual' : nothing}
        ?hidden=${!this._popover}
        role="menu"
        aria-label=${this.label || t(this, 'menu.label')}
        @keydown=${this._onKeydown}
      >
        ${this.items.map((item) =>
          item.separator
            ? html`<div role="separator"></div>`
            : html`<button
                type="button"
                part="item"
                role="menuitem"
                tabindex="-1"
                class=${item.destructive ? 'destructive' : ''}
                ?disabled=${item.disabled}
                @click=${() => this._select(item.value)}
              >
                <span class="text">${item.label}</span>
                ${item.icon ? renderIcon(item.icon, { size: 18 }) : ''}
              </button>`
        )}
      </div>
    `;
  }

  _toggle() {
    this.open = !this.open;
  }

  _close({ focusTrigger = true } = {}) {
    if (!this.open) return;
    this.open = false;
    if (focusTrigger) this._trigger?.focus();
  }

  _select(value) {
    this._close();
    this.dispatchEvent(new CustomEvent('ui-select', { detail: { value }, bubbles: true, composed: true }));
  }

  _focusItem(index) {
    const items = this._menuItems;
    if (!items.length) return;
    items[(index + items.length) % items.length].focus();
  }

  _onKeydown(e) {
    const items = this._menuItems;
    const current = items.indexOf(this.renderRoot.activeElement);
    if (e.key === 'ArrowDown') this._focusItem(current + 1);
    else if (e.key === 'ArrowUp') this._focusItem(current - 1);
    else if (e.key === 'Home') this._focusItem(0);
    else if (e.key === 'End') this._focusItem(items.length - 1);
    else if (e.key === 'Escape') this._close();
    else if (e.key === 'Tab') return this._close({ focusTrigger: false });
    else return;
    e.preventDefault();
  }

  _onDocPointer(e) {
    if (!e.composedPath().includes(this)) this._close({ focusTrigger: false });
  }
}

customElements.define('dgonmej-ui-menu', DgonmejUiMenu);
