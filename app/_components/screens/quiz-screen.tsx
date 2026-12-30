'use client';

import { useRouter } from 'next/navigation';
import { useEffect, useEffectEvent, useState } from 'react';
import { alchemist, type QuestionCount } from '@/alchemy';
import { PATHS } from '@/app/_lib/paths';
import poems from '@/app/_lib/poems.json';
import { createQuiz } from '@/app/_lib/quiz';
import { type Answers, parseQuestionCount, saveAnswers, STORAGE_KEYS } from '@/app/_lib/session';
import { AnswerMark } from '../atoms/answer-mark';
import { Countdown } from '../atoms/countdown';
import { QuizProgress } from '../atoms/quiz-progress';
import { KarutaCard } from '../molecules/karuta-card';
import { useStored } from './use-stored';

/** 出題の本体。問題は、開いたブラウザで 1 回だけ作る */
function QuizPlay({ count }: { count: QuestionCount }) {
  const router = useRouter();
  const [questions] = useState(() => createQuiz(poems, count));
  const [answers, setAnswers] = useState<Answers>([]);
  /** 答えた直後だけ、正解かどうかが入る */
  const [marked, setMarked] = useState<boolean | null>(null);
  const index = answers.length;
  const question = questions[index];

  const goNext = useEffectEvent((correct: boolean) => {
    const next = [...answers, { number: questions[index]!.answer.number, correct }];
    if (next.length === questions.length) {
      saveAnswers(next);
      router.push(PATHS.result);
      return;
    }
    setAnswers(next);
    setMarked(null);
  });

  useEffect(() => {
    if (marked === null) return;
    const timer = setTimeout(() => goNext(marked), alchemist.values.answerMarkMs);
    return () => clearTimeout(timer);
  }, [marked]);

  if (!question) return null;
  const { answer, choices } = question;
  /** 丸かばつを出している間は、選び直せない */
  const select = (correct: boolean) => setMarked(current => current ?? correct);

  return (
    <>
      <QuizProgress current={index + 1} total={questions.length} />
      <div className="grid h-14 place-items-center">
        {marked === null
          ? <Countdown key={index} onTimeUp={() => select(false)} />
          : <AnswerMark correct={marked} />}
      </div>
      <div role="group" aria-label="上の句">
        <KarutaCard phrases={answer.kamiNoKu} readings={answer.kamiNoKuKana} />
      </div>
      <div role="group" aria-label="下の句を選ぶ" className="grid w-full grid-cols-2 justify-items-center gap-3">
        {choices.map(choice => (
          <KarutaCard
            key={`${index}-${choice.number}`}
            phrases={choice.shimoNoKu}
            readings={choice.shimoNoKuKana}
            onSelect={() => select(choice === answer)}
          />
        ))}
      </div>
    </>
  );
}

/** 出題の画面 */
export function QuizScreen() {
  const count = useStored(STORAGE_KEYS.questionCount, parseQuestionCount);

  return (
    <main className="mx-auto grid max-w-md justify-items-center gap-2 px-4 py-2">
      <h1 className="sr-only">出題</h1>
      {count && <QuizPlay count={count} />}
    </main>
  );
}
