import type { Metadata } from 'next';
import { LearnedProvider } from '../_components/molecules/learned-provider';
import { PoemListScreen } from '../_components/screens/poem-list-screen';
import { PATHS } from '../_lib/paths';
import { POEMS_TITLE } from '../_lib/site';

export const metadata: Metadata = {
  title: POEMS_TITLE,
  description: '小倉百人一首の100首を、番号順に読み仮名つきで一覧できます。',
  alternates: { canonical: PATHS.poems },
};

/** 一覧の画面 */
export default function PoemsPage() {
  return <LearnedProvider><PoemListScreen /></LearnedProvider>;
}
