/* Programmatic focus on the controls and its return to the trigger when a menu closes (UI-11) */
import { expect, test } from '@playwright/test';

const options = [
  { value: 'a', label: 'A' },
  { value: 'b', label: 'B' },
];

/** Puts a component on the empty page, with its JS properties, and waits for it to render */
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

/** The element that really has the focus, inside as many Shadow DOMs as needed */
const focused = (page) =>
  page.evaluate(() => {
    let el = document.activeElement;
    while (el?.shadowRoot?.activeElement) el = el.shadowRoot.activeElement;
    return `${el.localName}${el.type === 'radio' ? `=${el.value}` : ''}`;
  });

const controls = [
  ['button', '<dgonmej-ui-button>Save</dgonmej-ui-button>', {}, 'button'],
  ['button with href', '<dgonmej-ui-button href="#x">View</dgonmej-ui-button>', {}, 'a'],
  ['text field', '<dgonmej-ui-text-field label="Name"></dgonmej-ui-text-field>', {}, 'input'],
  ['textarea', '<dgonmej-ui-textarea label="Note"></dgonmej-ui-textarea>', {}, 'textarea'],
  ['Markdown editor', '<dgonmej-ui-markdown-field label="Text"></dgonmej-ui-markdown-field>', {}, 'textarea'],
  ['select', '<dgonmej-ui-select label="Country"></dgonmej-ui-select>', { options }, 'select'],
  ['switch', '<dgonmej-ui-switch>Wi-Fi</dgonmej-ui-switch>', {}, 'button'],
  ['checkbox', '<dgonmej-ui-checkbox>I accept</dgonmej-ui-checkbox>', {}, 'input'],
  ['radios with nothing chosen', '<dgonmej-ui-radio-group label="Plan"></dgonmej-ui-radio-group>', { options }, 'input=a'],
  ['radios with a chosen option', '<dgonmej-ui-radio-group label="Plan"></dgonmej-ui-radio-group>', { options, value: 'b' }, 'input=b'],
  ['segmented control', '<dgonmej-ui-segmented-control></dgonmej-ui-segmented-control>', { options, value: 'b' }, 'button'],
  ['theme toggle', '<dgonmej-ui-theme-toggle></dgonmej-ui-theme-toggle>', {}, 'button'],
  ['theme toggle as a button', '<dgonmej-ui-theme-toggle variant="button"></dgonmej-ui-theme-toggle>', {}, 'button'],
];

for (const [name, markup, props, expected] of controls) {
  test(`focus() moves the focus to the control: ${name}`, async ({ page }) => {
    await mount(page, markup, props);
    expect(await focused(page)).toBe('body');
    await page.evaluate(() => document.querySelector('main').firstElementChild.focus());
    expect(await focused(page)).toBe(expected);
  });
}

test('focus() on the segmented control goes to the chosen segment', async ({ page }) => {
  await mount(page, '<dgonmej-ui-segmented-control></dgonmej-ui-segmented-control>', { options, value: 'b' });
  await page.evaluate(() => document.querySelector('main').firstElementChild.focus());
  await expect(page.getByRole('radio', { name: 'B' })).toBeFocused();
});

test('focus({ preventScroll }) does not scroll the page', async ({ page }) => {
  await mount(page, '<dgonmej-ui-button style="margin-top: 3000px">Down</dgonmej-ui-button>');
  await page.evaluate(() => document.querySelector('dgonmej-ui-button').focus({ preventScroll: true }));
  expect(await focused(page)).toBe('button');
  expect(await page.evaluate(() => scrollY)).toBe(0);
});

test('a disabled button does not receive the focus', async ({ page }) => {
  for (const attrs of ['disabled', 'disabled href="#x"']) {
    await mount(page, `<dgonmej-ui-button ${attrs}>No</dgonmej-ui-button>`);
    await page.evaluate(() => document.querySelector('dgonmej-ui-button').focus());
    expect(await focused(page)).toBe('body');
  }
});

test.describe('menu with a dgonmej-ui-button as trigger', () => {
  test.beforeEach(async ({ page }) => {
    await mount(page, '<dgonmej-ui-menu><dgonmej-ui-button slot="trigger">Actions</dgonmej-ui-button></dgonmej-ui-menu>', { items: options });
    await page.getByRole('button', { name: 'Actions' }).click();
    await expect(page.getByRole('menuitem', { name: 'A', exact: true })).toBeFocused();
  });

  test('Escape returns the focus to the trigger', async ({ page }) => {
    await page.keyboard.press('Escape');
    await expect(page.getByRole('button', { name: 'Actions' })).toBeFocused();
  });

  test('choosing an option returns the focus to the trigger', async ({ page }) => {
    await page.keyboard.press('ArrowDown');
    await page.keyboard.press('Enter');
    await expect(page.getByRole('button', { name: 'Actions' })).toBeFocused();
    await expect(page.getByRole('menu')).toBeHidden();
  });
});
