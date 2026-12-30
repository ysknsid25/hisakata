import { expect, test } from '@playwright/test';
import { EXTERNAL_LINKS } from '../app/_lib/links';
import { PATHS } from '../app/_lib/paths';
import { POEMS_TITLE } from '../app/_lib/site';
import { questionCounts, start } from './play';

const PHONE = { width: 375, height: 667 };

test('スタート画面で、5問と10問を選べて、基金へ案内する', async ({ page }) => {
  await page.goto(PATHS.home);
  await expect(page.getByRole('heading', { level: 1, name: '百人一首を覚えよう' })).toBeVisible();
  await expect(page.getByRole('radio', { name: `${questionCounts[0]}問` })).toBeChecked();
  await expect(page.getByRole('radio', { name: `${questionCounts[1]}問` })).not.toBeChecked();
  await expect(page.getByRole('link', { name: /ちはやふる基金/ })).toHaveAttribute('href', EXTERNAL_LINKS.chihayaFund);
});

test('スマホの幅でも、ハンバーガーメニューから Issue と一覧へ移れる', async ({ page }) => {
  await page.setViewportSize(PHONE);
  await page.goto(PATHS.home);
  const issues = page.getByRole('link', { name: '機能追加・バグ報告' });
  const poems = page.getByRole('link', { name: POEMS_TITLE });
  await expect(issues).toBeHidden();
  await expect(poems).toBeHidden();

  await page.getByRole('button', { name: 'メニュー' }).click();
  await expect(issues).toHaveAttribute('href', EXTERNAL_LINKS.issues);
  await expect(poems).toHaveAttribute('href', PATHS.poems);

  await page.keyboard.press('Escape');
  await expect(poems).toBeHidden();
});

test('選んだ問題数で出題する', async ({ page }) => {
  await start(page, questionCounts[1]);
  await expect(page).toHaveURL(PATHS.quiz);
});

for (const path of [PATHS.quiz, PATHS.result, PATHS.review]) {
  test(`${path} を直接開くと、スタート画面に戻る`, async ({ page }) => {
    await page.goto(path);
    await expect(page).toHaveURL(PATHS.home);
  });
}
