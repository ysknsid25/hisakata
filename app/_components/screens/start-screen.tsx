'use client';

import { useRouter } from 'next/navigation';
import { useRef } from 'react';
import { alchemist, type QuestionCount } from '@/alchemy';
import { PATHS } from '@/app/_lib/paths';
import { saveQuizSetting } from '@/app/_lib/session';
import { Button } from '../atoms/button';
import { PageHeading } from '../atoms/page-heading';
import { ChihayaFundLink } from '../molecules/chihaya-fund-link';
import { ExcludeLearnedOption } from '../molecules/exclude-learned-option';
import { QuestionCountPicker } from '../molecules/question-count-picker';

/** スタート画面 */
export function StartScreen() {
  const router = useRouter();
  const count = useRef<QuestionCount>(alchemist.values.questionCounts[0]);

  const excludeLearned = useRef(false);

  /** 出題の設定を残して、出題へ進む */
  const start = () => {
    saveQuizSetting(count.current, excludeLearned.current);
    router.push(PATHS.quiz);
  };

  return (
    <main className="mx-auto grid max-w-md justify-items-center gap-6 px-4 py-8">
      <PageHeading>百人一首を覚えよう</PageHeading>
      <QuestionCountPicker onChange={(selected) => { count.current = selected; }} />
      <ExcludeLearnedOption onChange={(exclude) => { excludeLearned.current = exclude; }} />
      <Button size="lg" onClick={start}>スタート</Button>
      <div className="mt-6">
        <ChihayaFundLink />
      </div>
    </main>
  );
}
