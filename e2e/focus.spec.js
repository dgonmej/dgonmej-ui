/* El foco por código en los controles y su vuelta al disparador al cerrar un menú (UI-11) */
import { expect, test } from '@playwright/test';

const options = [
  { value: 'a', label: 'A' },
  { value: 'b', label: 'B' },
];

/** Pone un componente en la página vacía, con sus propiedades JS, y espera a que se pinte */
async function mount(page, markup, props = {}) {
  await page.goto('/e2e/page.html');
  await page.evaluate(
    async ([markup, props]) => {
      const main = document.querySelector('main');
      main.innerHTML = markup;
      const el = main.firstElementChild;
      await customElements.whenDefined(el.localName);
      Object.assign(el, props);
      await el.updateComplete;
    },
    [markup, props]
  );
}

/** El elemento que tiene el foco de verdad, dentro de los Shadow DOM que haga falta */
const focused = (page) =>
  page.evaluate(() => {
    let el = document.activeElement;
    while (el?.shadowRoot?.activeElement) el = el.shadowRoot.activeElement;
    return `${el.localName}${el.type === 'radio' ? `=${el.value}` : ''}`;
  });

const controls = [
  ['botón', '<dgonmej-ui-button>Guardar</dgonmej-ui-button>', {}, 'button'],
  ['botón con href', '<dgonmej-ui-button href="#x">Ver</dgonmej-ui-button>', {}, 'a'],
  ['campo de texto', '<dgonmej-ui-text-field label="Nombre"></dgonmej-ui-text-field>', {}, 'input'],
  ['área de texto', '<dgonmej-ui-textarea label="Nota"></dgonmej-ui-textarea>', {}, 'textarea'],
  ['editor de Markdown', '<dgonmej-ui-markdown-field label="Texto"></dgonmej-ui-markdown-field>', {}, 'textarea'],
  ['select', '<dgonmej-ui-select label="País"></dgonmej-ui-select>', { options }, 'select'],
  ['switch', '<dgonmej-ui-switch>Wi-Fi</dgonmej-ui-switch>', {}, 'button'],
  ['checkbox', '<dgonmej-ui-checkbox>Acepto</dgonmej-ui-checkbox>', {}, 'input'],
  ['radios sin elegir', '<dgonmej-ui-radio-group label="Plan"></dgonmej-ui-radio-group>', { options }, 'input=a'],
  ['radios con una opción elegida', '<dgonmej-ui-radio-group label="Plan"></dgonmej-ui-radio-group>', { options, value: 'b' }, 'input=b'],
  ['control segmentado', '<dgonmej-ui-segmented-control></dgonmej-ui-segmented-control>', { options, value: 'b' }, 'button'],
  ['selector de tema', '<dgonmej-ui-theme-toggle></dgonmej-ui-theme-toggle>', {}, 'button'],
  ['selector de tema en botón', '<dgonmej-ui-theme-toggle variant="button"></dgonmej-ui-theme-toggle>', {}, 'button'],
];

for (const [name, markup, props, expected] of controls) {
  test(`focus() lleva el foco al control: ${name}`, async ({ page }) => {
    await mount(page, markup, props);
    expect(await focused(page)).toBe('body');
    await page.evaluate(() => document.querySelector('main').firstElementChild.focus());
    expect(await focused(page)).toBe(expected);
  });
}

test('focus() en el control segmentado va al segmento elegido', async ({ page }) => {
  await mount(page, '<dgonmej-ui-segmented-control></dgonmej-ui-segmented-control>', { options, value: 'b' });
  await page.evaluate(() => document.querySelector('main').firstElementChild.focus());
  await expect(page.getByRole('radio', { name: 'B' })).toBeFocused();
});

test('focus({ preventScroll }) no mueve la página', async ({ page }) => {
  await mount(page, '<dgonmej-ui-button style="margin-top: 3000px">Abajo</dgonmej-ui-button>');
  await page.evaluate(() => document.querySelector('dgonmej-ui-button').focus({ preventScroll: true }));
  expect(await focused(page)).toBe('button');
  expect(await page.evaluate(() => scrollY)).toBe(0);
});

test('un botón deshabilitado no recibe el foco', async ({ page }) => {
  for (const attrs of ['disabled', 'disabled href="#x"']) {
    await mount(page, `<dgonmej-ui-button ${attrs}>No</dgonmej-ui-button>`);
    await page.evaluate(() => document.querySelector('dgonmej-ui-button').focus());
    expect(await focused(page)).toBe('body');
  }
});

test.describe('menú con un dgonmej-ui-button de disparador', () => {
  test.beforeEach(async ({ page }) => {
    await mount(page, '<dgonmej-ui-menu><dgonmej-ui-button slot="trigger">Acciones</dgonmej-ui-button></dgonmej-ui-menu>', { items: options });
    await page.getByRole('button', { name: 'Acciones' }).click();
    await expect(page.getByRole('menuitem', { name: 'A', exact: true })).toBeFocused();
  });

  test('Escape devuelve el foco al disparador', async ({ page }) => {
    await page.keyboard.press('Escape');
    await expect(page.getByRole('button', { name: 'Acciones' })).toBeFocused();
  });

  test('elegir una opción devuelve el foco al disparador', async ({ page }) => {
    await page.keyboard.press('ArrowDown');
    await page.keyboard.press('Enter');
    await expect(page.getByRole('button', { name: 'Acciones' })).toBeFocused();
    await expect(page.getByRole('menu')).toBeHidden();
  });
});
