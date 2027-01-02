'use client';

import { alchemist } from '@/alchemy';
import type { Side, TakeOwner } from '@/alchemy';
import type poems from '@/app/_lib/poems.json';
import { KarutaCard } from './karuta-card';

/** 左右の呼び名 */
export const SIDE_LABELS: Record<Side, string> = { left: '左', right: '右' };
/** ラジオボタンの名前 */
export const takenByLabel = (side: Side) => `${SIDE_LABELS[side]}が取った`;
/** 1 枚の取り消しボタンの名前 */
export const CLEAR_LABEL = '取り消す';
/** 空札の呼び名。空札にするリンクにも出す */
export const KARAFUDA_LABEL = '空札';
/** 空札を残りに戻すボタンの名前 */
export const RESTORE_LABEL = '戻す';

const [LEFT, RIGHT] = alchemist.values.sides;
const { karafuda } = alchemist.values;

const ROUND_BUTTON = 'flex size-9 cursor-pointer items-center justify-center rounded-full border border-input text-muted-foreground outline-none hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring';

/** 丸いボタンの中のアイコン */
const icon = (path: string) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" className="size-4 fill-none stroke-current" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d={path} />
  </svg>
);

type Props = {
  poem: (typeof poems)[number];
  /** 札を取った側か、空札の印。まだ読まれていなければ渡さない */
  owner?: TakeOwner;
  /** 取り消したときは undefined になる */
  onChange: (owner: TakeOwner | undefined) => void;
};

/** 観戦モードの札。上の両端のラジオボタンで取った側を、間のリンクで空札を記録する。空札は戻すことだけできる */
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
      <div className="flex h-11 w-full items-center justify-between">
        {owner === karafuda
          ? (
              <button type="button" onClick={() => onChange(undefined)} aria-label={RESTORE_LABEL} title={RESTORE_LABEL} className={`mx-auto ${ROUND_BUTTON}`}>
                {icon('M9 14 4 9l5-5M4 9h10a6 6 0 0 1 0 12h-3')}
              </button>
            )
          : (
              <>
                {radio(LEFT)}
                {owner
                  ? (
                      <button type="button" onClick={() => onChange(undefined)} aria-label={CLEAR_LABEL} title={CLEAR_LABEL} className={ROUND_BUTTON}>
                        {icon('M6 6 18 18M18 6 6 18')}
                      </button>
                    )
                  : (
                      <button type="button" onClick={() => onChange(karafuda)} className="h-11 cursor-pointer rounded-md px-1 text-sm underline underline-offset-4 outline-none hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring">
                        {KARAFUDA_LABEL}
                      </button>
                    )}
                {radio(RIGHT)}
              </>
            )}
      </div>
      <KarutaCard phrases={shimoNoKu} readings={shimoNoKuKana} />
      <p className="m-0 text-sm font-bold text-muted-foreground">{kimariji}</p>
    </div>
  );
}
