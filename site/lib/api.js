/*
 * Lee la API de un componente de su propio código (src/components/<nombre>/dgonmej-ui-<nombre>.js), para
 * que la documentación no se quede atrás: propiedades de `static properties` (con su atributo, tipo y
 * valor por defecto del constructor), y eventos y partes del comentario de la clase («Evento(s):» y
 * «Parts:»). Las descripciones van a mano en site/data/components/, en español y en inglés.
 */
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

// Desde la raíz del proyecto (al compilar, import.meta.url apunta a la salida empaquetada)
const root = resolve(process.cwd(), 'src/components');

/** Devuelve el bloque entre la llave que abre en `start` y su pareja */
function block(source, start) {
  let depth = 0;
  for (let i = start; i < source.length; i++) {
    if (source[i] === '{') depth++;
    else if (source[i] === '}' && --depth === 0) return source.slice(start + 1, i);
  }
  return '';
}

/** Lista entre comillas simples de una línea: 'ui-play', 'ui-pause' → ['ui-play', 'ui-pause'] */
const quoted = (line) => [...line.matchAll(/'([^']+)'/g)].map((m) => m[1]);

export function readApi(slug) {
  const source = readFileSync(resolve(root, slug, `dgonmej-ui-${slug}.js`), 'utf8');

  const doc = source.match(/\/\*\*([\s\S]*?)\*\/\s*export class/)?.[1] ?? '';
  const lines = doc.split('\n').map((l) => l.replace(/^\s*\*\s?/, ''));
  const events = quoted(lines.find((l) => /^Eventos?:/.test(l)) ?? '');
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

  // Si hereda de otro componente (p. ej. sheet de dialog), suma su API: lo propio manda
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
