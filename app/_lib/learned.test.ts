import { expect, test } from 'vitest';
import { decodeLearned, encodeLearned } from './learned';

test.each([[[]], [[1]], [[100]], [[1, 17, 100]]])('%j を、Cookie の値にして読み戻せる', (numbers) => {
  expect(decodeLearned(encodeLearned(numbers))).toEqual(numbers);
});

test('100 首すべてでも、短い値にする', () => {
  const all = Array.from({ length: 100 }, (_, index) => index + 1);
  expect(decodeLearned(encodeLearned(all))).toEqual(all);
  expect(encodeLearned(all).length).toBeLessThanOrEqual(25);
});

test.each([undefined, '', 'xyz', '-1', '1'.repeat(26)])('読めない値 %s は、何も覚えていないことにする', (value) => {
  expect(decodeLearned(value)).toEqual([]);
});

test('100 番より上のビットは無視する', () => {
  expect(decodeLearned('f'.repeat(25)).at(-1)).toBe(100);
});
