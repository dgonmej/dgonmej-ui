/* A menu taller than the room on screen stays inside it and scrolls (UI-17) */
import { expect, test } from '@playwright/test';

const items = Array.from({ length: 10 }, (_, i) => ({ value: `${i + 1}`, label: `Option ${i + 1}` }));

/** Puts a menu with its trigger at a given height of the page and opens it */
async function openMenu(page, { top, options = items, placement = 'bottom-start' }) {
  await page.goto('/e2e/page.html');
  await page.evaluate(
    async ([top, options, placement]) => {
      const main = document.querySelector('main');
      main.innerHTML = `<dgonmej-ui-menu placement="${placement}" style="position: fixed; left: 40px; top: ${top}px">
        <button slot="trigger">Actions</button></dgonmej-ui-menu>`;
      const menu = main.firstElementChild;
      await customElements.whenDefined(menu.localName);
      menu.items = options;
      menu.addEventListener('ui-select', (e) => (document.body.dataset.selected = e.detail.value));
      await menu.updateComplete;
    },
    [top, options, placement]
  );
  await page.getByRole('button', { name: 'Actions' }).click();
  await expect(page.getByRole('menu')).toBeVisible();
}

/** Position and scroll state of the menu, once its opening animation has ended */
const box = (page) =>
  page.getByRole('menu').evaluate(async (menu) => {
    await Promise.all(menu.getAnimations().map((a) => a.finished));
    const r = menu.getBoundingClientRect();
    return { top: r.top, bottom: r.bottom, height: window.innerHeight, scrolls: menu.scrollHeight > menu.clientHeight };
  });

const option = (page, n) => page.getByRole('menuitem', { name: `Option ${n}`, exact: true });

test.describe('menu on a short screen', () => {
  test.use({ viewport: { width: 660, height: 330 } });

  for (const [name, top, placement] of [
    ['at the top', 10, 'bottom-start'],
    ['in the middle', 150, 'bottom-start'],
    ['at the bottom', 270, 'bottom-start'],
    ['at the bottom, asking to open above', 270, 'top-start'],
  ]) {
    test(`stays on screen with the trigger ${name}`, async ({ page }) => {
      await openMenu(page, { top, placement });
      const b = await box(page);
      expect(b.top).toBeGreaterThanOrEqual(8);
      expect(b.bottom).toBeLessThanOrEqual(b.height - 8);
      expect(b.scrolls).toBe(true);
    });
  }

  test('the keyboard keeps the active option in view', async ({ page }) => {
    await openMenu(page, { top: 270 });
    await expect(option(page, 1)).toBeInViewport({ ratio: 1 });
    await page.keyboard.press('End');
    await expect(option(page, 10)).toBeFocused();
    await expect(option(page, 10)).toBeInViewport({ ratio: 1 });
    await page.keyboard.press('ArrowDown');
    await expect(option(page, 1)).toBeInViewport({ ratio: 1 });
    for (let n = 2; n <= 10; n++) {
      await page.keyboard.press('ArrowDown');
      await expect(option(page, n)).toBeInViewport({ ratio: 1 });
    }
  });

  test('the last option can be reached with the pointer', async ({ page }) => {
    await openMenu(page, { top: 270 });
    await option(page, 10).click();
    await expect(page.locator('body')).toHaveAttribute('data-selected', '10');
  });

  test('a resize does not reset the scroll, and more room removes the limit', async ({ page }) => {
    await openMenu(page, { top: 10 });
    const menu = page.getByRole('menu');
    await page.keyboard.press('End');
    const scrolled = await menu.evaluate((el) => el.scrollTop);
    await page.setViewportSize({ width: 650, height: 330 });
    await expect.poll(() => menu.evaluate((el) => el.scrollTop)).toBe(scrolled);
    await page.setViewportSize({ width: 660, height: 800 });
    await expect.poll(async () => (await box(page)).scrolls).toBe(false);
  });

  test('a menu that fits is not limited', async ({ page }) => {
    await openMenu(page, { top: 10, options: items.slice(0, 3) });
    expect((await box(page)).scrolls).toBe(false);
    expect(await page.getByRole('menu').evaluate((el) => el.style.maxHeight)).toBe('');
  });
});
