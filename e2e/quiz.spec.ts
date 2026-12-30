import { expect, test } from '@playwright/test';
import { PATHS } from '../app/_lib/paths';
import { answer, answerMarkMs, answerTimeLimitSeconds, choices, kamiNoKu, mark, play, progress, questionCounts, SECOND_MS, start } from './play';
import { poemOf } from './poems';

const [total] = questionCounts;
const SMALL_PHONE = { width: 320, height: 568 };
const CHOICES = 2;

test('1 秒ずつ数えて、時間切れは不正解になり、次の問題へ進む', async ({ page }) => {
  await start(page, total);
  await expect(page.getByRole('timer', { name: `残り${answerTimeLimitSeconds}秒` })).toBeVisible();
  await page.clock.runFor(SECOND_MS);
  await expect(page.getByRole('timer', { name: `残り${answerTimeLimitSeconds - 1}秒` })).toBeVisible();
  await page.clock.runFor((answerTimeLimitSeconds - 1) * SECOND_MS);
  await expect(mark(page, '不正解')).toBeVisible();
  await page.clock.runFor(answerMarkMs);
  await expect(progress(page, 2, total)).toBeVisible();
});

test('同じ歌は 2 回出ない', async ({ page }) => {
  await start(page, total);
  const numbers = [];
  for (let current = 1; current <= total; current++) {
    await expect(progress(page, current, total)).toBeVisible();
    numbers.push((await poemOf(kamiNoKu(page))).number);
    await answer(page, true);
  }
  expect(new Set(numbers).size).toBe(total);
});

test('小さいスマホでも、下の句の札が 2 枚ともスクロールせずに見える', async ({ page }) => {
  await page.setViewportSize(SMALL_PHONE);
  await start(page, total);
  await expect(choices(page)).toHaveCount(CHOICES);
  for (const card of await choices(page).all()) await expect(card).toBeInViewport({ ratio: 1 });
});

test('全問に答えると、結果の画面へ進む', async ({ page }) => {
  await play(page, Array.from({ length: total }, () => true));
  await expect(page).toHaveURL(PATHS.result);
});
