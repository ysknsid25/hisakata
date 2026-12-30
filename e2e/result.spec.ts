import { expect, test } from '@playwright/test';
import { EXTERNAL_LINKS } from '../app/_lib/links';
import { PATHS } from '../app/_lib/paths';
import { play, progress, questionCounts } from './play';

const [total] = questionCounts;
/** 先頭から correct 問だけ正解する */
const answers = (correct: number) => Array.from({ length: total }, (_, index) => index < correct);

for (const { correct, message, confetti } of [
  { correct: 4, message: 'すごい！', confetti: 1 },
  { correct: 3, message: 'あとすこし！', confetti: 0 },
  { correct: 2, message: 'もう少し頑張ろう', confetti: 0 },
]) {
  test(`${total}問中${correct}問正解なら「${message}」`, async ({ page }) => {
    await play(page, answers(correct));
    await expect(page.getByText(`${total}問中${correct}問正解`, { exact: true })).toBeVisible();
    await expect(page.getByText(message, { exact: true })).toBeVisible();
    await expect(page.getByTestId('confetti')).toHaveCount(confetti);
  });
}

test('結果を X と Bluesky で自慢でき、基金へ案内する', async ({ page, baseURL }) => {
  await play(page, answers(3));
  const text = `#HISAKATA で ${total}問中3問正解だったよ！みんなもかるたを覚えよう！`;
  const appUrl = `${baseURL}${PATHS.home}`;
  /** 投稿画面への URL */
  const linkTo = async (name: RegExp) => new URL((await page.getByRole('link', { name }).getAttribute('href'))!);

  const x = await linkTo(/^X で/);
  expect([x.origin + x.pathname, x.searchParams.get('text'), x.searchParams.get('url')]).toEqual([EXTERNAL_LINKS.xPost, text, appUrl]);
  const bluesky = await linkTo(/^Bluesky で/);
  expect([bluesky.origin + bluesky.pathname, bluesky.searchParams.get('text')]).toEqual([EXTERNAL_LINKS.blueskyPost, `${text} ${appUrl}`]);
  await expect(page.getByRole('link', { name: /ちはやふる基金/ })).toBeVisible();
});

test('もう一度を押すと、同じ問題数でやり直す', async ({ page }) => {
  await play(page, answers(total));
  await page.getByRole('button', { name: 'もう一度' }).click();
  await expect(page).toHaveURL(PATHS.quiz);
  await expect(progress(page, 1, total)).toBeVisible();
});
