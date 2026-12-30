import type { Metadata } from 'next';
import { ReviewScreen } from '../_components/screens/review-screen';

export const metadata: Metadata = { title: '復習' };

/** 復習の画面 */
export default function ReviewPage() {
  return <ReviewScreen />;
}
