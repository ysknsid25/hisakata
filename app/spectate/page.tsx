import type { Metadata } from 'next';
import { SpectateScreen } from '../_components/screens/spectate-screen';
import { PATHS } from '../_lib/paths';
import { SPECTATE_TITLE } from '../_lib/site';

export const metadata: Metadata = {
  title: SPECTATE_TITLE,
  description: '競技かるたの観戦で、読まれた札と、どちらが取ったかを記録できます。',
  alternates: { canonical: PATHS.spectate },
};

/** 観戦モードの画面 */
export default function SpectatePage() {
  return <SpectateScreen />;
}
