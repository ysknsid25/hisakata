import type { Metadata } from 'next';
import { LearnedProvider } from '../_components/molecules/learned-provider';
import { KimarijiListScreen } from '../_components/screens/kimariji-list-screen';
import { PATHS } from '../_lib/paths';
import { KIMARIJI_TITLE } from '../_lib/site';

export const metadata: Metadata = {
  title: KIMARIJI_TITLE,
  description: '小倉百人一首の100首を、決まり字の字数と最初の音でまとめて一覧できます。',
  alternates: { canonical: PATHS.kimariji },
};

/** 決まり字ごとの一覧の画面 */
export default function KimarijiPage() {
  return <LearnedProvider><KimarijiListScreen /></LearnedProvider>;
}
