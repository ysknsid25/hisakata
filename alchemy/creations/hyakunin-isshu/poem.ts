import * as v from 'valibot';
import { poemCount } from '../../values';

const text = v.pipe(v.string(), v.nonEmpty());

/** 小倉百人一首の 1 首。句は区切りごとに持ち、札では 1 つが 1 行になる */
export const poem = v.object({
  number: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(poemCount)),
  poet: text,
  poetKana: text,
  kamiNoKu: v.strictTuple([text, text, text]),
  shimoNoKu: v.strictTuple([text, text]),
  /** 読み仮名。区切りは上の句・下の句と同じ */
  kamiNoKuKana: v.strictTuple([text, text, text]),
  shimoNoKuKana: v.strictTuple([text, text]),
  translation: text,
  explanation: text,
  /** 決まり字。読むときの音の仮名で持つ（「逢ふこと」は「おうこ」）。仮名遣いからは求められない */
  kimariji: text,
});
