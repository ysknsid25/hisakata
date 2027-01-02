import { describe, expect, it } from 'vitest';
import {
  differenceLabel,
  takenByLabel,
  takenCountLabel,
  takenHeading,
  viewLabel,
} from './spectate';

describe('観戦モードの文言', () => {
  it.each([['left', '左'], ['right', '右']] as const)('%s 側は「%s」と呼ぶ', (side, name) => {
    expect(takenByLabel(side)).toBe(`${name}が取った`);
    expect(takenCountLabel(side)).toBe(`${name}が取った枚数`);
    expect(takenHeading(side, 3)).toBe(`${name}が取った 3枚`);
  });

  it.each([['remaining', '残り'], ['taken', '取った'], ['karafuda', '空札']] as const)('%s の表示は「%s」と枚数を出す', (view, name) => {
    expect(viewLabel(view, 2)).toBe(`${name} 2枚`);
  });

  it('左右の枚数の差を出す', () => {
    expect(differenceLabel(4)).toBe('差 4');
  });
});
