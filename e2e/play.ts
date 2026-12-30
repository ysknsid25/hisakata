import { expect, type Page } from '@playwright/test';
import { alchemist } from '../alchemy';
import { PATHS } from '../app/_lib/paths';
import { EXCLUDE_LEARNED_LABEL } from '../app/_lib/site';
import { plainText, poemOf } from './poems';

export const { answerTimeLimitSeconds, answerMarkMs, questionCounts } = alchemist.values;
export const SECOND_MS = 1000;

/** 答えの丸かばつ */
export const mark = (page: Page, name: '正解' | '不正解') => page.getByRole('img', { name, exact: true });
/** 何問目かの表示 */
export const progress = (page: Page, current: number, total: number) => page.getByText(`全${total}問中 ${current}問目`);
/** 読まれる上の句 */
export const kamiNoKu = (page: Page) => page.getByRole('group', { name: '上の句' });
/** 選ぶ下の句の札 */
export const choices = (page: Page) => page.getByRole('group', { name: '下の句を選ぶ' }).getByRole('button');

/** 時間を止められるようにしてから、問題数を選んで始める */
export async function start(page: Page, total: number, { excludeLearned = false } = {}) {
  await page.clock.install();
  await page.goto(PATHS.home);
  if (excludeLearned) await page.getByRole('checkbox', { name: EXCLUDE_LEARNED_LABEL }).check();
  await page.getByText(`${total}問`, { exact: true }).click();
  await page.getByRole('button', { name: 'スタート' }).click();
  await expect(progress(page, 1, total)).toBeVisible();
}

/** 出ている問題に、正解か不正解の札を選んで答え、歌を返す */
export async function answer(page: Page, correct: boolean) {
  const poem = await poemOf(kamiNoKu(page));
  const texts = await Promise.all((await choices(page).all()).map(plainText));
  const index = texts.findIndex(text => (text === poem.shimoNoKu.join('')) === correct);
  await choices(page).nth(index).click();
  await expect(mark(page, correct ? '正解' : '不正解')).toBeVisible();
  await page.clock.runFor(answerMarkMs);
  return poem;
}

/** 指定した並びで全問に答えて、結果の画面まで進む */
export async function play(page: Page, results: boolean[]) {
  await start(page, results.length);
  const asked = [];
  for (const [index, correct] of results.entries()) {
    await expect(progress(page, index + 1, results.length)).toBeVisible();
    asked.push(await answer(page, correct));
  }
  await expect(page).toHaveURL(PATHS.result);
  return asked;
}
