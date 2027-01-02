import { expect, type Page, test } from '@playwright/test';
import { PATHS, poemPath } from '../app/_lib/paths';
import { GOOGLE_SITE_VERIFICATION, HOME_TITLE } from '../app/_lib/site';
import { poems } from './poems';

const NOINDEX = /noindex/;

/** 検索エンジンと同じく、JavaScript を動かす前の HTML を読み込む（出題などの画面は、動かすとすぐスタート画面に戻るため） */
const openSource = async (page: Page, path: string) => {
  const source = await (await page.request.get(path)).text();
  await page.route('**/*', route => route.abort());
  await page.setContent(source.replace(/<script[\s\S]*?<\/script>/g, ''));
};

/** 絶対 URL の origin は環境で変わるので、パスだけを比べる */
const pathOf = (url: string | null) => new URL(url ?? '', 'http://localhost').pathname;

test('スタート画面は、検索されることばのタイトルと説明と canonical を持つ', async ({ page }) => {
  await openSource(page, PATHS.home);
  await expect(page).toHaveTitle(HOME_TITLE);
  await expect(page.locator('meta[name="description"]')).toHaveAttribute('content', /百人一首/);
  expect(pathOf(await page.locator('link[rel="canonical"]').getAttribute('href'))).toBe(PATHS.home);
  await expect(page.locator('meta[name="robots"]')).toHaveCount(0);
  await expect(page.locator('meta[name="google-site-verification"]')).toHaveAttribute('content', GOOGLE_SITE_VERIFICATION);
});

for (const path of [PATHS.quiz, PATHS.result, PATHS.review]) {
  test(`${path} は、検索の結果に出さない`, async ({ page }) => {
    await openSource(page, path);
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', NOINDEX);
  });
}

test('robots.txt は、すべてを許可して sitemap を案内する', async ({ request }) => {
  const robots = await (await request.get(PATHS.robots)).text();
  expect(robots).toContain('Allow: /');
  expect(robots).not.toContain('Disallow');
  expect(pathOf(/^Sitemap: (.+)$/m.exec(robots)?.[1] ?? null)).toBe(PATHS.sitemap);
});

test('sitemap には、スタート画面と一覧と決まり字一覧と観戦モードと各首を載せる', async ({ request }) => {
  const sitemap = await (await request.get(PATHS.sitemap)).text();
  const paths = [...sitemap.matchAll(/<loc>(.+?)<\/loc>/g)].map(([, url]) => pathOf(url ?? null));
  expect(paths).toEqual([PATHS.home, PATHS.poems, PATHS.kimariji, PATHS.spectate, ...poems.map(({ number }) => poemPath(number))]);
});
