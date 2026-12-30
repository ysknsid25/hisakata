import { expect, test, type Page } from '@playwright/test';
import { PATHS } from '../app/_lib/paths';
import { EXCLUDE_LEARNED_HINT, EXCLUDE_LEARNED_LABEL } from '../app/_lib/site';
import { answer, questionCounts, start } from './play';
import { poems } from './poems';

const [total] = questionCounts;
/** 覚えた印を大量に付けるので、保存を待つ時間を延ばす */
const SAVE_TIMEOUT = 30_000;

/** 指定した番号のほかを、すべて覚えたことにする */
async function learnAllBut(page: Page, rest: number[]) {
  await page.goto(PATHS.poems);
  const boxes = page.getByRole('main').getByRole('checkbox');
  await expect(boxes).toHaveCount(poems.length);
  await expect(boxes.last()).toBeEnabled();
  await boxes.evaluateAll((inputs, kept) => {
    for (const [index, input] of inputs.entries()) {
      if (!kept.includes(index + 1)) (input as HTMLInputElement).click();
    }
  }, rest);
  await expect(page.locator('input[aria-disabled="true"]')).toHaveCount(0, { timeout: SAVE_TIMEOUT });
}

/** 覚えた歌を除いて全問に答え、出た歌の番号を小さい順に返す */
async function askedNumbers(page: Page) {
  await start(page, total, { excludeLearned: true });
  const numbers: number[] = [];
  for (let index = 0; index < total; index++) numbers.push((await answer(page, true)).number);
  return numbers.sort((a, b) => a - b);
}

test('覚えた歌を除くと、覚えていない歌だけを出題する', async ({ page }) => {
  const rest = [3, 17, 42, 76, 100];
  await learnAllBut(page, rest);
  expect(await askedNumbers(page)).toEqual(rest);
});

test('覚えていない歌が足りないときは、覚えた歌も足して出題する', async ({ page }) => {
  const rest = [17, 42];
  await learnAllBut(page, rest);
  const numbers = await askedNumbers(page);
  expect(new Set(numbers).size).toBe(total);
  expect(numbers).toEqual(expect.arrayContaining(rest));
});

test('すべて覚えていても、出題できる', async ({ page }) => {
  await learnAllBut(page, []);
  expect(new Set(await askedNumbers(page)).size).toBe(total);
});

test('最初は除かず、i のアイコンを押すと、足りないときの説明が出る', async ({ page }) => {
  await page.goto(PATHS.home);
  await expect(page.getByRole('checkbox', { name: EXCLUDE_LEARNED_LABEL })).not.toBeChecked();
  await expect(page.getByRole('tooltip')).toBeHidden();
  await page.getByRole('button', { name: `${EXCLUDE_LEARNED_LABEL}の説明` }).click();
  await expect(page.getByRole('tooltip')).toHaveText(EXCLUDE_LEARNED_HINT);
});
