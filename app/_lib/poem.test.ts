import { expect, test } from 'vitest';
import { findPoem, poemDocumentTitle, poemTitle } from './poem';
import { APP_NAME } from './site';

const POEM = { number: 1, poet: '天智天皇', kamiNoKu: ['秋の田の', 'かりほの庵の', '苫をあらみ'] };

test('番号・よみ人・初句が入ったタイトルにする', () => {
  expect(poemTitle(POEM)).toBe('1番 天智天皇「秋の田の」の意味');
  expect(poemDocumentTitle(POEM)).toBe(`1番 天智天皇「秋の田の」の意味 | ${APP_NAME}`);
});

test.each(['1', '100'])('番号 %s の歌を見つける', (number) => {
  expect(findPoem(number)?.number).toBe(Number(number));
});

test.each(['0', '101', '01', '1.0', ' 1', 'abc'])('%s に当たる歌はない', (number) => {
  expect(findPoem(number)).toBeUndefined();
});
