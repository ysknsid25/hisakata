'use client';

import { alchemist } from '@/alchemy';
import type { Side } from '@/alchemy';
import type poems from '@/app/_lib/poems.json';
import { KarutaCard } from './karuta-card';

/** 左右の呼び名 */
export const SIDE_LABELS: Record<Side, string> = { left: '左', right: '右' };
/** ラジオボタンの名前 */
export const takenByLabel = (side: Side) => `${SIDE_LABELS[side]}が取った`;
/** 1 枚の取り消しボタンの名前 */
export const CLEAR_LABEL = '取り消す';

const [LEFT, RIGHT] = alchemist.values.sides;

type Props = {
  poem: (typeof poems)[number];
  /** 札を取った側。まだ取られていなければ渡さない */
  owner?: Side;
  /** 取り消したときは undefined になる */
  onChange: (owner: Side | undefined) => void;
};

/** 観戦モードの札。上の両端のラジオボタンで、どちらが取ったかを記録する */
export function SpectateCard({ poem: { number, kimariji, shimoNoKu, shimoNoKuKana }, owner, onChange }: Props) {
  /** 片側のラジオボタン */
  const radio = (side: Side) => (
    <label className="flex size-11 cursor-pointer items-center justify-center rounded-full hover:bg-muted">
      <input
        type="radio"
        name={`owner-${number}`}
        checked={owner === side}
        onChange={() => onChange(side)}
        aria-label={takenByLabel(side)}
        className="size-6 cursor-pointer accent-primary"
      />
    </label>
  );

  return (
    <div role="group" aria-label={shimoNoKu.join(' ')} className="grid w-full max-w-40 grid-cols-[minmax(0,1fr)] justify-items-center gap-1">
      <div className="flex w-full items-center justify-between">
        {radio(LEFT)}
        {owner && (
          <button
            type="button"
            onClick={() => onChange(undefined)}
            aria-label={CLEAR_LABEL}
            title={CLEAR_LABEL}
            className="flex size-9 cursor-pointer items-center justify-center rounded-full border border-input text-muted-foreground outline-none hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true" className="size-4 fill-none stroke-current" strokeWidth="2" strokeLinecap="round">
              <path d="M6 6 18 18M18 6 6 18" />
            </svg>
          </button>
        )}
        {radio(RIGHT)}
      </div>
      <KarutaCard phrases={shimoNoKu} readings={shimoNoKuKana} />
      <p className="m-0 text-sm font-bold text-muted-foreground">{kimariji}</p>
    </div>
  );
}
