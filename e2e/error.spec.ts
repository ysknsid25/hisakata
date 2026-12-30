import { expect, test } from '@playwright/test';
import { PATHS } from '../app/_lib/paths';

const UNKNOWN_PATH = '/unknown-page';
const NOT_FOUND = 404;

test('ないページを開くと、専用の画面からスタート画面へ戻れる', async ({ page }) => {
  const response = await page.goto(UNKNOWN_PATH);
  expect(response?.status()).toBe(NOT_FOUND);
  await expect(page.getByRole('heading', { level: 1, name: 'ページが見つかりません' })).toBeVisible();

  await page.getByRole('link', { name: 'スタート画面へ' }).click();
  await expect(page).toHaveURL(PATHS.home);
});
