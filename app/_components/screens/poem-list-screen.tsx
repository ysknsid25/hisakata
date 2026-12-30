import Link from 'next/link';
import { poemPath } from '@/app/_lib/paths';
import { POEMS_TITLE } from '@/app/_lib/site';
import poems from '@/app/_lib/poems.json';
import { PageHeading } from '../atoms/page-heading';
import { RubyText } from '../atoms/ruby-text';
import { LearnedToggle } from '../molecules/learned-provider';

/** 上の句か下の句の 1 行。幅が足りないときは、句の区切りで折り返す */
const Line = ({ phrases, readings }: { phrases: string[]; readings: string[] }) => (
  <p className="m-0 flex flex-wrap gap-x-3 text-lg leading-loose">
    {phrases.map((phrase, index) => (
      <span key={index}><RubyText text={phrase} kana={readings[index]} /></span>
    ))}
  </p>
);

/** 百人一首の一覧の画面。検索エンジンが読めるよう、サーバーで HTML にする。カードの列の数は、画面の幅で決まる */
export function PoemListScreen() {
  return (
    <main className="mx-auto grid max-w-7xl grid-cols-[minmax(0,1fr)] gap-6 px-4 py-8">
      <PageHeading>{POEMS_TITLE}</PageHeading>
      <ol className="m-0 grid list-none grid-cols-[repeat(auto-fill,minmax(min(100%,18rem),1fr))] gap-4 p-0">
        {poems.map(({ number, poet, poetKana, kamiNoKu, shimoNoKu, kamiNoKuKana, shimoNoKuKana }) => (
          <li key={number} className="relative grid">
            {/* 100 件を先読みすると、そのぶんリクエストが増える */}
            <Link href={poemPath(number)} prefetch={false} className="rounded-xl border border-border p-4 outline-none hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring">
              <p className="m-0 mb-4 text-sm font-bold text-muted-foreground">
                {`${number}番 `}
                <RubyText text={poet} kana={poetKana} />
              </p>
              <Line phrases={kamiNoKu} readings={kamiNoKuKana} />
              <Line phrases={shimoNoKu} readings={shimoNoKuKana} />
            </Link>
            {/* リンクの中には置けないので、カードの右上に重ねる */}
            <div className="absolute top-3 right-3">
              <LearnedToggle number={number} />
            </div>
          </li>
        ))}
      </ol>
    </main>
  );
}
