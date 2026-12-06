/*
 * Script de la documentación (uno solo y empaquetado: la CSP de ui.dgonmej.com no admite scripts en línea).
 * Registra los componentes desde el código de la librería y da vida a los ejemplos.
 */
import '../../src/index.js';

// Propiedades JS de los ejemplos (arrays y objetos no van en atributos): data-props='{"items": [...]}'
for (const el of document.querySelectorAll('[data-props]')) Object.assign(el, JSON.parse(el.dataset.props));
// En los ejemplos van en su contenedor, por selector: data-example-props='[["dgonmej-ui-menu", {"items": [...]}]]'
for (const preview of document.querySelectorAll('[data-example-props]')) {
  for (const [selector, props] of JSON.parse(preview.dataset.exampleProps)) {
    for (const el of preview.querySelectorAll(selector)) Object.assign(el, props);
  }
}

// Botones de los ejemplos que llaman a un método del componente (abrir un diálogo, lanzar un aviso…):
// data-call='{"target": "dgonmej-ui-toast", "method": "show", "args": ["Guardado"]}', dentro del mismo ejemplo
for (const button of document.querySelectorAll('[data-call]')) {
  button.addEventListener('ui-click', () => {
    const { target, method, args = [] } = JSON.parse(button.dataset.call);
    (button.closest('[data-preview]') ?? document).querySelector(target)?.[method](...args);
  });
}

// Menú de la barra en el móvil: cada opción es una ruta
document.querySelector('[data-nav-menu]')?.addEventListener('ui-select', (e) => {
  location.href = e.detail.value;
});

// Registro de eventos de cada ejemplo
for (const example of document.querySelectorAll('[data-log]')) {
  const output = example.querySelector('[data-log-output]');
  const preview = example.querySelector('[data-preview]');
  if (!output || !preview) continue;
  for (const name of example.dataset.log.split(' ')) {
    preview.addEventListener(name, (e) => {
      if (output.dataset.empty !== undefined) {
        output.textContent = '';
        delete output.dataset.empty;
      }
      const line = document.createElement('li');
      const tag = e.target.localName;
      line.innerHTML = '<code></code> <span></span>';
      line.firstChild.textContent = name;
      line.lastChild.textContent = `${tag}${e.detail ? ` · detail ${JSON.stringify(e.detail)}` : ''}`;
      output.prepend(line);
      while (output.children.length > 4) output.lastElementChild.remove();
    });
  }
}

// Copiar el código de un ejemplo
for (const button of document.querySelectorAll('[data-copy]')) {
  button.addEventListener('ui-click', async () => {
    const code = button.closest('[data-code]')?.querySelector('pre')?.textContent ?? '';
    try {
      await navigator.clipboard.writeText(code);
      const label = button.querySelector('[data-copy-label]');
      const original = label.textContent;
      label.textContent = button.dataset.copied;
      setTimeout(() => (label.textContent = original), 1600);
    } catch {
      // Sin permiso de portapapeles: el código sigue ahí para seleccionarlo a mano
    }
  });
}

// Volver arriba, como en la demo
const toTop = document.querySelector('[data-to-top]');
if (toTop) {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  toTop.firstElementChild.addEventListener('ui-click', () => window.scrollTo({ top: 0, behavior: reduced.matches ? 'auto' : 'smooth' }));
  const update = () => toTop.classList.toggle('visible', window.scrollY > window.innerHeight * 0.6);
  window.addEventListener('scroll', update, { passive: true });
  update();
}
