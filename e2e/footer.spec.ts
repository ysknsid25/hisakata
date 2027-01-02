import { expect, type Page, test } from '@playwright/test';
import { EXTERNAL_LINKS } from '../app/_lib/links';
import { PATHS, poemPath } from '../app/_lib/paths';
import { CONTACT_LABEL, COPYRIGHT } from '../app/_lib/site';

/** フッタより中身が短くなる、縦に長い画面 */
const TALL = { width: 1280, height: 1600 } as const;
/** 開くと 404 の画面になるパス */
const MISSING = '/missing';

/** 画面の下のフッタ */
const footer = (page: Page) => page.getByRole('contentinfo');

for (const path of [PATHS.home, PATHS.poems, PATHS.kimariji, poemPath(1), MISSING]) {
  test(`${path} の下に、著作権の表示と X の連絡先を出す`, async ({ page }) => {
    await page.goto(path);
    await expect(footer(page)).toContainText(COPYRIGHT);
    const contact = footer(page).getByRole('link', { name: CONTACT_LABEL });
    await expect(contact).toHaveAttribute('href', EXTERNAL_LINKS.contact);
    await expect(contact).toHaveAttribute('target', '_blank');
    await expect(contact).toHaveAttribute('rel', 'noopener noreferrer');
  });
}

test('中身が短い画面でも、フッタは画面の一番下に置く', async ({ page }) => {
  await page.setViewportSize(TALL);
  await page.goto(PATHS.home);
  const box = (await footer(page).boundingBox())!;
  expect(Math.round(box.y + box.height)).toBe(TALL.height);
});

test('観戦モードは、札を広く見せるためにフッタを出さない', async ({ page }) => {
  await page.goto(PATHS.spectate);
  await expect(page.getByRole('main')).toBeVisible();
  await expect(footer(page)).toBeHidden();
});
