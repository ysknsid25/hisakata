import type { Metadata } from 'next';
import { QuizScreen } from '../_components/screens/quiz-screen';

export const metadata: Metadata = { title: '出題', robots: { index: false } };

/** 出題の画面 */
export default function QuizPage() {
  return <QuizScreen />;
}
