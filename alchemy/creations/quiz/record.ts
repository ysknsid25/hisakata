import * as v from 'valibot';
import { poemCount, questionCounts } from '../../values';

/** 出題の設定 */
export const quizSetting = v.object({ questionCount: v.picklist(questionCounts), excludeLearned: v.optional(v.boolean(), false) });

/** 1 回の出題の記録。答えは出題した順に並ぶ */
export const quizRecord = v.object({
  answers: v.pipe(
    v.array(v.object({
      number: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(poemCount)),
      correct: v.boolean(),
    })),
    v.minLength(1),
  ),
});
