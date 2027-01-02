import Link from 'next/link';
import { poemPath } from '@/app/_lib/paths';
import type poems from '@/app/_lib/poems.json';
import { RubyText } from '../atoms/ruby-text';
import { LearnedToggle } from './learned-provider';

/** 上の句か下の句の 1 行。幅が足りないときは、句の区切りで折り返す */
const Line = ({ phrases, readings }: { phrases: string[]; readings: string[] }) => (
  <p className="m-0 flex flex-wrap gap-x-3 text-lg leading-loose">
    {phrases.map((phrase, index) => (
      <span key={index}><RubyText text={phrase} kana={readings[index]} /></span>
    ))}
  </p>
);

type Props = {
  poems: (typeof poems)[number][];
  /** 渡すと、カードの先頭に決まり字を出す */
  showKimariji?: boolean;
  /** 歌の並びの名前になる見出しの id */
  labelledBy?: string;
};

/** 歌のカードの並び。列の数は、画面の幅で決まる */
export function PoemCards({ poems, showKimariji = false, labelledBy }: Props) {
  return (
    <ol aria-labelledby={labelledBy} className="m-0 grid list-none grid-cols-[repeat(auto-fill,minmax(min(100%,18rem),1fr))] gap-4 p-0">
      {poems.map(({ number, kimariji, poet, poetKana, kamiNoKu, shimoNoKu, kamiNoKuKana, shimoNoKuKana }) => (
        <li key={number} className="relative grid">
          {/* 100 件を先読みすると、そのぶんリクエストが増える */}
          <Link href={poemPath(number)} prefetch={false} className="rounded-xl border border-border p-4 outline-none hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring">
            {/* 高さを「覚えた」の置き場所と同じにして、1 行にそろえる */}
            {showKimariji && <p className="m-0 mb-3 box-content flex h-8 items-center border-b border-border pr-10 pb-3 text-2xl font-bold text-primary">{kimariji}</p>}
            <p className="m-0 mb-4 text-sm font-bold text-muted-foreground">
              {`${number}番 `}
              <RubyText text={poet} kana={poetKana} />
            </p>
            <Line phrases={kamiNoKu} readings={kamiNoKuKana} />
            <Line phrases={shimoNoKu} readings={shimoNoKuKana} />
          </Link>
          {/* リンクの中には置けないので、カードの右上に重ねる */}
          <div className={`absolute ${showKimariji ? 'top-4 right-4 mt-px mr-px flex h-8 items-center' : 'top-3 right-3'}`}>
            <LearnedToggle number={number} />
          </div>
        </li>
      ))}
    </ol>
  );
}
