import type { Metadata } from 'next';
import { StartScreen } from './_components/screens/start-screen';
import { PATHS } from './_lib/paths';
import { HOME_TITLE } from './_lib/site';

export const metadata: Metadata = { title: HOME_TITLE, alternates: { canonical: PATHS.home } };

/** スタート画面 */
export default function TopPage() {
  return <StartScreen />;
}
