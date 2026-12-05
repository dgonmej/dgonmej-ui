/*
 * Conversiones de Markdown para <dgonmej-ui-markdown-field>:
 * - markdownToHtml(): vista previa por defecto, con todo el texto escapado.
 * - htmlToMarkdown(): lo que se pega desde Word, Google Docs o una web, a Markdown.
 */

const ESC = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
const escape = (s) => s.replace(/[&<>"']/g, (c) => ESC[c]);
export const SAFE_URL = /^(https?:|mailto:|tel:|\/|#)/i;

function inline(text) {
  const codes = [];
  return escape(text)
    .replace(/`([^`]+)`/g, (_, c) => `\u0000${codes.push(c) - 1}\u0000`)
    .replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_, label, url) =>
      SAFE_URL.test(url)
        ? `<a href="${url}"${/^https?:/i.test(url) ? ' target="_blank" rel="noopener noreferrer"' : ''}>${label}</a>`
        : label
    )
    .replace(/\*\*(?!\s)([^*]+?)(?<!\s)\*\*/g, '<strong>$1</strong>')
    .replace(/\*(?!\s)([^*]+?)(?<!\s)\*/g, '<em>$1</em>')
    .replace(/(^|[^\w])_(?!\s)([^_]+?)(?<!\s)_(?![\w])/g, '$1<em>$2</em>')
    .replace(/\u0000(\d+)\u0000/g, (_, i) => `<code>${codes[i]}</code>`);
}

/**
 * Markdown basico a HTML: titulos, parrafos, listas (anidadas por sangria), citas, bloques de codigo,
 * separadores, **negrita**, *cursiva*, `codigo` y [enlaces](url). Todo el texto se escapa antes y solo
 * se enlazan URLs http(s), mailto, tel, rutas y anclas, asi que el resultado es seguro de insertar.
 */
export function markdownToHtml(source = '') {
  const lines = String(source ?? '').replace(/\r\n?/g, '\n').split('\n');
  const lists = [];
  let out = '';
  let para = [];
  let quote = [];

  const flushPara = () => {
    if (para.length) out += `<p>${inline(para.join('\n'))}</p>`;
    para = [];
  };
  const flushQuote = () => {
    if (quote.length) out += `<blockquote>${markdownToHtml(quote.join('\n'))}</blockquote>`;
    quote = [];
  };
  const closeLists = (indent = -1) => {
    while (lists.length && lists[lists.length - 1].indent > indent) out += `</li></${lists.pop().tag}>`;
  };
  const closeBlocks = () => {
    flushPara();
    closeLists();
  };

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const q = line.match(/^\s{0,3}>\s?(.*)$/);
    if (q) {
      closeBlocks();
      quote.push(q[1]);
      continue;
    }
    flushQuote();

    if (/^\s{0,3}```/.test(line)) {
      closeBlocks();
      const body = [];
      while (++i < lines.length && !/^\s{0,3}```/.test(lines[i])) body.push(lines[i]);
      out += `<pre><code>${escape(body.join('\n'))}</code></pre>`;
      continue;
    }
    if (!line.trim()) {
      closeBlocks();
      continue;
    }
    const h = line.match(/^\s{0,3}(#{1,6})\s+(.*?)\s*#*\s*$/);
    if (h) {
      closeBlocks();
      out += `<h${h[1].length}>${inline(h[2])}</h${h[1].length}>`;
      continue;
    }
    if (/^\s{0,3}([-*_])(\s*\1){2,}\s*$/.test(line)) {
      closeBlocks();
      out += '<hr>';
      continue;
    }
    const li = line.match(/^(\s*)([-*+]|\d+[.)])\s+(.*)$/);
    if (li) {
      flushPara();
      const indent = li[1].length;
      const tag = /\d/.test(li[2]) ? 'ol' : 'ul';
      closeLists(indent);
      const top = lists[lists.length - 1];
      if (top && top.indent === indent && top.tag === tag) out += '</li><li>';
      else {
        if (top && top.indent === indent) out += `</li></${lists.pop().tag}>`;
        out += `<${tag}><li>`;
        lists.push({ indent, tag });
      }
      out += inline(li[3]);
      continue;
    }
    if (lists.length && /^\s/.test(line)) {
      out += ` ${inline(line.trim())}`;
      continue;
    }
    closeLists();
    para.push(line.trim());
  }
  flushQuote();
  closeBlocks();
  return out;
}

/* ---------- HTML pegado a Markdown ---------- */

const SKIP = new Set(['SCRIPT', 'STYLE', 'META', 'LINK', 'TITLE', 'HEAD', 'TEMPLATE', 'NOSCRIPT', 'SVG', 'IMG', 'PICTURE', 'VIDEO', 'AUDIO', 'IFRAME', 'OBJECT', 'BUTTON', 'INPUT', 'SELECT', 'TEXTAREA']);
const BLOCKS = new Set(['P', 'DIV', 'SECTION', 'ARTICLE', 'HEADER', 'FOOTER', 'MAIN', 'ASIDE', 'NAV', 'FIGURE', 'FIGCAPTION', 'ADDRESS', 'DD', 'DT', 'DL', 'CENTER']);
const LIST_LINE = /^\s*(?:[-*+]|\d+[.)]) /;

const block = (text) => {
  const body = text
    .split('\n')
    .map((l) => l.trim())
    .join('\n')
    .trim();
  return body ? `\n\n${body}\n\n` : '';
};

const styleOf = (el) => {
  const s = (el.getAttribute?.('style') || '').toLowerCase();
  return {
    bold: /font-weight\s*:\s*(bold|bolder|[6-9]00)/.test(s),
    italic: /font-style\s*:\s*italic/.test(s),
    mono: /font-family\s*:[^;]*(mono|courier|consolas)/.test(s),
    msoIgnore: /mso-list\s*:\s*ignore/.test(s),
    msoList: /mso-list\s*:/.test(s),
  };
};

/**
 * Convierte HTML (lo que se pega desde Word, Google Docs o una web) a Markdown, quedandose solo con lo que
 * permiten `tools` (negrita, cursiva, enlaces, codigo, titulos, listas y citas) y ajustando los titulos a los
 * niveles de `headings`. Lo demas se queda como texto. El HTML se analiza con DOMParser, que no ejecuta
 * scripts ni carga imagenes.
 */
export function htmlToMarkdown(source, { tools = ['heading', 'bold', 'italic', 'link', 'code', 'list', 'ordered', 'quote'], headings = [2, 3] } = {}) {
  const has = (name) => tools.includes(name);
  const doc = new DOMParser().parseFromString(String(source ?? ''), 'text/html');

  const nearestLevel = (n) => {
    const wanted = Math.max(2, n);
    return [...headings].sort((a, b) => Math.abs(a - wanted) - Math.abs(b - wanted) || a - b)[0];
  };

  const wrap = (marker, tool, content, ctx, key) => {
    if (!has(tool) || ctx[key] || ctx.heading || ctx.pre) return content;
    const m = content.match(/^(\s*)([\s\S]*?)(\s*)$/);
    if (!m[2] || m[2].includes('\n\n')) return content;
    return `${m[1]}${marker}${m[2]}${marker}${m[3]}`;
  };

  const list = (el, ctx) => {
    const ordered = el.tagName === 'OL';
    let n = Number(el.getAttribute('start')) || 1;
    const items = [...el.children].filter((c) => c.tagName === 'LI');
    return items
      .map((li) => {
        let prefix = '';
        if (ordered && has('ordered')) prefix = `${n++}. `;
        else if (has('list') || (ordered && has('list'))) prefix = '- ';
        const lines = walkChildren(li, ctx)
          .split('\n')
          .filter((l) => l.trim());
        if (!lines.length) return '';
        const [first, ...rest] = lines;
        const pad = ' '.repeat(prefix.length || 2);
        return `\n${prefix}${first.trim()}${rest.map((l) => `\n${LIST_LINE.test(l) ? pad + l : pad + l.trim()}`).join('')}\n`;
      })
      .join('')
      .replace(/^/, '\n')
      .concat('\n');
  };

  function walkChildren(el, ctx) {
    return [...el.childNodes].map((c) => walk(c, ctx)).join('');
  }

  function walk(node, ctx) {
    if (node.nodeType === 3) {
      const text = node.nodeValue ?? '';
      return ctx.pre ? text : text.replace(/[\s ]+/g, ' ');
    }
    if (node.nodeType !== 1) return '';
    const tag = node.tagName.toUpperCase();
    if (SKIP.has(tag)) return '';
    const st = styleOf(node);
    if (st.msoIgnore) return ''; // viñeta o numero de una lista de Word

    switch (tag) {
      case 'BR':
        return '\n';
      case 'HR':
        return '\n\n';
      case 'B':
      case 'STRONG':
        // Google Docs envuelve todo en <b style="font-weight:normal">
        if (/font-weight\s*:\s*(normal|[1-4]00)/i.test(node.getAttribute('style') || '')) return walkChildren(node, ctx);
        return wrap('**', 'bold', walkChildren(node, { ...ctx, bold: true }), ctx, 'bold');
      case 'I':
      case 'EM':
      case 'CITE':
        return wrap('*', 'italic', walkChildren(node, { ...ctx, italic: true }), ctx, 'italic');
      case 'CODE':
      case 'KBD':
      case 'SAMP':
      case 'TT':
        return ctx.pre ? walkChildren(node, ctx) : wrap('`', 'code', node.textContent.replace(/\s+/g, ' '), ctx, 'code');
      case 'A': {
        const href = (node.getAttribute('href') || '').trim();
        const text = walkChildren(node, { ...ctx, link: true });
        if (!has('link') || ctx.link || !SAFE_URL.test(href) || href.startsWith('#') || !text.trim()) return text;
        const m = text.match(/^(\s*)([\s\S]*?)(\s*)$/);
        return `${m[1]}[${m[2].replace(/\s+/g, ' ')}](${href.replace(/\s/g, '%20').replace(/\)/g, '%29')})${m[3]}`;
      }
      case 'H1':
      case 'H2':
      case 'H3':
      case 'H4':
      case 'H5':
      case 'H6': {
        const text = walkChildren(node, { ...ctx, heading: true }).replace(/\s+/g, ' ').trim();
        if (!text) return '';
        if (has('heading') && headings.length) return block(`${'#'.repeat(nearestLevel(Number(tag[1])))} ${text}`);
        return block(has('bold') ? `**${text}**` : text);
      }
      case 'UL':
      case 'OL':
        return list(node, ctx);
      case 'LI': {
        const prefix = has('list') ? '- ' : '';
        return `\n${prefix}${walkChildren(node, ctx).replace(/\n+/g, ' ').trim()}\n`;
      }
      case 'BLOCKQUOTE': {
        const inner = walkChildren(node, ctx).replace(/\n{3,}/g, '\n\n').trim();
        if (!has('quote')) return block(inner);
        return `\n\n${inner
          .split('\n')
          .map((l) => (l.trim() ? `> ${l.trim()}` : '>'))
          .join('\n')}\n\n`;
      }
      case 'PRE': {
        const text = node.textContent.replace(/\n$/, '');
        return has('code') ? `\n\n\`\`\`\n${text}\n\`\`\`\n\n` : block(text);
      }
      case 'TR':
        return block(
          [...node.children]
            .map((c) => walkChildren(c, ctx).replace(/\s+/g, ' ').trim())
            .filter(Boolean)
            .join(' | ')
        );
      default: {
        let content = walkChildren(node, ctx);
        if (tag === 'SPAN' || tag === 'FONT') {
          if (st.mono) content = wrap('`', 'code', content, ctx, 'code');
          else {
            if (st.italic) content = wrap('*', 'italic', content, { ...ctx }, 'italic');
            if (st.bold) content = wrap('**', 'bold', content, { ...ctx }, 'bold');
          }
          return content;
        }
        // Parrafo de lista de Word (MsoListParagraph o mso-list en el estilo)
        if (tag === 'P' && (st.msoList || /MsoListParagraph/i.test(node.className))) {
          const marker = [...node.querySelectorAll('span')].find((s) => styleOf(s).msoIgnore)?.textContent.trim() ?? '';
          const ordered = /^\d+[.)]$/.test(marker);
          const prefix = ordered && has('ordered') ? `${parseInt(marker, 10)}. ` : has('list') ? '- ' : '';
          return `\n${prefix}${content.replace(/\n+/g, ' ').trim()}\n`;
        }
        return BLOCKS.has(tag) || tag === 'TABLE' || tag === 'TBODY' ? block(content) : content;
      }
    }
  }

  let md = walk(doc.body, {})
    .split('\n')
    .map((l) => l.replace(/\s+$/, ''))
    .join('\n')
    .replace(/\n{3,}/g, '\n\n');
  // Elementos de lista seguidos, sin lineas en blanco entre ellos
  md = md.replace(/^(\s*(?:[-*+]|\d+[.)]) .*)\n\n(?=\s*(?:[-*+]|\d+[.)]) )/gm, '$1\n');
  return md.trim();
}
