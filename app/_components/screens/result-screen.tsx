'use client';

import { useRouter } from 'next/navigation';
import { PATHS } from '@/app/_lib/paths';
import { parseAnswers, STORAGE_KEYS } from '@/app/_lib/session';
import { Button } from '../atoms/button';
import { RetryButton } from '../atoms/retry-button';
import { ChihayaFundLink } from '../molecules/chihaya-fund-link';
import { Praise } from '../molecules/praise';
import { ShareButtons } from '../molecules/share-buttons';
import { useStored } from './use-stored';

/** 結果の画面 */
export function ResultScreen() {
  const router = useRouter();
  const answers = useStored(STORAGE_KEYS.answers, parseAnswers);
  if (!answers) return null;
  const correct = answers.filter(answer => answer.correct).length;

  return (
    <main className="mx-auto grid max-w-md justify-items-center gap-6 px-4 py-8">
      <h1 className="sr-only">結果</h1>
      <Praise correct={correct} total={answers.length} />
      <Button size="lg" onClick={() => router.push(PATHS.review)}>復習する</Button>
      <RetryButton onClick={() => router.push(PATHS.quiz)} />
      <ShareButtons correct={correct} total={answers.length} />
      <ChihayaFundLink />
    </main>
  );
}
