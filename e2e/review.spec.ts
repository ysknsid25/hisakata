import { expect, test, type Page } from '@playwright/test';
import { PATHS } from '../app/_lib/paths';
import { mark, play, progress, questionCounts } from './play';
import { plainText, poems } from './poems';

const [total] = questionCounts;
/** 1 問目だけ正解する */
const RESULTS = Array.from({ length: total }, (_, index) => index === 0);

/** 前の歌へのボタン */
const previous = (page: Page) => page.getByRole('button', { name: '前の歌' });
/** 次の歌へのボタン */
const next = (page: Page) => page.getByRole('button', { name: '次の歌' });

/** 出題した歌を復習する画面を開く */
async function review(page: Page) {
  const asked = await play(page, RESULTS);
  await page.getByRole('button', { name: '復習する' }).click();
  await expect(page).toHaveURL(PATHS.review);
  return asked;
}

/** 歌の番号・よみ人・現代語訳・解説が出ていることを確かめる */
async function expectPoem(page: Page, poem: (typeof poems)[number]) {
  await expect.poll(() => plainText(page.getByRole('heading', { level: 2 }))).toBe(`${poem.number}番${poem.poet}`);
  await expect(page.getByRole('heading', { name: '現代語訳' })).toBeVisible();
  await expect(page.getByText(poem.translation)).toBeVisible();
  await expect(page.getByRole('heading', { name: '解説' })).toBeVisible();
  await expect(page.getByText(poem.explanation)).toBeVisible();
}

test('出題した順に、正誤・現代語訳・解説を見られる', async ({ page }) => {
  const asked = await review(page);
  for (const [index, poem] of asked.entries()) {
    await expect(progress(page, index + 1, total)).toBeVisible();
    await expect(mark(page, RESULTS[index] ? '正解' : '不正解')).toBeVisible();
    await expectPoem(page, poem);
    await expect(previous(page)).toBeEnabled({ enabled: index > 0 });
    await expect(next(page)).toBeEnabled({ enabled: index < total - 1 });
    if (index < total - 1) await next(page).click();
  }
  await previous(page).click();
  await expect(progress(page, total - 1, total)).toBeVisible();
});

test('左上のばつで、結果の画面に戻る', async ({ page }) => {
  await review(page);
  await page.getByRole('button', { name: '復習を終える' }).click();
  await expect(page).toHaveURL(PATHS.result);
  await expect(page.getByText(`${total}問中1問正解`, { exact: true })).toBeVisible();
});
