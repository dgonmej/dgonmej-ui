import { LitElement, html, css, nothing } from 'lit';
import { ifDefined } from 'lit/directives/if-defined.js';
import { unsafeHTML } from 'lit/directives/unsafe-html.js';
import { hostBase, srOnly } from '../../shared/styles.js';
import { renderIcon } from '../../shared/icons.js';
import { t } from '../../shared/i18n.js';
import { markdownToHtml, htmlToMarkdown } from './markdown.js';
import '../menu/dgonmej-ui-menu.js';

export { markdownToHtml, htmlToMarkdown };

let uid = 0;

const URL_ONLY = /^(https?:\/\/|mailto:)\S+$/i;
const POPOVER = typeof HTMLElement !== 'undefined' && 'popover' in HTMLElement.prototype;
const TIP_DELAY = 450;

/* Herramientas de la barra. `marker` y `re` sirven para saber si el cursor esta dentro de ese formato. */
const TOOLS = {
  heading: { group: 'style' },
  bold: { icon: 'bold', key: 'b', group: 'inline', marker: '**', re: /\*\*(?!\s)(?:[^*]|\*(?!\*))+?(?<!\s)\*\*/g },
  italic: { icon: 'italic', key: 'i', group: 'inline', marker: '*', re: /(?<![*\w])\*(?!\s)[^*\n]+?(?<!\s)\*(?![*\w])|(?<!\w)_(?!\s)[^_\n]+?(?<!\s)_(?!\w)/g },
  link: { icon: 'link', key: 'k', group: 'inline', re: /\[[^\]\n]*\]\([^)\s]*\)/g },
  code: { icon: 'code', group: 'inline', marker: '`', re: /`[^`\n]+`/g },
  list: { icon: 'list', group: 'block', line: /^\s*[-*+]\s/ },
  ordered: { icon: 'list-ordered', group: 'block', line: /^\s*\d+[.)]\s/ },
  quote: { icon: 'quote', group: 'block', line: /^\s*>/ },
};
const DEFAULT_TOOLS = 'heading bold italic link code list ordered quote';

const PREFIX = { list: /^[-*+]\s+/, ordered: /^\d+[.)]\s+/, quote: /^>\s?/ };
const ANY_PREFIX = /^(#{1,6}\s+|[-*+]\s+|\d+[.)]\s+|>\s?)/;

const isMac = () => /Mac|iP(hone|ad|od)/.test(navigator.platform || navigator.userAgent || '');

/**
 * <dgonmej-ui-markdown-field label="Cuerpo" name="body" rows="8" helper="..." error="..."
 *   tools="heading bold italic link code list ordered quote" headings="2 3" autoresize required disabled>
 * Campo de texto largo para escribir en Markdown sin conocerlo: barra de formato que inserta la sintaxis
 * en el cursor (o alrededor de la seleccion), con los botones marcados segun donde esta el cursor, un
 * selector de titulos, una explicacion breve en cada boton y la pestana «Vista previa».
 * - tools: herramientas de la barra y su orden. Conviene pedir solo las que entiende el render de destino.
 * - headings: niveles de titulo del selector (por defecto «2 3»: titulo y subtitulo).
 * - renderer (propiedad JS): funcion (markdown) => HTML (string) o plantilla de Lit para la vista previa,
 *   para que se vea igual que en la web. Si devuelve un string, se inserta tal cual: debe venir saneado.
 *   Por defecto usa markdownToHtml(), que escapa todo.
 * - previewStyles (propiedad JS): CSS para la vista previa con la tipografia de la web. Los selectores son
 *   relativos a la vista previa (p. ej. `h2 { font-family: ... }`).
 * - mode: 'write' | 'preview'.
 * Al pegar desde Word, Google Docs o una web se conserva el formato que permiten `tools`. Atajos: ⌘/Ctrl+B,
 * ⌘/Ctrl+I, ⌘/Ctrl+K y ⌘/Ctrl+Alt+0-6 para los titulos. Pegar una URL con texto seleccionado crea el enlace,
 * e Intro dentro de una lista la continua (o la termina si el elemento esta vacio).
 * Participa en <form> como un textarea nativo.
 * Eventos: 'ui-input' y 'ui-change' con detail = { value }; 'ui-mode' con detail = { mode }.
 * Parts: 'field', 'toolbar', 'textarea', 'preview', 'tooltip'
 */
export class DgonmejUiMarkdownField extends LitElement {
  static formAssociated = true;

  static properties = {
    label: { type: String },
    name: { type: String, reflect: true },
    value: { type: String },
    placeholder: { type: String },
    helper: { type: String },
    error: { type: String },
    rows: { type: Number },
    maxRows: { type: Number, attribute: 'max-rows' },
    tools: { type: String },
    headings: { type: String },
    renderer: { attribute: false },
    previewStyles: { attribute: false },
    mode: { type: String, reflect: true },
    autoresize: { type: Boolean, reflect: true },
    required: { type: Boolean, reflect: true },
    disabled: { type: Boolean, reflect: true },
    _focusIndex: { state: true },
    _previewHeight: { state: true },
    _active: { state: true },
    _tip: { state: true },
  };

  static styles = [
    hostBase,
    srOnly,
    css`
      :host {
        display: block;
      }

      .head {
        display: flex;
        align-items: flex-end;
        justify-content: space-between;
        gap: var(--ui-space-3, 12px);
        margin: 0 0 var(--ui-space-2, 8px) var(--ui-space-1, 4px);
      }

      label {
        color: var(--ui-color-text, #1d1d1f);
        font-size: var(--ui-font-size-subhead, 0.9375rem);
        font-weight: 600;
      }

      .required {
        color: var(--ui-color-text-muted, #6e6e73);
        font-weight: 400;
      }

      /* Escribir / Vista previa: segmentado con una pastilla que se desliza */
      .tabs {
        position: relative;
        display: grid;
        grid-template-columns: 1fr 1fr;
        flex: none;
        margin-left: auto;
        padding: 2px;
        border-radius: var(--ui-radius-control, 999px);
        background: var(--ui-color-fill, rgb(120 120 128 / 0.12));
      }

      .thumb {
        position: absolute;
        inset: 2px auto 2px 2px;
        width: calc(50% - 2px);
        border-radius: var(--ui-radius-control, 999px);
        background: var(--ui-color-surface, #fff);
        box-shadow: var(--ui-shadow-sm, 0 1px 2px rgb(0 0 0 / 0.06), 0 1px 1px rgb(0 0 0 / 0.04));
        transition: transform var(--_base) var(--_ease);
      }

      :host([mode='preview']) .thumb {
        transform: translateX(100%);
      }

      .tab {
        position: relative;
        min-height: 28px;
        padding: 0 var(--ui-space-3, 12px);
        border: 0;
        border-radius: var(--ui-radius-control, 999px);
        background: none;
        color: var(--ui-color-text-muted, #6e6e73);
        font: inherit;
        font-size: var(--ui-font-size-footnote, 0.8125rem);
        font-weight: 600;
        white-space: nowrap;
        cursor: pointer;
        transition: color var(--_fast) var(--_ease);
      }

      .tab[aria-selected='true'] {
        color: var(--ui-color-text, #1d1d1f);
      }

      .tab:focus-visible,
      .tool:focus-visible {
        outline: 2px solid var(--_focus);
        outline-offset: 1px;
      }

      .field {
        overflow: hidden;
        border-radius: var(--ui-radius-md, 10px);
        background: var(--ui-color-fill, rgb(120 120 128 / 0.12));
        box-shadow: inset 0 0 0 1px transparent;
        transition:
          box-shadow var(--_fast) var(--_ease),
          background-color var(--_fast) var(--_ease);
      }

      .field:focus-within {
        background: var(--ui-color-surface, #fff);
        box-shadow:
          inset 0 0 0 1px color-mix(in srgb, var(--_focus) 55%, transparent),
          0 0 0 3px color-mix(in srgb, var(--_focus) 14%, transparent);
      }

      :host([mode='preview']) .field,
      :host([mode='preview']) .field:focus-within {
        background: var(--ui-color-surface, #fff);
        box-shadow: inset 0 0 0 1px var(--ui-color-separator, rgb(60 60 67 / 0.14));
      }

      :host([invalid]) .field,
      :host([invalid]) .field:focus-within {
        box-shadow:
          inset 0 0 0 1px var(--ui-color-danger, #c4001a),
          0 0 0 3px color-mix(in srgb, var(--ui-color-danger, #c4001a) 14%, transparent);
      }

      .toolbar {
        display: flex;
        align-items: center;
        gap: 2px;
        padding: var(--ui-space-1, 4px) var(--ui-space-2, 8px);
        border-bottom: 1px solid var(--ui-color-separator, rgb(60 60 67 / 0.14));
        /* En pantallas estrechas pasa a dos filas: todos los botones a la vista */
        flex-wrap: wrap;
      }

      .tool {
        display: inline-grid;
        place-items: center;
        flex: none;
        width: 36px;
        height: 36px;
        padding: 0;
        border: 0;
        border-radius: var(--ui-radius-sm, 6px);
        background: none;
        color: var(--ui-color-text-muted, #6e6e73);
        font: inherit;
        cursor: pointer;
        -webkit-tap-highlight-color: transparent;
        transition:
          background-color var(--_fast) var(--_ease),
          color var(--_fast) var(--_ease),
          transform var(--_fast) ease-out;
      }

      /* Formato activo donde esta el cursor */
      .tool[aria-pressed='true'] {
        background: var(--ui-color-primary-tint, rgb(0 113 227 / 0.12));
        color: var(--ui-color-primary-text, #0066cc);
      }

      .tool:active {
        transform: scale(0.97);
      }

      @media (hover: hover) {
        .tool:hover:not([aria-pressed='true']) {
          background: var(--ui-color-fill, rgb(120 120 128 / 0.12));
          color: var(--ui-color-text, #1d1d1f);
        }
      }

      /* Selector de titulos: muestra el estilo de la linea actual */
      .style-trigger {
        display: inline-flex;
        align-items: center;
        justify-content: space-between;
        gap: var(--ui-space-1, 4px);
        width: auto;
        min-width: 8.5em;
        padding: 0 var(--ui-space-2, 8px) 0 var(--ui-space-3, 12px);
        color: var(--ui-color-text, #1d1d1f);
        font-size: var(--ui-font-size-subhead, 0.9375rem);
        font-weight: 600;
        white-space: nowrap;
      }

      .style-trigger.is-heading {
        color: var(--ui-color-primary-text, #0066cc);
      }

      .style-trigger svg {
        opacity: 0.7;
      }

      dgonmej-ui-menu {
        flex: none;
      }

      @media (pointer: coarse) {
        .tool {
          width: 44px;
          height: 44px;
        }
        .style-trigger {
          width: auto;
        }
      }

      .sep {
        flex: none;
        width: 1px;
        height: 20px;
        margin: 0 var(--ui-space-1, 4px);
        background: var(--ui-color-separator, rgb(60 60 67 / 0.14));
      }

      textarea {
        display: block;
        box-sizing: border-box;
        width: 100%;
        min-height: calc(var(--_rows, 8) * 1.45em + 2 * var(--ui-space-3, 12px));
        padding: var(--ui-space-3, 12px) var(--ui-space-4, 16px);
        border: 0;
        outline: none;
        background: transparent;
        color: var(--ui-color-text, #1d1d1f);
        caret-color: var(--ui-color-primary, #0066cc);
        font: inherit;
        font-size: var(--ui-font-size-body, 1.0625rem);
        line-height: 1.45;
        resize: vertical;
      }

      textarea::placeholder {
        color: var(--ui-color-text-muted, #6e6e73);
      }

      textarea::selection {
        background: var(--ui-color-primary-tint, rgb(0 113 227 / 0.12));
      }

      :host([autoresize]) textarea {
        field-sizing: content;
        max-height: calc(var(--_max-rows, 24) * 1.45em + 2 * var(--ui-space-3, 12px));
        resize: none;
      }

      /* Vista previa: tipografia de lectura con los tokens (previewStyles la ajusta a la web) */
      .preview {
        box-sizing: border-box;
        padding: var(--ui-space-3, 12px) var(--ui-space-4, 16px);
        overflow-wrap: anywhere;
        color: var(--ui-color-text, #1d1d1f);
        font-size: var(--ui-font-size-body, 1.0625rem);
        line-height: var(--ui-line-height-body, 1.45);
        outline: none;
        animation: fade var(--_fast) var(--_ease);
      }

      .preview:focus-visible {
        box-shadow: inset 0 0 0 2px var(--_focus);
      }

      .preview > :first-child {
        margin-top: 0;
      }

      .preview > :last-child {
        margin-bottom: 0;
      }

      .preview :is(h1, h2, h3, h4, h5, h6) {
        margin: 1.2em 0 0.4em;
        font-family: var(--ui-font-family-display, -apple-system, BlinkMacSystemFont, "SF Pro Display", system-ui, sans-serif);
        font-weight: 700;
        letter-spacing: var(--ui-letter-spacing-tight, -0.02em);
        line-height: 1.2;
      }

      .preview h1 {
        font-size: var(--ui-font-size-title1, 1.75rem);
      }

      .preview h2 {
        font-size: var(--ui-font-size-title2, 1.375rem);
      }

      .preview h3 {
        font-size: var(--ui-font-size-title3, 1.25rem);
      }

      .preview :is(h4, h5, h6) {
        font-size: var(--ui-font-size-body, 1.0625rem);
      }

      .preview :is(p, ul, ol, blockquote, pre, table) {
        margin: 0 0 0.75em;
      }

      .preview :is(ul, ol) {
        padding-left: 1.4em;
      }

      .preview :is(ul, ol) :is(ul, ol) {
        margin: 0.25em 0 0;
      }

      .preview li + li {
        margin-top: 0.25em;
      }

      .preview a {
        color: var(--ui-color-primary-text, #0066cc);
        text-underline-offset: 0.15em;
      }

      .preview code {
        padding: 0.1em 0.35em;
        border-radius: var(--ui-radius-sm, 6px);
        background: var(--ui-color-fill, rgb(120 120 128 / 0.12));
        font-family: var(--ui-font-family-mono, ui-monospace, "SF Mono", SFMono-Regular, Menlo, Consolas, monospace);
        font-size: 0.88em;
      }

      .preview pre {
        padding: var(--ui-space-3, 12px);
        overflow-x: auto;
        border-radius: var(--ui-radius-sm, 6px);
        background: var(--ui-color-fill, rgb(120 120 128 / 0.12));
      }

      .preview pre code {
        padding: 0;
        background: none;
      }

      .preview blockquote {
        padding-left: var(--ui-space-3, 12px);
        border-left: 3px solid var(--ui-color-fill-strong, rgb(120 120 128 / 0.22));
        color: var(--ui-color-text-muted, #6e6e73);
      }

      .preview hr {
        margin: 1.2em 0;
        border: 0;
        border-top: 1px solid var(--ui-color-separator, rgb(60 60 67 / 0.14));
      }

      .preview table {
        display: block;
        max-width: 100%;
        overflow-x: auto;
        border-collapse: collapse;
        font-size: var(--ui-font-size-subhead, 0.9375rem);
      }

      .preview :is(th, td) {
        padding: var(--ui-space-2, 8px) var(--ui-space-3, 12px);
        border-bottom: 1px solid var(--ui-color-separator, rgb(60 60 67 / 0.14));
        text-align: left;
        vertical-align: top;
      }

      .preview th {
        color: var(--ui-color-text-muted, #6e6e73);
        font-weight: 600;
      }

      .preview img {
        max-width: 100%;
      }

      .empty {
        margin: 0;
        color: var(--ui-color-text-muted, #6e6e73);
      }

      /* Explicacion de cada boton: en la capa superior para que no la recorte ningun contenedor */
      .tip {
        position: fixed;
        inset: auto;
        box-sizing: border-box;
        max-width: min(260px, calc(100vw - 16px));
        margin: 0;
        padding: var(--ui-space-2, 8px) var(--ui-space-3, 12px);
        overflow: visible;
        border: 0;
        border-radius: var(--ui-radius-md, 10px);
        background: var(--ui-color-text, #1d1d1f);
        color: var(--ui-color-surface, #fff);
        box-shadow: var(--ui-shadow-md, 0 1px 3px rgb(0 0 0 / 0.06), 0 8px 24px -8px rgb(0 0 0 / 0.14));
        font-family: inherit;
        font-size: var(--ui-font-size-footnote, 0.8125rem);
        line-height: 1.35;
        pointer-events: none;
        opacity: 0;
        transition: opacity var(--_fast) ease-out;
      }

      .tip.open {
        opacity: 1;
      }

      .tip-title {
        display: flex;
        align-items: baseline;
        justify-content: space-between;
        gap: var(--ui-space-3, 12px);
        font-weight: 600;
      }

      .tip-key {
        opacity: 0.7;
        font-weight: 500;
        white-space: nowrap;
      }

      .tip-text {
        display: block;
        margin-top: 2px;
        opacity: 0.85;
      }

      .bottom {
        display: flex;
        align-items: center;
        gap: var(--ui-space-1, 4px);
        margin: var(--ui-space-2, 8px) var(--ui-space-1, 4px) 0;
        color: var(--ui-color-text-muted, #6e6e73);
        font-size: var(--ui-font-size-footnote, 0.8125rem);
      }

      .bottom.error {
        color: var(--ui-color-danger, #c4001a);
      }

      :host([disabled]) {
        opacity: 0.5;
        pointer-events: none;
      }

      @keyframes fade {
        from {
          opacity: 0;
        }
      }

      @media (prefers-reduced-motion: reduce) {
        .field,
        .thumb,
        .tab,
        .tool,
        .tip {
          transition: none;
        }
        .preview {
          animation: none;
        }
      }
    `,
  ];

  constructor() {
    super();
    this._internals = this.attachInternals();
    this._id = `ui-md-${++uid}`;
    this.label = '';
    this.value = '';
    this.placeholder = '';
    this.helper = '';
    this.error = '';
    this.rows = 8;
    this.maxRows = 24;
    this.tools = DEFAULT_TOOLS;
    this.headings = '2 3';
    this.renderer = undefined;
    this.previewStyles = '';
    this.mode = 'write';
    this.autoresize = false;
    this.required = false;
    this.disabled = false;
    this._focusIndex = 0;
    this._previewHeight = 0;
    this._active = {};
    this._tip = null;
    this._tipTimer = 0;
    this._tipShownAt = 0;
    this._onSelectionChange = () => {
      if (this.renderRoot?.activeElement === this._ta) this._syncActive();
    };
  }

  connectedCallback() {
    super.connectedCallback();
    document.addEventListener('selectionchange', this._onSelectionChange);
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    document.removeEventListener('selectionchange', this._onSelectionChange);
    clearTimeout(this._tipTimer);
  }

  get _ta() {
    return this.renderRoot?.querySelector('textarea');
  }

  get _tools() {
    return (this.tools || '').split(/[\s,]+/).filter((name) => TOOLS[name]);
  }

  get _levels() {
    return [...new Set((this.headings || '').split(/[\s,]+/).map(Number))].filter((n) => n >= 1 && n <= 6).sort((a, b) => a - b);
  }

  firstUpdated() {
    this._baseSheets = this.renderRoot.adoptedStyleSheets ? [...this.renderRoot.adoptedStyleSheets] : null;
    this._applyPreviewStyles();
  }

  updated(changed) {
    if (changed.has('value')) this._internals.setFormValue(this.value);
    if (changed.has('error')) this.toggleAttribute('invalid', Boolean(this.error));
    if (changed.has('previewStyles') && this._baseSheets) this._applyPreviewStyles();
    if (this.autoresize && this.mode === 'write' && !CSS.supports?.('field-sizing', 'content')) {
      const ta = this._ta;
      ta.style.height = 'auto';
      ta.style.height = `${ta.scrollHeight}px`;
    }
  }

  /* Estilos de la vista previa que pasa el consumidor, anidados bajo .preview */
  _applyPreviewStyles() {
    if (!this._baseSheets || typeof CSSStyleSheet === 'undefined') return;
    const source = String(this.previewStyles ?? '');
    if (!source.trim()) {
      this.renderRoot.adoptedStyleSheets = this._baseSheets;
      return;
    }
    const sheet = new CSSStyleSheet();
    sheet.replaceSync(`.preview { ${source} }`);
    this.renderRoot.adoptedStyleSheets = [...this._baseSheets, sheet];
  }

  formResetCallback() {
    this.value = '';
  }

  focus(options) {
    if (this.mode === 'preview') this.renderRoot?.querySelector('.tab')?.focus(options);
    else this._ta?.focus(options);
  }

  /** Cambia entre escribir y la vista previa, sin saltos de altura. */
  setMode(mode) {
    if (mode === this.mode) return;
    if (mode === 'preview') this._previewHeight = this.renderRoot.querySelector('.write')?.offsetHeight ?? 0;
    this._hideTip();
    this.mode = mode;
    this.dispatchEvent(new CustomEvent('ui-mode', { detail: { mode }, bubbles: true, composed: true }));
  }

  render() {
    const tabWrite = `${this._id}-tab-write`;
    const tabPreview = `${this._id}-tab-preview`;
    const panelWrite = `${this._id}-write`;
    const panelPreview = `${this._id}-preview`;
    const messageId = `${this._id}-msg`;
    const message = this.error || this.helper;
    const preview = this.mode === 'preview';
    return html`
      <div class="head">
        ${this.label
          ? html`<label for=${this._id} @click=${() => this.setMode('write')}>
              ${this.label}${this.required ? html` <span class="required">(${t(this, 'field.required')})</span>` : ''}
            </label>`
          : nothing}
        <div class="tabs" role="tablist" aria-label=${t(this, 'md.mode')} @keydown=${this._onTabsKeydown}>
          <span class="thumb" aria-hidden="true"></span>
          <button
            type="button"
            class="tab"
            role="tab"
            id=${tabWrite}
            aria-selected=${String(!preview)}
            aria-controls=${panelWrite}
            tabindex=${preview ? -1 : 0}
            @click=${() => this.setMode('write')}
          >
            ${t(this, 'md.write')}
          </button>
          <button
            type="button"
            class="tab"
            role="tab"
            id=${tabPreview}
            aria-selected=${String(preview)}
            aria-controls=${panelPreview}
            tabindex=${preview ? 0 : -1}
            @click=${() => this.setMode('preview')}
          >
            ${t(this, 'md.preview')}
          </button>
        </div>
      </div>
      <div class="field" part="field" style="--_rows: ${this.rows}; --_max-rows: ${this.maxRows}">
        <div class="write" role="tabpanel" id=${panelWrite} aria-labelledby=${tabWrite} ?hidden=${preview}>
          ${this._renderToolbar()}
          <textarea
            part="textarea"
            id=${this._id}
            rows=${this.rows}
            name=${ifDefined(this.name || undefined)}
            .value=${this.value}
            placeholder=${ifDefined(this.placeholder || undefined)}
            ?required=${this.required}
            ?disabled=${this.disabled}
            aria-label=${ifDefined(this.label ? undefined : this.placeholder || undefined)}
            aria-invalid=${this.error ? 'true' : 'false'}
            aria-describedby=${ifDefined(message ? messageId : undefined)}
            @input=${this._onInput}
            @change=${this._onChange}
            @keydown=${this._onKeydown}
            @keyup=${this._syncActive}
            @pointerup=${this._syncActive}
            @focus=${this._syncActive}
            @select=${this._syncActive}
            @paste=${this._onPaste}
          ></textarea>
        </div>
        ${preview
          ? html`<div
              class="preview"
              part="preview"
              role="tabpanel"
              id=${panelPreview}
              aria-labelledby=${tabPreview}
              tabindex="0"
              style=${this._previewHeight ? `min-height: ${this._previewHeight}px` : ''}
            >
              ${this._renderPreview()}
            </div>`
          : nothing}
      </div>
      ${message
        ? html`<div id=${messageId} class="bottom ${this.error ? 'error' : ''}">
            ${this.error ? renderIcon('warning', { size: 14 }) : ''}${message}
          </div>`
        : nothing}
      ${this._renderTip()}
    `;
  }

  /* Textos de cada herramienta: nombre, explicacion y atajo */
  _info(name) {
    const mac = isMac();
    const mod = mac ? '⌘' : 'Ctrl+';
    if (name === 'heading') {
      const keys = this._levels.length ? `${mod}${mac ? '⌥' : 'Alt+'}${this._levels[0]}` : '';
      return { label: t(this, 'md.style'), text: t(this, 'md.headingTip'), keys };
    }
    const key = TOOLS[name].key;
    return { label: t(this, `md.${name}`), text: t(this, `md.${name}Tip`), keys: key ? `${mod}${key.toUpperCase()}` : '' };
  }

  _renderToolbar() {
    const tools = this._tools;
    if (!tools.length) return nothing;
    const focus = Math.min(this._focusIndex, tools.length - 1);
    return html`<div
        class="toolbar"
        part="toolbar"
        role="toolbar"
        aria-label=${t(this, 'md.toolbar')}
        aria-controls=${this._id}
        @keydown=${this._onToolbarKeydown}
      >
        ${tools.map((name, i) => {
          const sep = i > 0 && TOOLS[tools[i - 1]].group !== TOOLS[name].group;
          return html`${sep ? html`<span class="sep" aria-hidden="true"></span>` : nothing}${name === 'heading'
            ? this._renderStyleMenu(i, focus)
            : this._renderTool(name, i, focus)}`;
        })}
      </div>
      <div class="sr-only">
        ${tools.map((name) => html`<span id="${this._id}-desc-${name}">${this._info(name).text}</span>`)}
      </div>`;
  }

  _toolEvents(name) {
    return {
      enter: (e) => e.pointerType === 'mouse' && this._scheduleTip(name, e.currentTarget),
      leave: () => this._hideTip(),
      focus: (e) => e.currentTarget.matches(':focus-visible') && this._showTip(name, e.currentTarget),
    };
  }

  _renderTool(name, i, focus) {
    const tool = TOOLS[name];
    const { label } = this._info(name);
    const on = { ...this._toolEvents(name) };
    return html`<button
      type="button"
      class="tool"
      data-tool=${name}
      tabindex=${i === focus ? 0 : -1}
      aria-label=${label}
      aria-pressed=${String(Boolean(this._active[name]))}
      aria-describedby="${this._id}-desc-${name}"
      aria-keyshortcuts=${ifDefined(tool.key ? `${isMac() ? 'Meta' : 'Control'}+${tool.key.toUpperCase()}` : undefined)}
      @mousedown=${(e) => e.preventDefault()}
      @pointerenter=${on.enter}
      @pointerleave=${on.leave}
      @focus=${on.focus}
      @blur=${on.leave}
      @pointerdown=${(e) => {
        if (e.pointerType !== 'mouse') this._touchTip = { name, el: e.currentTarget };
      }}
      @click=${() => {
        this._focusIndex = i;
        this._hideTip();
        this.run(name);
        // En pantallas tactiles no hay hover: la explicacion sale un momento al tocar
        if (this._touchTip?.name === name) {
          const { el } = this._touchTip;
          this._touchTip = null;
          this._showTip(name, el, 1600);
        }
      }}
    >
      ${renderIcon(tool.icon, { size: 18 })}
    </button>`;
  }

  _renderStyleMenu(i, focus) {
    const levels = this._levels;
    const current = this._active.heading || 0;
    const labelOf = (n) => (n ? t(this, `md.h${n}`) : t(this, 'md.paragraph'));
    const items = [0, ...levels].map((n) => ({ value: String(n), label: labelOf(n), icon: n === current ? 'check' : undefined }));
    const on = this._toolEvents('heading');
    return html`<dgonmej-ui-menu
      placement="bottom-start"
      label=${t(this, 'md.style')}
      .items=${items}
      @ui-select=${(e) => this._setHeading(Number(e.detail.value))}
    >
      <button
        slot="trigger"
        type="button"
        class="tool style-trigger ${current ? 'is-heading' : ''}"
        data-tool="heading"
        tabindex=${i === focus ? 0 : -1}
        aria-label="${t(this, 'md.style')}: ${labelOf(current)}"
        aria-describedby="${this._id}-desc-heading"
        @mousedown=${(e) => e.preventDefault()}
        @pointerenter=${on.enter}
        @pointerleave=${on.leave}
        @focus=${on.focus}
        @blur=${on.leave}
        @click=${() => {
          this._focusIndex = i;
          this._hideTip();
        }}
      >
        <span>${labelOf(current)}</span>${renderIcon('chevron-down', { size: 14 })}
      </button>
    </dgonmej-ui-menu>`;
  }

  _renderTip() {
    const info = this._tip ? this._info(this._tip.name) : null;
    return html`<div
      class="tip"
      part="tooltip"
      aria-hidden="true"
      popover=${POPOVER ? 'manual' : nothing}
      ?hidden=${!POPOVER && !this._tip}
    >
      ${info
        ? html`<span class="tip-title"><span>${info.label}</span>${info.keys ? html`<span class="tip-key">${info.keys}</span>` : nothing}</span>
            <span class="tip-text">${info.text}</span>`
        : nothing}
    </div>`;
  }

  _scheduleTip(name, el) {
    clearTimeout(this._tipTimer);
    // Si acaba de verse otra explicacion, la siguiente sale sin esperar (como en macOS)
    const warm = Date.now() - this._tipShownAt < 600;
    this._tipTimer = setTimeout(() => this._showTip(name, el), warm ? 0 : TIP_DELAY);
  }

  async _showTip(name, el, duration = 0) {
    clearTimeout(this._tipTimer);
    if (this.renderRoot.querySelector('dgonmej-ui-menu')?.open) return;
    this._tip = { name };
    await this.updateComplete;
    const tip = this.renderRoot.querySelector('.tip');
    if (!tip || !el.isConnected) return;
    if (POPOVER && !tip.matches(':popover-open')) tip.showPopover();
    const r = el.getBoundingClientRect();
    const w = tip.offsetWidth;
    const h = tip.offsetHeight;
    const left = Math.min(Math.max(8, r.left + r.width / 2 - w / 2), innerWidth - w - 8);
    const below = r.bottom + 8;
    const top = below + h > innerHeight - 8 ? r.top - h - 8 : below;
    tip.style.left = `${left}px`;
    tip.style.top = `${top}px`;
    tip.classList.add('open');
    this._tipShownAt = Date.now();
    if (duration) this._tipTimer = setTimeout(() => this._hideTip(), duration);
  }

  _hideTip() {
    clearTimeout(this._tipTimer);
    if (!this._tip) return;
    this._tipShownAt = Date.now();
    const tip = this.renderRoot.querySelector('.tip');
    tip?.classList.remove('open');
    if (POPOVER && tip?.matches(':popover-open')) tip.hidePopover();
    this._tip = null;
  }

  _renderPreview() {
    if (!this.value.trim()) return html`<p class="empty">${t(this, 'md.empty')}</p>`;
    const result = typeof this.renderer === 'function' ? this.renderer(this.value) : markdownToHtml(this.value);
    return typeof result === 'string' ? unsafeHTML(result) : result;
  }

  /** Aplica una herramienta de la barra ('bold', 'italic', 'link', 'code', 'list', 'ordered', 'quote'). */
  run(name) {
    if (this.disabled || !TOOLS[name] || name === 'heading') return;
    if (this.mode !== 'write') this.setMode('write');
    if (name === 'bold') this._wrap('bold', 'md.boldText');
    else if (name === 'italic') this._wrap('italic', 'md.italicText');
    else if (name === 'code') this._code();
    else if (name === 'link') this._link();
    else this._prefix(name);
  }

  /* ---------- Estado del cursor ---------- */

  /* Tramos de un formato en la linea del cursor: [inicio, fin] absolutos */
  _spans(name, value = this._ta.value, pos = this._ta.selectionStart) {
    const start = value.lastIndexOf('\n', pos - 1) + 1;
    let end = value.indexOf('\n', pos);
    if (end < 0) end = value.length;
    const line = value.slice(start, end);
    return [...line.matchAll(TOOLS[name].re)].map((m) => [start + m.index, start + m.index + m[0].length]);
  }

  _spanAt(name) {
    const ta = this._ta;
    const s = ta.selectionStart;
    const e = ta.selectionEnd;
    // Con el cursor justo antes o justo despues de las marcas no se cuenta como dentro
    return this._spans(name).find(([a, b]) => (s === e ? a < s && s < b : a <= s && e <= b));
  }

  _syncActive() {
    const ta = this._ta;
    if (!ta) return;
    const { value } = ta;
    const pos = ta.selectionStart;
    const start = value.lastIndexOf('\n', pos - 1) + 1;
    let end = value.indexOf('\n', pos);
    if (end < 0) end = value.length;
    const line = value.slice(start, end);
    const active = {};
    for (const name of this._tools) {
      const tool = TOOLS[name];
      if (tool.re) active[name] = Boolean(this._spanAt(name));
      else if (tool.line) active[name] = tool.line.test(line);
    }
    const h = line.match(/^#{1,6}(?=\s)/);
    active.heading = h ? h[0].length : 0;
    const changed = Object.keys({ ...active, ...this._active }).some((k) => active[k] !== this._active[k]);
    if (changed) this._active = active;
  }

  /* ---------- Edicion ---------- */

  /* Sustituye un tramo del texto conservando el deshacer del navegador cuando se puede */
  _replace(start, end, text, selStart = start + text.length, selEnd = selStart) {
    const ta = this._ta;
    ta.focus();
    ta.setSelectionRange(start, end);
    let ok = false;
    try {
      ok = document.execCommand(text ? 'insertText' : 'delete', false, text);
    } catch {
      ok = false;
    }
    if (!ok || ta.value.slice(start, start + text.length) !== text) {
      ta.setRangeText(text, start, end, 'end');
      ta.dispatchEvent(new Event('input', { bubbles: true }));
    }
    ta.setSelectionRange(selStart, selEnd);
    this._syncActive();
  }

  _selection() {
    const ta = this._ta;
    const { value } = ta;
    let s = ta.selectionStart;
    let e = ta.selectionEnd;
    // Al hacer doble clic se suele seleccionar tambien el espacio final
    while (s < e && /\s/.test(value[s])) s++;
    while (e > s && /\s/.test(value[e - 1])) e--;
    return { value, s, e, text: value.slice(s, e) };
  }

  _wrap(name, placeholderKey) {
    const { marker } = TOOLS[name];
    const n = marker.length;
    const { value, s, e, text } = this._selection();
    // La seleccion incluye las marcas: se quitan
    const inside =
      text.length > 2 * n &&
      text.startsWith(marker) &&
      text.endsWith(marker) &&
      (name !== 'italic' || (text[1] !== '*' && text[text.length - 2] !== '*'));
    if (inside) {
      const inner = text.slice(n, -n);
      this._replace(s, e, inner, s, s + inner.length);
      return;
    }
    // El cursor o la seleccion estan dentro de un tramo con ese formato: se quita el formato del tramo
    const span = this._spanAt(name);
    if (span) {
      const [a, b] = span;
      const m = value[a] === '_' ? 1 : n;
      const inner = value.slice(a + m, b - m);
      const ta = this._ta;
      const clamp = (p) => Math.min(Math.max(p - m, a), a + inner.length);
      this._replace(a, b, inner, clamp(ta.selectionStart), clamp(ta.selectionEnd));
      return;
    }
    const inner = text || t(this, placeholderKey);
    const gap = !text && /\S/.test(value[s - 1] ?? '') ? ' ' : '';
    this._replace(s, e, gap + marker + inner + marker, s + gap.length + n, s + gap.length + n + inner.length);
  }

  _code() {
    const { value, s, e, text } = this._selection();
    if (!text.includes('\n')) {
      this._wrap('code', 'md.codeText');
      return;
    }
    const lead = s > 0 && value[s - 1] !== '\n' ? '\n' : '';
    const block = `${lead}\`\`\`\n${text}\n\`\`\`${value[e] && value[e] !== '\n' ? '\n' : ''}`;
    const start = s + lead.length + 4;
    this._replace(s, e, block, start, start + text.length);
  }

  _link() {
    const { value, s, e, text } = this._selection();
    // Dentro de un enlace: se selecciona su direccion para cambiarla
    const span = this._spanAt('link');
    if (span) {
      const md = value.slice(span[0], span[1]);
      const urlStart = span[0] + md.indexOf('](') + 2;
      this._ta.focus();
      this._ta.setSelectionRange(urlStart, span[1] - 1);
      this._syncActive();
      return;
    }
    if (URL_ONLY.test(text)) {
      this._replace(s, e, `[](${text})`, s + 1);
      return;
    }
    const label = text || t(this, 'md.linkText');
    const url = 'https://';
    const md = `[${label}](${url})`;
    if (text) this._replace(s, e, md, s + label.length + 3, s + label.length + 3 + url.length);
    else {
      const gap = /\S/.test(value[s - 1] ?? '') ? ' ' : '';
      this._replace(s, e, gap + md, s + gap.length + 1, s + gap.length + 1 + label.length);
    }
  }

  /* Aplica `map` a cada linea de la seleccion (o a la del cursor) */
  _mapLines(map) {
    const ta = this._ta;
    const { value } = ta;
    const s0 = ta.selectionStart;
    const e0 = ta.selectionEnd;
    const start = value.lastIndexOf('\n', s0 - 1) + 1;
    let end = value.indexOf('\n', e0 > s0 && value[e0 - 1] === '\n' ? e0 - 1 : e0);
    if (end < 0) end = value.length;
    const original = value.slice(start, end);
    const lines = original.split('\n');
    const out = map(lines).join('\n');
    if (out === original) {
      ta.focus();
      return;
    }
    if (s0 === e0 && lines.length === 1) {
      const caret = Math.max(start, s0 + out.length - original.length);
      this._replace(start, end, out, caret);
    } else {
      this._replace(start, end, out, start, start + out.length);
    }
  }

  _prefix(kind) {
    this._mapLines((lines) => {
      const filled = lines.filter((l) => l.trim());
      const on = filled.length > 0 && filled.every((l) => PREFIX[kind].test(l.trimStart()));
      let k = 0;
      return lines.map((l) => {
        const [, indent, rest] = l.match(/^(\s*)(.*)$/);
        if (on) return indent + rest.replace(PREFIX[kind], '');
        if (!rest && lines.length > 1) return l;
        const bare = rest.replace(ANY_PREFIX, '');
        if (kind === 'quote') return `> ${indent}${bare}`;
        return `${indent}${kind === 'list' ? '- ' : `${++k}. `}${bare}`;
      });
    });
  }

  /** Pone la linea (o las lineas seleccionadas) como titulo del nivel indicado, o como texto normal con 0. */
  _setHeading(level) {
    if (this.mode !== 'write') this.setMode('write');
    this._mapLines((lines) =>
      lines.map((l) => {
        if (!l.trim() && lines.length > 1) return l;
        const bare = l.trimStart().replace(/^#{1,6}\s+/, '');
        return level ? `${'#'.repeat(level)} ${bare.replace(ANY_PREFIX, '')}` : bare;
      })
    );
  }

  /* ---------- Eventos ---------- */

  _onInput(e) {
    this.value = e.target.value;
    this._syncActive();
    this.dispatchEvent(new CustomEvent('ui-input', { detail: { value: this.value }, bubbles: true, composed: true }));
  }

  _onChange() {
    this.dispatchEvent(new CustomEvent('ui-change', { detail: { value: this.value }, bubbles: true, composed: true }));
  }

  _onKeydown(e) {
    const mod = e.metaKey || e.ctrlKey;
    if (mod && e.altKey && !e.shiftKey && /^Digit[0-6]$/.test(e.code) && this._tools.includes('heading')) {
      const level = Number(e.code.slice(5));
      if (level === 0 || this._levels.includes(level)) {
        e.preventDefault();
        this._setHeading(level);
      }
      return;
    }
    if (mod && !e.altKey && !e.shiftKey) {
      const name = Object.keys(TOOLS).find((n) => TOOLS[n].key === e.key.toLowerCase());
      if (name && this._tools.includes(name)) {
        e.preventDefault();
        this.run(name);
      }
      return;
    }
    if (e.key !== 'Enter' || e.shiftKey || e.altKey || e.isComposing) return;
    const ta = this._ta;
    const { value } = ta;
    const s = ta.selectionStart;
    if (s !== ta.selectionEnd) return;
    const start = value.lastIndexOf('\n', s - 1) + 1;
    const line = value.slice(start, s);
    const m = line.match(/^(\s*)(?:[-*+]\s+|(\d+)([.)])\s+|>\s?)/);
    if (!m) return;
    e.preventDefault();
    let lineEnd = value.indexOf('\n', s);
    if (lineEnd < 0) lineEnd = value.length;
    if (line.trim() === m[0].trim() && !value.slice(s, lineEnd).trim()) {
      // Elemento vacio: se termina la lista con una linea en blanco (si no, el texto siguiente seguiria dentro)
      this._replace(start, lineEnd, '\n', start + 1);
      return;
    }
    const next = m[2] ? `${m[1]}${Number(m[2]) + 1}${m[3]} ` : m[0];
    this._replace(s, s, `\n${next}`);
  }

  _onPaste(e) {
    const data = e.clipboardData;
    if (!data) return;
    const plain = data.getData('text/plain') ?? '';
    const pasted = plain.trim();
    const { value, s, e: end, text } = this._selection();
    // Una direccion pegada sobre texto seleccionado: enlace
    if (pasted && text && URL_ONLY.test(pasted) && !URL_ONLY.test(text) && !text.includes('\n') && this._tools.includes('link')) {
      e.preventDefault();
      this._replace(s, end, `[${text}](${pasted})`);
      return;
    }
    // HTML con formato (Word, Google Docs, una web): a Markdown
    const source = data.getData('text/html');
    if (!source) return;
    const md = htmlToMarkdown(source, { tools: this._tools, headings: this._levels });
    const flat = (str) => str.replace(/\s+/g, ' ').trim();
    if (!md || flat(md) === flat(plain)) return;
    e.preventDefault();
    const ta = this._ta;
    const a = ta.selectionStart;
    const b = ta.selectionEnd;
    const isBlock = md.includes('\n') || /^(#{1,6}\s|[-*+]\s|\d+[.)]\s|>)/.test(md);
    const before = isBlock && a > 0 && value[a - 1] !== '\n' ? '\n\n' : '';
    const after = isBlock && b < value.length && value[b] !== '\n' ? '\n\n' : '';
    this._replace(a, b, before + md + after);
  }

  _onToolbarKeydown(e) {
    const buttons = [...this.renderRoot.querySelectorAll('.tool')];
    const current = buttons.indexOf(this.renderRoot.activeElement);
    if (current < 0) return;
    if (e.key === 'Escape') {
      this._hideTip();
      return;
    }
    const last = buttons.length - 1;
    const next = { ArrowRight: current + 1, ArrowLeft: current - 1, Home: 0, End: last }[e.key];
    if (next === undefined) return;
    e.preventDefault();
    this._focusIndex = (next + buttons.length) % buttons.length;
    buttons[this._focusIndex].focus();
  }

  _onTabsKeydown(e) {
    if (!['ArrowRight', 'ArrowLeft', 'Home', 'End'].includes(e.key)) return;
    e.preventDefault();
    const mode = e.key === 'Home' ? 'write' : e.key === 'End' ? 'preview' : this.mode === 'write' ? 'preview' : 'write';
    this.setMode(mode);
    this.updateComplete.then(() => this.renderRoot.querySelector('.tab[aria-selected="true"]')?.focus());
  }
}

customElements.define('dgonmej-ui-markdown-field', DgonmejUiMarkdownField);
