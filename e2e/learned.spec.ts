import { expect, test, type Page } from '@playwright/test';
import { PATHS, poemPath } from '../app/_lib/paths';
import { LEARNED_HINT } from '../app/_lib/site';
import { play, questionCounts } from './play';

const [NUMBER, OTHER] = [17, 1];

/** その歌の「覚えた」 */
const learned = (page: Page, number: number) => page.getByRole('checkbox', { name: `${number}番を覚えた`, exact: true });

/** 印を付け外しして、保存が終わる（また押せる）まで待つ */
async function setLearned(page: Page, number: number, checked: boolean) {
  await learned(page, number).setChecked(checked);
  await expect(learned(page, number)).toBeEnabled();
}

test('一覧で付けた印は、開き直しても残り、各首のページで外せる', async ({ page }) => {
  await page.goto(PATHS.poems);
  await expect(learned(page, NUMBER)).not.toBeChecked();
  await setLearned(page, NUMBER, true);

  await page.reload();
  await expect(learned(page, NUMBER)).toBeChecked();
  await expect(learned(page, OTHER)).not.toBeChecked();

  await page.goto(poemPath(NUMBER));
  await expect(learned(page, NUMBER)).toBeChecked();
  await setLearned(page, NUMBER, false);

  await page.goto(PATHS.poems);
  await expect(learned(page, NUMBER)).toBeEnabled();
  await expect(learned(page, NUMBER)).not.toBeChecked();
});

test('続けて付けた印は、どれも残る', async ({ page }) => {
  await page.goto(PATHS.poems);
  const numbers = [1, 2, 3, 4, 5];
  for (const number of numbers) await learned(page, number).check();
  for (const number of numbers) await expect(learned(page, number)).toBeEnabled();

  await page.reload();
  for (const number of numbers) await expect(learned(page, number)).toBeChecked();
});

test('復習で付けた印は、各首のページにも出る', async ({ page }) => {
  const [asked] = await play(page, Array.from({ length: questionCounts[0] }, () => true));
  await page.getByRole('button', { name: '復習する' }).click();
  await setLearned(page, asked!.number, true);

  await page.goto(poemPath(asked!.number));
  await expect(learned(page, asked!.number)).toBeChecked();
});

test('印にカーソルを合わせると、説明が出る', async ({ page }) => {
  await page.goto(poemPath(NUMBER));
  await expect(page.getByRole('tooltip')).toBeHidden();
  await learned(page, NUMBER).hover();
  await expect(page.getByRole('tooltip')).toHaveText(LEARNED_HINT);
});
