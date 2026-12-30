import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { parseAnswers, parseQuestionCount, saveAnswers, saveQuestionCount, STORAGE_KEYS } from './session';

const stored = new Map<string, string>();

/** テストごとに用意する */
beforeEach(() => {
  /** Node には sessionStorage がないので、代わりを置く */
  const setItem = (key: string, value: string) => stored.set(key, value);
  vi.stubGlobal('sessionStorage', { setItem });
});
afterEach(() => vi.unstubAllGlobals());

describe('ブラウザに残す、問題数と答え', () => {
  it('保存した問題数と答えを、読み戻せる', () => {
    saveQuestionCount(10);
    saveAnswers([{ number: 17, correct: true }]);
    expect(parseQuestionCount(stored.get(STORAGE_KEYS.questionCount)!)).toBe(10);
    expect(parseAnswers(stored.get(STORAGE_KEYS.answers)!)).toEqual([{ number: 17, correct: true }]);
  });

  it.each([null, '', 'x', '5', '{"questionCount":7}'])('問題数として読めないもの（%s）は、ないことにする', (raw) => {
    expect(parseQuestionCount(raw)).toBeNull();
  });

  it.each([null, '{', '{"answers":[]}', '{"answers":[{"number":101,"correct":true}]}', '{"answers":[{"number":1}]}'])('答えとして読めないもの（%s）は、ないことにする', (raw) => {
    expect(parseAnswers(raw)).toBeNull();
  });
});
