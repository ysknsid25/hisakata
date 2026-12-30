/** 判定や分岐に使う値（公開範囲・並び順など）は、型を決めてここで定義し、alchemist.values から参照する */

/** 1 回に出す問題数の選択肢。先頭が初期値 */
export const questionCounts = [5, 10] as const;

export type QuestionCount = (typeof questionCounts)[number];

/** 1 問の制限時間（秒） */
export const answerTimeLimitSeconds = 10;

/** 答えの丸とばつを出しておく時間（ミリ秒） */
export const answerMarkMs = 1000;

/** 褒め言葉を分ける、正解の割合の下限。great 以上が「すごい」、good 以上が「あとすこし」 */
export const praiseRatios = { great: 0.8, good: 0.5 } as const;

/** 小倉百人一首の歌の数 */
export const poemCount = 100;
