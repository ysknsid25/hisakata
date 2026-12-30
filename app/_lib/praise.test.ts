import { describe, expect, it } from 'vitest';
import { praiseRank } from './praise';

describe('正解の割合ごとの褒め言葉', () => {
  it.each([
    [10, 10, 'great'],
    [8, 10, 'great'],
    [7, 10, 'good'],
    [5, 10, 'good'],
    [4, 10, 'keepGoing'],
    [4, 5, 'great'],
    [3, 5, 'good'],
    [2, 5, 'keepGoing'],
    [0, 5, 'keepGoing'],
  ] as const)('%i / %i 問は %s', (correct, total, rank) => {
    expect(praiseRank(correct, total)).toBe(rank);
  });
});
