import { describe, expect, it } from 'vitest';
import { alchemist } from '@/alchemy';
import { furigana } from './furigana';
import poems from './poems.json';

/** 決まり字の字数ごとの首数。1字決まりから順に並べる（競技かるたの分け方） */
const KIMARIJI_COUNTS = [7, 42, 37, 6, 2, 6];

describe('歌のデータ', () => {
  it.each(poems)('$number 番は、歌として理解できる', (poem) => {
    expect(alchemist.understand.poem(poem).ok).toBe(true);
  });

  it.each(poems)('$number 番のふりがなは、漢字にだけ付く', (poem) => {
    const phrases = [...poem.kamiNoKu, ...poem.shimoNoKu];
    const kana = [...poem.kamiNoKuKana, ...poem.shimoNoKuKana];
    const withReading = phrases.flatMap((phrase, index) => furigana(phrase, kana[index]!)).filter(({ reading }) => reading);
    for (const { text } of withReading) expect(text).toMatch(/^[一-鿿々]+$/);
  });

  it('決まり字の首数は、字数ごとに競技かるたの分け方と一致する', () => {
    const counts = KIMARIJI_COUNTS.map((_, index) => poems.filter(({ kimariji }) => kimariji.length === index + 1).length);
    expect(counts).toEqual(KIMARIJI_COUNTS);
  });

  it('決まり字は、ほかの歌の決まり字の書き出しにならない', () => {
    const overlapped = poems.filter(poem => poems.some(other => other !== poem && other.kimariji.startsWith(poem.kimariji)));
    expect(overlapped).toEqual([]);
  });

  it('番号は 1 から順に並ぶ', () => {
    expect(poems.map(({ number }) => number)).toEqual(poems.map((_, index) => index + 1));
  });
});
