import { expect, test } from 'vitest';
import { poemDocumentTitle, poemTitle } from './poem';
import { APP_NAME } from './site';

const POEM = { number: 1, poet: '天智天皇', kamiNoKu: ['秋の田の', 'かりほの庵の', '苫をあらみ'] };

test('番号・よみ人・初句が入ったタイトルにする', () => {
  expect(poemTitle(POEM)).toBe('1番 天智天皇「秋の田の」の意味');
  expect(poemDocumentTitle(POEM)).toBe(`1番 天智天皇「秋の田の」の意味 | ${APP_NAME}`);
});
