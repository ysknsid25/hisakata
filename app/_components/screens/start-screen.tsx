'use client';

import { useRouter } from 'next/navigation';
import { useRef } from 'react';
import { alchemist, type QuestionCount } from '@/alchemy';
import { PATHS } from '@/app/_lib/paths';
import { saveQuestionCount } from '@/app/_lib/session';
import { Button } from '../atoms/button';
import { PageHeading } from '../atoms/page-heading';
import { ChihayaFundLink } from '../molecules/chihaya-fund-link';
import { QuestionCountPicker } from '../molecules/question-count-picker';

/** スタート画面 */
export function StartScreen() {
  const router = useRouter();
  const count = useRef<QuestionCount>(alchemist.values.questionCounts[0]);

  /** 問題数を残して、出題へ進む */
  const start = () => {
    saveQuestionCount(count.current);
    router.push(PATHS.quiz);
  };

  return (
    <main className="mx-auto grid max-w-md justify-items-center gap-6 px-4 py-8">
      <PageHeading>百人一首を覚えよう</PageHeading>
      <QuestionCountPicker onChange={(selected) => { count.current = selected; }} />
      <Button size="lg" onClick={start}>スタート</Button>
      <div className="mt-6">
        <ChihayaFundLink />
      </div>
    </main>
  );
}
