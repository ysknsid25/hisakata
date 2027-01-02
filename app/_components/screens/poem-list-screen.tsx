import poems from '@/app/_lib/poems.json';
import { POEMS_TITLE } from '@/app/_lib/site';
import { PageHeading } from '../atoms/page-heading';
import { PoemCards } from '../molecules/poem-cards';

/** 百人一首の一覧の画面。検索エンジンが読めるよう、サーバーで HTML にする。カードの列の数は、画面の幅で決まる */
export function PoemListScreen() {
  return (
    <main className="mx-auto grid max-w-7xl grid-cols-[minmax(0,1fr)] gap-6 px-4 py-8">
      <PageHeading>{POEMS_TITLE}</PageHeading>
      <PoemCards poems={poems} />
    </main>
  );
}
