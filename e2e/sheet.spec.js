/* El ancho de la hoja según la pantalla y su tamaño (UI-15) */
import { expect, test } from '@playwright/test';

const SIZES = [undefined, 'small', 'large'];

/** Abre una hoja y devuelve sus márgenes a los lados y su ancho, sin contar la animación */
async function open(page, size, width) {
  await page.setViewportSize({ width, height: 700 });
  await page.goto('/e2e/page.html');
  return page.evaluate(async (size) => {
    await customElements.whenDefined('dgonmej-ui-sheet');
    const sheet = document.createElement('dgonmej-ui-sheet');
    sheet.heading = 'Filtros';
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
    test(`en móvil ocupa todo el ancho: size ${size ?? 'sin indicar'}, ${width} px`, async ({ page }) => {
      expect(await open(page, size, width)).toEqual({ left: 0, right: 0, width });
    });
  }
}

test('en escritorio va centrada y con el ancho de su tamaño', async ({ page }) => {
  const widths = [];
  for (const size of SIZES) {
    const box = await open(page, size, 1280);
    expect(box.left).toBeCloseTo(box.right, 0);
    widths.push(await page.evaluate(() => document.querySelector('dgonmej-ui-sheet').shadowRoot.querySelector('dialog').offsetWidth));
  }
  expect(widths).toEqual([420, 340, 600]);
});
