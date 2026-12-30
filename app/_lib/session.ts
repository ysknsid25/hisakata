import { alchemist, type QuestionCount, type Substance } from '@/alchemy';

export type Answers = Substance<'quizRecord'>['answers'];

/** 結果と復習のデータは、このブラウザの sessionStorage だけに持つ */
export const STORAGE_KEYS = { setting: 'quiz-setting', answers: 'answers' } as const;

/** JSON にして残す */
const save = (key: string, value: unknown) => sessionStorage.setItem(key, JSON.stringify(value));

/** 選んだ問題数と、覚えた歌を除くかを残す */
export const saveQuizSetting = (questionCount: QuestionCount, excludeLearned = false) => save(STORAGE_KEYS.setting, { questionCount, excludeLearned });
/** 出題の答えを残す */
export const saveAnswers = (answers: Answers) => save(STORAGE_KEYS.answers, { answers });

/** JSON でないものは、ないことにする */
function parseJson(raw: string | null): unknown {
  try {
    return JSON.parse(raw ?? 'null');
  }
  catch {
    return null;
  }
}

/** 保存したものは利用者が書き換えられるので、形を確かめて読む。読めなければ null */
export function parseQuizSetting(raw: string | null): Substance<'quizSetting'> | null {
  const understood = alchemist.understand.quizSetting(parseJson(raw));
  return understood.ok ? understood.value : null;
}

/** 保存した答えを読む */
export function parseAnswers(raw: string | null): Answers | null {
  const understood = alchemist.understand.quizRecord(parseJson(raw));
  return understood.ok ? understood.value.answers : null;
}
