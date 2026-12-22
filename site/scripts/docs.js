/*
 * Documentation script (a single bundled one: the CSP of ui.dgonmej.com does not allow inline scripts).
 * Registers the components from the library's code and brings the examples to life.
 */
import '../../src/index.js';

// JS properties of the examples (arrays and objects don't go in attributes): data-props='{"items": [...]}'
for (const el of document.querySelectorAll('[data-props]')) Object.assign(el, JSON.parse(el.dataset.props));
// In the examples they go on their container, by selector: data-example-props='[["dgonmej-ui-menu", {"items": [...]}]]'
for (const preview of document.querySelectorAll('[data-example-props]')) {
  for (const [selector, props] of JSON.parse(preview.dataset.exampleProps)) {
    for (const el of preview.querySelectorAll(selector)) Object.assign(el, props);
  }
}

// Example buttons that call a component method (open a dialog, show a toast…):
// data-call='{"target": "dgonmej-ui-toast", "method": "show", "args": ["Guardado"]}', inside the same example
for (const button of document.querySelectorAll('[data-call]')) {
  button.addEventListener('ui-click', () => {
    const { target, method, args = [] } = JSON.parse(button.dataset.call);
    (button.closest('[data-preview]') ?? document).querySelector(target)?.[method](...args);
  });
}

// Mobile bar menu: each option is a path
document.querySelector('[data-nav-menu]')?.addEventListener('ui-select', (e) => {
  location.href = e.detail.value;
});

// Event log of each example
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

// Copy an example's code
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
      // No clipboard permission: the code is still there to select by hand
    }
  });
}

// Back to top, as in the demo
const toTop = document.querySelector('[data-to-top]');
if (toTop) {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  toTop.firstElementChild.addEventListener('ui-click', () => window.scrollTo({ top: 0, behavior: reduced.matches ? 'auto' : 'smooth' }));
  const update = () => toTop.classList.toggle('visible', window.scrollY > window.innerHeight * 0.6);
  window.addEventListener('scroll', update, { passive: true });
  update();
}
