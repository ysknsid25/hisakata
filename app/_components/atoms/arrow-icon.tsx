const PATH = { previous: 'M15 5 8 12l7 7', next: 'm9 5 7 7-7 7' } as const;

/** 前後に移る矢印のアイコン */
export function ArrowIcon({ direction }: { direction: keyof typeof PATH }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="size-6 fill-none stroke-current" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <path d={PATH[direction]} />
    </svg>
  );
}
