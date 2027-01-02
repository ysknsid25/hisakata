import { expect, type Page, test } from '@playwright/test';
import { PATHS } from '../app/_lib/paths';
import { APP_NAME, SPECTATE_TITLE } from '../app/_lib/site';
import {
  CLEAR_LABEL,
  differenceLabel,
  FLOAT_LABEL,
  KARAFUDA_LABEL,
  NOT_FOUND_MESSAGE,
  RESET_LABEL,
  RESTORE_LABEL,
  SEARCH_LABEL,
  takenByLabel,
  takenCountLabel,
  takenHeading,
  UNDO_LABEL,
  viewLabel,
} from '../app/_lib/spectate';
import { poems } from './poems';

/** 決まり字が 1 字で、その字を入れると 1 首に絞れる歌 */
const single = (kimariji: string) => poems.find(poem => poem.kimariji === kimariji)!;
const first = single('む');
const second = single('す');
/** 札の名前は、札に書いてある下の句 */
const cardName = (poem: (typeof poems)[number]) => poem.shimoNoKu.join(' ');
/** どの歌の上の句も、この字では始まらない */
const NO_MATCH = 'ぬ';
/** 狭いスマホの画面 */
const NARROW = { width: 320, height: 568 } as const;

/** 検索ボックス */
const search = (page: Page) => page.getByRole('searchbox', { name: SEARCH_LABEL });
/** 出ている札の並び */
const cards = (page: Page) => page.getByRole('main').getByRole('listitem');
/** 1 首の札 */
const card = (page: Page, poem: (typeof poems)[number]) => page.getByRole('group', { name: cardName(poem), exact: true });
/** 表示の切り替え */
const view = (page: Page, ...args: Parameters<typeof viewLabel>) => page.getByRole('radio', { name: viewLabel(...args) });

/** 表示の切り替えのラジオボタンは隠れているので、見えている名前を押す */
const show = (page: Page, ...args: Parameters<typeof viewLabel>) => page.getByText(viewLabel(...args), { exact: true }).click();

/** 決まり字で絞り込んで、札の操作をする */
async function record(page: Page, poem: (typeof poems)[number], action: 'left' | 'right' | 'karafuda') {
  await search(page).fill(poem.kimariji);
  if (action === 'karafuda') await card(page, poem).getByRole('button', { name: KARAFUDA_LABEL }).click();
  else await card(page, poem).getByRole('radio', { name: takenByLabel(action) }).click();
}

/** 左右の枚数と差を確かめる */
async function expectScore(page: Page, left: number, right: number) {
  await expect(page.getByRole('status', { name: takenCountLabel('left') })).toHaveText(String(left));
  await expect(page.getByRole('status', { name: takenCountLabel('right') })).toHaveText(String(right));
  await expect(page.getByText(differenceLabel(Math.abs(left - right)), { exact: true })).toBeVisible();
}

test('メニューから開くと、すべての札が残っている', async ({ page }) => {
  await page.goto(PATHS.home);
  await page.getByRole('button', { name: 'メニュー' }).click();
  await page.getByRole('link', { name: SPECTATE_TITLE }).click();

  await expect(page).toHaveURL(PATHS.spectate);
  await expect(page).toHaveTitle(`${SPECTATE_TITLE} | ${APP_NAME}`);
  await expect(page.getByRole('heading', { level: 1, name: SPECTATE_TITLE })).toBeAttached();
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', new RegExp(`${PATHS.spectate}$`));
  await expect(cards(page)).toHaveCount(poems.length);
  await expect(view(page, 'remaining', poems.length)).toBeChecked();
  await expectScore(page, 0, 0);
  await expect(page.getByRole('button', { name: UNDO_LABEL })).toBeDisabled();
  await expect(page.getByRole('button', { name: RESET_LABEL })).toBeDisabled();
});

test('上の句の読みの前方一致で絞り込む', async ({ page }) => {
  await page.goto(PATHS.spectate);
  await search(page).fill('あ');
  await expect(cards(page)).toHaveCount(poems.filter(({ kamiNoKuKana }) => kamiNoKuKana.join('').startsWith('あ')).length);

  await search(page).fill(NO_MATCH);
  await expect(cards(page)).toHaveCount(0);
  await expect(page.getByText(NOT_FOUND_MESSAGE)).toBeVisible();
});

