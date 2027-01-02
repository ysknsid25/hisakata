import { describe, expect, it } from 'vitest';
import { alchemist } from '.';

const POEM = {
  number: 17,
  poet: '在原業平朝臣',
  kamiNoKu: ['ちはやぶる', '神代も聞かず', '竜田川'],
  shimoNoKu: ['からくれなゐに', '水くくるとは'],
  poetKana: 'ありわらのなりひらあそん',
  kamiNoKuKana: ['ちはやぶる', 'かみよもきかず', 'たつたがは'],
  shimoNoKuKana: ['からくれなゐに', 'みづくくるとは'],
  translation: '現代語訳',
  explanation: '解説',
  kimariji: 'ちは',
};

describe('歌', () => {
  it('番号・よみ人・上の句・下の句・読み仮名・現代語訳・解説・決まり字がそろえば、理解できる', () => {
    expect(alchemist.understand.poem(POEM)).toEqual({ ok: true, value: POEM });
  });

  it.each([
    ['番号が 0', { number: 0 }],
    ['番号が 101', { number: 101 }],
    ['番号が整数でない', { number: 1.5 }],
    ['よみ人が空', { poet: '' }],
    ['上の句が 2 つ', { kamiNoKu: ['ちはやぶる', '神代も聞かず'] }],
    ['下の句が 3 つ', { shimoNoKu: ['からくれなゐに', '水くくるとは', '余り'] }],
    ['句が空', { shimoNoKu: ['からくれなゐに', ''] }],
    ['読み仮名の区切りが足りない', { kamiNoKuKana: ['ちはやぶる'] }],
    ['よみ人の読みがない', { poetKana: undefined }],
    ['現代語訳がない', { translation: undefined }],
    ['解説が空', { explanation: '' }],
    ['決まり字がない', { kimariji: undefined }],
  ])('%sものは、理解できない', (_, wrong) => {
    expect(alchemist.understand.poem({ ...POEM, ...wrong })).toEqual({ ok: false });
  });
});
