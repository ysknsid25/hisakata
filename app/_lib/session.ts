import { alchemist, type QuestionCount, type Substance } from '@/alchemy';

export type Answers = Substance<'quizRecord'>['answers'];

/** 結果と復習のデータは、このブラウザの sessionStorage だけに持つ */
export const STORAGE_KEYS = { questionCount: 'question-count', answers: 'answers' } as const;

/** JSON にして残す */
const save = (key: string, value: unknown) => sessionStorage.setItem(key, JSON.stringify(value));

/** 選んだ問題数を残す */
export const saveQuestionCount = (count: QuestionCount) => save(STORAGE_KEYS.questionCount, { questionCount: count });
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
export function parseQuestionCount(raw: string | null): QuestionCount | null {
  const understood = alchemist.understand.quizSetting(parseJson(raw));
  return understood.ok ? understood.value.questionCount : null;
}

/** 保存した答えを読む */
export function parseAnswers(raw: string | null): Answers | null {
  const understood = alchemist.understand.quizRecord(parseJson(raw));
  return understood.ok ? understood.value.answers : null;
}
