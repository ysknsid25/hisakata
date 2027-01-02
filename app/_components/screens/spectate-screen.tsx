'use client';

import {
  Fragment,
  type UIEvent,
  useEffect,
  useRef,
  useState,
} from 'react';
import { alchemist } from '@/alchemy';
import type { Side, SpectateView, TakeOwner } from '@/alchemy';
import poems from '@/app/_lib/poems.json';
import {
  SIDE_LABELS,
  UNDO_LABEL,
  RESET_LABEL,
  SEARCH_LABEL,
  NOT_FOUND_MESSAGE,
  PHONE_QUERY,
  takenCountLabel,
  differenceLabel,
  FLOAT_LABEL,
  takenHeading,
  viewLabel,
  type Take,
} from '@/app/_lib/spectate';
import { SPECTATE_TITLE } from '@/app/_lib/site';
import { Button } from '../atoms/button';
import { SpectateCard } from '../molecules/spectate-card';

const [LEFT, RIGHT] = alchemist.values.sides;
const [REMAINING, TAKEN, KARAFUDA] = alchemist.values.spectateViews;
const { karafuda } = alchemist.values;

/** defaultTakes は新しい順 */
type Props = { defaultTakes?: readonly Take[]; defaultView?: SpectateView };

/** 観戦モードの画面。読まれた札を探して、どちらが取ったかを記録する */
export function SpectateScreen({ defaultTakes = [], defaultView = REMAINING }: Props) {
  const [view, setView] = useState(defaultView);
  const [takes, setTakes] = useState(defaultTakes);
  const [query, setQuery] = useState('');
  const search = useRef<HTMLInputElement>(null);
  /** スマホでスクロールしている間は、札を広く見せるために上部の固定をやめる */
  const [scrolling, setScrolling] = useState(false);
  /** 大きな数字が画面の外に出たか。出たら、枚数だけをフロートで出す */
  const [scoresGone, setScoresGone] = useState(false);
  const scores = useRef<HTMLDivElement>(null);
  /** 指で動かしたか。絞り込みで一覧が縮んだときのスクロールでは、表示を変えないようにする */
  const dragged = useRef(false);
  const idleTimer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(idleTimer.current), []);

  /** スクロールが止まってしばらくすると、元の表示に戻す */
  const collapse = ({ currentTarget }: UIEvent<HTMLDivElement>) => {
    if (!dragged.current || !window.matchMedia(PHONE_QUERY).matches) return;
    setScrolling(true);
    setScoresGone(currentTarget.scrollTop >= scores.current!.offsetTop + scores.current!.offsetHeight);
    clearTimeout(idleTimer.current);
    idleTimer.current = setTimeout(() => setScrolling(false), alchemist.values.spectateScrollIdleMs);
  };

  const keyword = query.trim();
  /** 札を取った側か、空札の印。読まれていなければ undefined */
  const ownerOf = (number: number) => takes.find(take => take.number === number)?.owner;
  const remaining = poems.filter(({ number }) => !ownerOf(number));
  /** 片側が取った札か、空札。間違いをすぐ直せるように、新しい順に並べる */
  const takenBy = (by: TakeOwner) => takes.filter(({ owner }) => owner === by).map(({ number }) => poems.find(poem => poem.number === number)!);
  const dead = takenBy(karafuda);
  const difference = Math.abs(takenBy(LEFT).length - takenBy(RIGHT).length);

  /** 札を取った側を変える。undefined なら取り消す */
  const change = (number: number, owner: TakeOwner | undefined) => {
    setTakes((current) => {
      const others = current.filter(take => take.number !== number);
      return owner ? [{ number, owner }, ...others] : others;
    });
    if (!keyword) return;
    // 次の札をすぐ探せるようにする
    setQuery('');
    search.current?.focus();
  };

  /** 片側の大きな数字 */
  const score = (side: Side) => (
    <div className="grid justify-items-center">
      <span className="text-sm text-muted-foreground">{SIDE_LABELS[side]}</span>
      <output aria-label={takenCountLabel(side)} className="text-7xl leading-none font-bold tabular-nums text-primary">{takenBy(side).length}</output>
    </div>
  );

  /** 記録を消すアイコンのボタン。消すものがなければ押せない */
  const iconButton = (label: string, path: string, onClick: () => void) => (
    <Button variant="outline" size="icon" aria-label={label} title={label} disabled={takes.length === 0} onClick={onClick}>
      <svg viewBox="0 0 24 24" aria-hidden="true" className="size-6 fill-none stroke-current" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d={path} />
      </svg>
    </Button>
  );

  /** 札の並び */
  const cards = (list: typeof poems) => (
    <ul className="m-0 grid list-none grid-cols-[repeat(auto-fill,minmax(min(100%,8rem),1fr))] content-start justify-items-center gap-x-3 gap-y-5 p-0">
      {list.map(poem => (
        <li key={poem.number} className="grid min-w-0 grid-cols-[minmax(0,1fr)] justify-items-center">
          <SpectateCard poem={poem} owner={ownerOf(poem.number)} onChange={owner => change(poem.number, owner)} />
        </li>
      ))}
    </ul>
  );

  /** 見出し付きの札の並び */
  const section = (id: string, heading: string, list: typeof poems) => (
    <section aria-labelledby={id} className="grid min-w-0 grid-cols-[minmax(0,1fr)] content-start gap-4">
      <h2 id={id} className="m-0 border-b-2 border-primary text-xl font-bold">{heading}</h2>
      {cards(list)}
    </section>
  );

  /** 表示を切り替える。検索中なら、検索をやめて切り替え先を出す */
  const show = (next: SpectateView) => {
    setView(next);
    setQuery('');
  };

  /** 表示の切り替えの片側 */
  const viewOption = (option: SpectateView, count: number) => (
    <label className="flex h-10 cursor-pointer items-center justify-center rounded-lg text-sm whitespace-nowrap has-checked:bg-background has-checked:font-bold has-checked:shadow-md has-focus-visible:ring-2 has-focus-visible:ring-ring">
      <input type="radio" name="spectate-view" checked={view === option} onChange={() => show(option)} className="sr-only" />
      {viewLabel(option, count)}
    </label>
  );

  const results = keyword ? poems.filter(({ kamiNoKuKana }) => kamiNoKuKana.join('').startsWith(keyword)) : [];

  return (
    <main data-fill className="relative mx-auto flex min-h-0 w-full max-w-7xl flex-1 flex-col">
      {/* 場所を札に回すため、見出しは読み上げだけにする */}
      <h1 className="sr-only">{SPECTATE_TITLE}</h1>
      {scrolling && scoresGone && (
        <div role="group" aria-label={FLOAT_LABEL} className="pointer-events-none absolute top-2 left-1/2 z-20 flex -translate-x-1/2 items-baseline gap-5 rounded-full border border-border bg-background px-6 py-1 font-bold tabular-nums shadow-lg">
          <span className="text-3xl text-primary">{takenBy(LEFT).length}</span>
          <span className="text-lg text-muted-foreground">{difference}</span>
          <span className="text-3xl text-primary">{takenBy(RIGHT).length}</span>
        </div>
      )}
      <div
        className="min-h-0 flex-1 overflow-y-auto"
        onScroll={collapse}
        onTouchStart={() => (dragged.current = false)}
        onTouchMove={() => (dragged.current = true)}
      >
        {/* 空白が出ないように、隠さずに固定だけをやめて札と一緒に流す。固定してもしなくても、札の位置は変わらない */}
        <div className={`top-0 z-10 grid gap-3 border-b border-border bg-background px-4 py-3 ${scrolling ? 'relative' : 'sticky'}`}>
          <div ref={scores} className="flex items-center justify-between px-2">
            {score(LEFT)}
            <div className="grid justify-items-center gap-2">
              <p className="m-0 text-lg tabular-nums">{differenceLabel(difference)}</p>
              <div className="flex gap-2">
                {iconButton(UNDO_LABEL, 'M9 14 4 9l5-5M4 9h10a6 6 0 0 1 0 12h-3', () => setTakes(current => current.slice(1)))}
                {iconButton(RESET_LABEL, 'M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v5M14 11v5', () => setTakes([]))}
              </div>
            </div>
            {score(RIGHT)}
          </div>
          <input
            ref={search}
            type="search"
            value={query}
            onChange={event => setQuery(event.target.value)}
            aria-label={SEARCH_LABEL}
            placeholder="上の句をひらがなで"
            className="h-11 w-full rounded-full border border-input bg-background px-4 outline-none focus-visible:ring-2 focus-visible:ring-ring"
          />
          <div className="grid grid-cols-3 rounded-xl bg-muted p-1">
            {viewOption(REMAINING, remaining.length)}
            {viewOption(TAKEN, takes.length - dead.length)}
            {viewOption(KARAFUDA, dead.length)}
          </div>
        </div>
        <div className="grid grid-cols-[minmax(0,1fr)] gap-6 px-4 py-4">
          {keyword && (results.length ? cards(results) : <p className="m-0 text-center text-muted-foreground">{NOT_FOUND_MESSAGE}</p>)}
          {!keyword && view === REMAINING && cards(remaining)}
          {!keyword && view === KARAFUDA && cards(dead)}
          {!keyword && view === TAKEN && (
            // 大きな数字と同じ側に、取った札を並べる
            <div className="grid grid-cols-2 gap-3">
              {alchemist.values.sides.map(side => (
                <Fragment key={side}>
                  {section(`spectate-${side}`, takenHeading(side, takenBy(side).length), takenBy(side))}
                </Fragment>
              ))}
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
