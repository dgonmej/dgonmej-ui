/*
 * Reads a component's API from its own code (src/components/<name>/dgonmej-ui-<name>.js), so that
 * the documentation doesn't fall behind: properties from `static properties` (with their attribute, type and
 * default value from the constructor), and events and parts from the class comment («Event(s):» and
 * «Parts:»). The descriptions are written by hand in site/data/components/, in Spanish and in English.
 */
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

// From the project root (when building, import.meta.url points to the bundled output)
const root = resolve(process.cwd(), 'src/components');

/** Returns the block between the brace that opens at `start` and its matching one */
function block(source, start) {
  let depth = 0;
  for (let i = start; i < source.length; i++) {
    if (source[i] === '{') depth++;
    else if (source[i] === '}' && --depth === 0) return source.slice(start + 1, i);
  }
  return '';
}

/** List in single quotes on one line: 'ui-play', 'ui-pause' → ['ui-play', 'ui-pause'] */
const quoted = (line) => [...line.matchAll(/'([^']+)'/g)].map((m) => m[1]);

export function readApi(slug) {
  const source = readFileSync(resolve(root, slug, `dgonmej-ui-${slug}.js`), 'utf8');

  const doc = source.match(/\/\*\*([\s\S]*?)\*\/\s*export class/)?.[1] ?? '';
  const lines = doc.split('\n').map((l) => l.replace(/^\s*\*\s?/, ''));
  const events = quoted(lines.find((l) => /^Events?:/.test(l)) ?? '');
  const parts = quoted(lines.find((l) => /^Parts:/.test(l)) ?? '');

  const propsAt = source.indexOf('{', source.indexOf('static properties'));
  const defaults = {};
  const ctorAt = source.indexOf('constructor()');
  if (ctorAt > -1) {
    for (const m of block(source, source.indexOf('{', ctorAt)).matchAll(/this\.(\w+)\s*=\s*([^;]+);/g)) defaults[m[1]] = m[2].trim();
  }

  const properties = [];
  for (const m of block(source, propsAt).matchAll(/^\s*(\w+):\s*\{([^}]*)\}/gm)) {
    const [, name, options] = m;
    if (name.startsWith('_') || /state:\s*true/.test(options)) continue;
    const explicit = options.match(/attribute:\s*('([^']+)'|false)/);
    const attribute = explicit ? (explicit[1] === 'false' ? null : explicit[2]) : name.toLowerCase();
    const type = options.match(/type:\s*(\w+)/)?.[1] ?? null;
    properties.push({ name, attribute, type, reflect: /reflect:\s*true/.test(options), default: defaults[name] ?? null });
  }

  const own = { tag: `dgonmej-ui-${slug}`, properties, events, parts, formAssociated: /static formAssociated = true/.test(source) };

  // If it inherits from another component (e.g. sheet from dialog), add its API: its own takes precedence
  const parent = /extends DgonmejUi\w+ \{/.test(source) && source.match(/from '\.\.\/([\w-]+)\/dgonmej-ui-\1\.js'/)?.[1];
  if (!parent) return own;
  const base = readApi(parent);
  return {
    ...own,
    properties: [...base.properties.filter((p) => !properties.some((o) => o.name === p.name)), ...properties],
    events: events.length ? events : base.events,
    parts: parts.length ? parts : base.parts,
    formAssociated: own.formAssociated || base.formAssociated,
  };
}
