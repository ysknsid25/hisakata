import { describe, expect, it } from 'vitest';
import { alchemist } from '@/alchemy';
import { furigana } from './furigana';
import poems from './poems.json';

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

  it('番号は 1 から順に並ぶ', () => {
    expect(poems.map(({ number }) => number)).toEqual(poems.map((_, index) => index + 1));
  });
});
