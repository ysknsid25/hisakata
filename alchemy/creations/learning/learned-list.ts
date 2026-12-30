import * as v from 'valibot';

/** 覚えた歌の番号の一覧 */
export const learnedList = v.object({ numbers: v.array(v.pipe(v.number(), v.integer())) });
