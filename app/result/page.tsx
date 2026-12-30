import type { Metadata } from 'next';
import { ResultScreen } from '../_components/screens/result-screen';

export const metadata: Metadata = { title: '結果', robots: { index: false } };

/** 結果の画面 */
export default function ResultPage() {
  return <ResultScreen />;
}
