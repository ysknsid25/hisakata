import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { LearnedProvider } from '../../_components/molecules/learned-provider';
import { PoemDetailScreen } from '../../_components/screens/poem-detail-screen';
import { poemPath } from '../../_lib/paths';
import { findPoem, poemTitle } from '../../_lib/poem';
import poems from '../../_lib/poems.json';

type Props = { params: Promise<{ number: string }> };

/** ビルドで作った番号のほかは、404 にする */
export const dynamicParams = false;

/** 全首の画面を、ビルドで作る */
export const generateStaticParams = () => poems.map(({ number }) => ({ number: String(number) }));

/** パスの番号の歌 */
const poemOf = async ({ params }: Props) => {
  const { number } = await params;
  return findPoem(number) ?? notFound();
};

/** 歌ごとのタイトルと説明 */
export async function generateMetadata(props: Props): Promise<Metadata> {
  const poem = await poemOf(props);
  return {
    title: poemTitle(poem),
    description: `${poem.poet}の歌「${poem.kamiNoKu.join('')}」の読み方・現代語訳・解説です。`,
    alternates: { canonical: poemPath(poem.number) },
  };
}

/** 1 首の画面 */
export default async function PoemPage(props: Props) {
  return <LearnedProvider><PoemDetailScreen poem={await poemOf(props)} /></LearnedProvider>;
}
