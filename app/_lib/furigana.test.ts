import { describe, expect, it } from 'vitest';
import { furigana } from './furigana';

describe('ふりがな', () => {
  it('漢字にだけ読みを付ける', () => {
    expect(furigana('秋の田の', 'あきのたの')).toEqual([
      { text: '秋', reading: 'あき' },
      { text: 'の' },
      { text: '田', reading: 'た' },
      { text: 'の' },
    ]);
  });

  it.each([
    ['吉野の里に', 'よしののさとに', ['よしの', 'さと']],
    ['小野の篠原', 'をののしのはら', ['をの', 'しのはら']],
  ])('読みの中に同じかながあっても、偏りの少ない分け方を選ぶ（%s）', (text, kana, readings) => {
    expect(furigana(text, kana).flatMap(({ reading }) => reading ?? [])).toEqual(readings);
  });

  it('かなだけの句には、読みを付けない', () => {
    expect(furigana('あしびきの', 'あしびきの')).toEqual([{ text: 'あしびきの' }]);
  });

  it('かなの部分が読みと合わなければ、句の全体に読みを付ける', () => {
    expect(furigana('聞かず', 'きかじ')).toEqual([{ text: '聞かず', reading: 'きかじ' }]);
  });
});
