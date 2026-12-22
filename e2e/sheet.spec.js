/* The sheet's width depending on the screen and its size (UI-15) */
import { expect, test } from '@playwright/test';

const SIZES = [undefined, 'small', 'large'];

/** Opens a sheet and returns its side margins and its width, ignoring the animation */
async function open(page, size, width) {
  await page.setViewportSize({ width, height: 700 });
  await page.goto('/e2e/page.html');
  return page.evaluate(async (size) => {
    await customElements.whenDefined('dgonmej-ui-sheet');
    const sheet = document.createElement('dgonmej-ui-sheet');
    sheet.heading = 'Filters';
    if (size) sheet.size = size;
    document.querySelector('main').append(sheet);
    await sheet.updateComplete;
    sheet.show();
    await sheet.updateComplete;
    const dialog = sheet.shadowRoot.querySelector('dialog');
    const { left, right, width } = dialog.getBoundingClientRect();
    return { left, right: document.documentElement.clientWidth - right, width };
  }, size);
}

for (const size of SIZES) {
  for (const width of [320, 639]) {
    test(`on mobile it takes the full width: size ${size ?? 'not set'}, ${width} px`, async ({ page }) => {
      expect(await open(page, size, width)).toEqual({ left: 0, right: 0, width });
    });
  }
}

test('on desktop it is centred and has the width of its size', async ({ page }) => {
  const widths = [];
  for (const size of SIZES) {
    const box = await open(page, size, 1280);
    expect(box.left).toBeCloseTo(box.right, 0);
    widths.push(await page.evaluate(() => document.querySelector('dgonmej-ui-sheet').shadowRoot.querySelector('dialog').offsetWidth));
  }
  expect(widths).toEqual([420, 340, 600]);
});