test('取った側を選ぶと、枚数が変わって札が「取った」に移り、検索は空に戻る', async ({ page }) => {
  await page.goto(PATHS.spectate);
  await record(page, first, 'left');

  await expect(search(page)).toHaveValue('');
  await expectScore(page, 1, 0);
  await expect(view(page, 'remaining', poems.length - 1)).toBeChecked();
  await expect(card(page, first)).toHaveCount(0);

  await show(page, 'taken', 1);
  await expect(page.getByRole('region', { name: takenHeading('left', 1) }).getByRole('group', { name: cardName(first) })).toBeVisible();

  await card(page, first).getByRole('radio', { name: takenByLabel('right') }).click();
  await expectScore(page, 0, 1);
  await expect(page.getByRole('region', { name: takenHeading('right', 1) }).getByRole('group', { name: cardName(first) })).toBeVisible();
});

test('空札は、枚数にも残りにも数えず、戻すと残りに戻る', async ({ page }) => {
  await page.goto(PATHS.spectate);
  await record(page, first, 'karafuda');

  await expectScore(page, 0, 0);
  await expect(view(page, 'remaining', poems.length - 1)).toBeChecked();
  await expect(view(page, 'taken', 0)).toBeAttached();

  await show(page, 'karafuda', 1);
  await expect(cards(page)).toHaveCount(1);
  await expect(card(page, first).getByRole('radio')).toHaveCount(0);

  await card(page, first).getByRole('button', { name: RESTORE_LABEL }).click();
  await expect(cards(page)).toHaveCount(0);
  await expect(view(page, 'remaining', poems.length)).toBeAttached();
});

test('間違えた記録は、札の「×」か直前の取り消しで戻せる', async ({ page }) => {
  await page.goto(PATHS.spectate);
  await record(page, first, 'left');
  await record(page, second, 'right');

  await show(page, 'taken', 2);
  await card(page, first).getByRole('button', { name: CLEAR_LABEL }).click();
  await expectScore(page, 0, 1);

  await page.getByRole('button', { name: UNDO_LABEL }).click();
  await expectScore(page, 0, 0);
  await expect(view(page, 'remaining', poems.length)).toBeAttached();
});

test('すべて取り消すと、読み込み直さずに最初に戻る', async ({ page }) => {
  await page.goto(PATHS.spectate);
  await record(page, first, 'left');
  await record(page, second, 'karafuda');

  await page.getByRole('button', { name: RESET_LABEL }).click();
  await expectScore(page, 0, 0);
  await expect(cards(page)).toHaveCount(poems.length);
  await expect(view(page, 'karafuda', 0)).toBeAttached();
});

test('読み込み直すと、記録はすべて消える', async ({ page }) => {
  await page.goto(PATHS.spectate);
  await record(page, first, 'left');

  await page.reload();
  await expectScore(page, 0, 0);
  await expect(cards(page)).toHaveCount(poems.length);
});

test('狭い画面でも横にはみ出さず、指を使わない端末では、札をスクロールしても検索は動かない', async ({ page }) => {
  await page.setViewportSize(NARROW);
  await page.goto(PATHS.spectate);
  await expect(cards(page)).toHaveCount(poems.length);
  for (const item of [cards(page).first(), cards(page).nth(1)]) {
    const box = (await item.getByRole('group').boundingBox())!;
    expect(box.x).toBeGreaterThanOrEqual(0);
    expect(box.x + box.width).toBeLessThanOrEqual(NARROW.width);
  }

  const before = await search(page).boundingBox();
  await cards(page).last().scrollIntoViewIfNeeded();
  await expect(cards(page).last()).toBeInViewport();
  expect(await search(page).boundingBox()).toEqual(before);
  expect(await page.evaluate(() => [document.documentElement.scrollWidth, document.documentElement.scrollHeight])).toEqual([NARROW.width, NARROW.height]);
});

test.describe('スマホ', () => {
  test.use({ viewport: NARROW, hasTouch: true, isMobile: true });

  test('指でスクロールしている間は枚数だけを出し、止まると元の表示に戻る', async ({ page }) => {
    await page.goto(PATHS.spectate);
    await record(page, first, 'left');
    const float = page.getByRole('group', { name: FLOAT_LABEL, exact: true });
    await expect(float).toHaveCount(0);

    await cards(page).first().dispatchEvent('touchstart');
    await cards(page).first().dispatchEvent('touchmove');
    await cards(page).nth(20).scrollIntoViewIfNeeded();
    /* 左の枚数・差・右の枚数の数字だけ */
    await expect(float).toHaveText('110');
    await expect(search(page)).not.toBeInViewport();

    await expect(float).toHaveCount(0);
    await expect(search(page)).toBeInViewport();
  });
});
