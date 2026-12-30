import { expect, test, type Page } from '@playwright/test';
import { PATHS, poemPath } from '../app/_lib/paths';
import { poemDocumentTitle } from '../app/_lib/poem';
import { POEMS_TITLE } from '../app/_lib/site';
import { plainText, poems } from './poems';

const [first, second] = [poems[0]!, poems[1]!];
const last = poems.at(-1)!;
const NOT_FOUND = 404;

/** 前の歌へのリンク */
const previous = (page: Page) => page.getByRole('link', { name: '前の歌' });
/** 次の歌へのリンク */
const next = (page: Page) => page.getByRole('link', { name: '次の歌' });

/** その歌の札・現代語訳・解説が出ていることを確かめる */
async function expectPoem(page: Page, poem: (typeof poems)[number]) {
  await expect(page).toHaveURL(poemPath(poem.number));
  await expect(page).toHaveTitle(poemDocumentTitle(poem));
  await expect.poll(() => plainText(page.getByRole('heading', { level: 1 }))).toBe(`${poem.number}番${poem.poet}`);
  await expect.poll(() => plainText(page.getByRole('main'))).toContain(poem.kamiNoKu.join(''));
  await expect.poll(() => plainText(page.getByRole('main'))).toContain(poem.shimoNoKu.join(''));
  await expect(page.getByText(poem.translation)).toBeVisible();
  await expect(page.getByText(poem.explanation)).toBeVisible();
  /** 画面を移る瞬間は、前の画面の canonical が残っていることがある */
  await expect(page.locator('link[rel="canonical"]')).toHaveCount(1);
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', new RegExp(`${poemPath(poem.number)}$`));
}

test('一覧のカードから、その歌のページを開いて、一覧に戻れる', async ({ page }) => {
  await page.goto(PATHS.poems);
  await page.getByRole('main').getByRole('listitem').first().getByRole('link').click();
  await expectPoem(page, first);
  await page.getByRole('main').getByRole('link', { name: POEMS_TITLE }).click();
  await expect(page).toHaveURL(PATHS.poems);
});

test('前後の歌に移れて、最初と最後の歌では、ない向きへは移れない', async ({ page }) => {
  await page.goto(poemPath(first.number));
  await expect(previous(page)).toHaveCount(0);
  await next(page).click();
  await expectPoem(page, second);
  await previous(page).click();
  await expectPoem(page, first);

  await page.goto(poemPath(last.number));
  await expectPoem(page, last);
  await expect(next(page)).toHaveCount(0);
});

for (const path of [poemPath(0), poemPath(last.number + 1), `${PATHS.poems}/01`]) {
  test(`ない歌の ${path} は、404 にする`, async ({ page }) => {
    const response = await page.goto(path);
    expect(response?.status()).toBe(NOT_FOUND);
  });
}
