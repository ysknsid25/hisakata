'use client';

import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { PATHS } from '@/app/_lib/paths';
import poems from '@/app/_lib/poems.json';
import { type Answers, parseAnswers, STORAGE_KEYS } from '@/app/_lib/session';
import { AnswerMark } from '../atoms/answer-mark';
import { CloseButton } from '../atoms/close-button';
import { QuizProgress } from '../atoms/quiz-progress';
import { Pager } from '../molecules/pager';
import { PoemExplanation } from '../molecules/poem-explanation';
import { useStored } from './use-stored';

/** 出題した順に、1 首ずつ振り返る */
function Review({ answers }: { answers: Answers }) {
  const router = useRouter();
  const [index, setIndex] = useState(0);
  const { number, correct } = answers[index]!;

  /** 前後の歌に移って、先頭から読めるようにする */
  const move = (step: number) => {
    setIndex(index + step);
    scrollTo(0, 0);
  };

  return (
    <>
      {/* 閉じると前後の矢印は、押し間違えないように左右の端に離す */}
      <div className="flex justify-between justify-self-stretch">
        <CloseButton label="復習を終える" onClick={() => router.push(PATHS.result)} />
        <Pager
          onPrevious={index > 0 ? () => move(-1) : undefined}
          onNext={index < answers.length - 1 ? () => move(1) : undefined}
        />
      </div>
      <QuizProgress current={index + 1} total={answers.length} />
      <AnswerMark correct={correct} />
      <PoemExplanation {...poems[number - 1]!} />
    </>
  );
}

/** 復習の画面 */
export function ReviewScreen() {
  const answers = useStored(STORAGE_KEYS.answers, parseAnswers);

  return (
    <main className="mx-auto grid max-w-md grid-cols-[minmax(0,1fr)] justify-items-center gap-4 px-4 py-3">
      <h1 className="sr-only">復習</h1>
      {answers && <Review answers={answers} />}
    </main>
  );
}
