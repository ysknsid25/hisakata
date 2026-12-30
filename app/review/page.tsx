import type { Metadata } from 'next';
import { LearnedProvider } from '../_components/molecules/learned-provider';
import { ReviewScreen } from '../_components/screens/review-screen';

export const metadata: Metadata = { title: '復習', robots: { index: false } };

/** 復習の画面 */
export default function ReviewPage() {
  return <LearnedProvider><ReviewScreen /></LearnedProvider>;
}
