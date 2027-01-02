import { expect, test, type Locator } from '@playwright/test';
import { PATHS, poemPath } from '../app/_lib/paths';
import { APP_NAME, KIMARIJI_TITLE, kimarijiHeading } from '../app/_lib/site';
import { plainText, poems } from './poems';

type Poem = (typeof poems)[number];

/** 1 首の項目に出る文字（ふりがなと空白を除く） */
const entry = ({ kimariji, number, poet, kamiNoKu, shimoNoKu }: Poem) =>
  `${kimariji}${number}番${poet}${kamiNoKu.join('')}${shimoNoKu.join('')}`;

const sorted = [...poems].sort((a, b) => a.kimariji.localeCompare(b.kimariji, 'ja'));
const lengths = [...new Set(sorted.map(({ kimariji }) => kimariji.length))].sort((a, b) => a - b);
/** その字数の決まり字を持つ歌 */
const ofLength = (length: number) => sorted.filter(({ kimariji }) => kimariji.length === length);
/** 歌の並びに出てくる、最初の音 */
const soundsOf = (group: Poem[]) => [...new Set(group.map(({ kimariji }) => kimariji[0]!))];

/** 歌の並びが、この順でこの歌だけを持つことを確かめる */
async function expectPoems(list: Locator, expected: Poem[]) {
  const items = list.getByRole('listitem');
  await expect(items).toHaveCount(expected.length);
  await expect.poll(() => Promise.all(expected.map((_, index) => plainText(items.nth(index).getByRole('link')))))
    .toEqual(expected.map(entry));
}

test('メニューから開くと、1字決まりから字数の順にまとまりが並ぶ', async ({ page }) => {
  await page.goto(PATHS.home);
  await page.getByRole('button', { name: 'メニュー' }).click();
  await page.getByRole('link', { name: KIMARIJI_TITLE }).click();

  await expect(page).toHaveURL(PATHS.kimariji);
  await expect(page).toHaveTitle(`${KIMARIJI_TITLE} | ${APP_NAME}`);
  await expect(page.getByRole('heading', { level: 1, name: KIMARIJI_TITLE })).toBeVisible();
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', new RegExp(`${PATHS.kimariji}$`));
  await expect(page.getByRole('main').getByRole('heading', { level: 2 })).toHaveText(lengths.map(kimarijiHeading));
  await expect(page.getByRole('main').getByRole('listitem')).toHaveCount(poems.length);
});

test('1字決まりは、小さいまとまりに分けずに五十音順で並ぶ', async ({ page }) => {
  await page.goto(PATHS.kimariji);
  const section = page.getByRole('region', { name: kimarijiHeading(1) });
  await expect(section.getByRole('heading', { level: 3 })).toHaveCount(0);
  await expectPoems(section.getByRole('list'), ofLength(1));
});

test('2字決まり以降は、最初の音ごとにまとまり、五十音順で並ぶ', async ({ page }) => {
  await page.goto(PATHS.kimariji);
  for (const length of lengths.filter(length => length > 1)) {
    const section = page.getByRole('region', { name: kimarijiHeading(length) });
    const group = ofLength(length);
    await expect(section.getByRole('heading', { level: 3 })).toHaveText(soundsOf(group));
    for (const sound of soundsOf(group)) {
      await expectPoems(section.getByRole('list', { name: sound, exact: true }), group.filter(({ kimariji }) => kimariji.startsWith(sound)));
    }
  }
});

test('歌を押すと、その歌のページを開く', async ({ page }) => {
  await page.goto(PATHS.kimariji);
  const [first] = ofLength(1);
  await page.getByRole('region', { name: kimarijiHeading(1) }).getByRole('link').first().click();
  await expect(page).toHaveURL(poemPath(first!.number));
});

test('付けた「覚えた」の印は、開き直しても残る', async ({ page }) => {
  await page.goto(PATHS.kimariji);
  const learned = page.getByRole('checkbox', { name: `${sorted[0]!.number}番を覚えた`, exact: true });
  await learned.check();
  await expect(learned).toBeEnabled();

  await page.reload();
  await expect(learned).toBeChecked();
});
