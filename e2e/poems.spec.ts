import { expect, test } from '@playwright/test';
import { PATHS } from '../app/_lib/paths';
import { APP_NAME, POEMS_TITLE } from '../app/_lib/site';
import { plainText, poems } from './poems';

/** 1 首の項目に出る文字（ふりがなと空白を除く） */
const entry = ({ number, poet, kamiNoKu, shimoNoKu }: (typeof poems)[number]) =>
  `${number}番${poet}${kamiNoKu.join('')}${shimoNoKu.join('')}`;

test('メニューから一覧を開くと、100 首が番号順に並ぶ', async ({ page }) => {
  await page.goto(PATHS.home);
  await page.getByRole('button', { name: 'メニュー' }).click();
  await page.getByRole('link', { name: POEMS_TITLE }).click();

  await expect(page).toHaveURL(PATHS.poems);
  await expect(page).toHaveTitle(`${POEMS_TITLE} | ${APP_NAME}`);
  await expect(page.getByRole('heading', { level: 1, name: POEMS_TITLE })).toBeVisible();
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', new RegExp(`${PATHS.poems}$`));

  const items = page.getByRole('main').getByRole('listitem');
  await expect(items).toHaveCount(poems.length);
  for (const index of [0, poems.length - 1]) {
    await expect.poll(() => plainText(items.nth(index).getByRole('link'))).toBe(entry(poems[index]!));
  }
});

const VIEWPORTS = [
  { name: 'スマホの幅では、カードを 1 列に並べる', size: { width: 375, height: 667 }, sideBySide: false },
  { name: '広い画面では、カードを横に並べる', size: { width: 1280, height: 800 }, sideBySide: true },
];

for (const { name, size, sideBySide } of VIEWPORTS) {
  test(name, async ({ page }) => {
    await page.setViewportSize(size);
    await page.goto(PATHS.poems);
    const items = page.getByRole('main').getByRole('listitem');
    await expect(items).toHaveCount(poems.length);
    const [first, second] = [await items.nth(0).boundingBox(), await items.nth(1).boundingBox()];
    expect(first!.y === second!.y).toBe(sideBySide);
  });
}
