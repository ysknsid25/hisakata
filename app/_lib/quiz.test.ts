import { describe, expect, it } from 'vitest';
import { createQuiz } from './quiz';

const POEMS = Array.from({ length: 100 }, (_, index) => index + 1);
const COUNT = 10;
/** いつも同じ値を返して、結果を決める */
const always = (value: number) => () => value;
/** 乱数の端の値。1 は返らない */
const EDGES = [0, 0.5, 0.999999];

describe('出題', () => {
  it.each(EDGES)('指定した数だけ、重ならない歌を出す（乱数 %f）', (value) => {
    const answers = createQuiz(POEMS, COUNT, always(value)).map(({ answer }) => answer);
    expect(answers).toHaveLength(COUNT);
    expect(new Set(answers).size).toBe(COUNT);
  });

  it.each(EDGES)('札は、正解と、ほかの歌の 1 枚ずつ（乱数 %f）', (value) => {
    for (const { answer, choices } of createQuiz(POEMS, COUNT, always(value))) {
      expect(choices).toHaveLength(2);
      expect(choices).toContain(answer);
      expect(new Set(choices).size).toBe(2);
      for (const choice of choices) expect(POEMS).toContain(choice);
    }
  });

  it('乱数によって、正解の札は左にも右にも来る', () => {
    /** 正解の札が、左から何番目か */
    const position = (value: number) => createQuiz(POEMS, 1, always(value)).map(({ answer, choices }) => choices.indexOf(answer))[0];
    expect([position(0), position(0.999999)]).toEqual([0, 1]);
  });

  it('毎回、同じ歌の並びにはならない', () => {
    /** 出題した歌の並び */
    const answers = () => createQuiz(POEMS, COUNT).map(({ answer }) => answer).join();
    expect(new Set([answers(), answers(), answers()]).size).toBeGreaterThan(1);
  });

  it('元の歌の並びは変えない', () => {
    const poems = [...POEMS];
    createQuiz(poems, COUNT);
    expect(poems).toEqual(POEMS);
  });
});
