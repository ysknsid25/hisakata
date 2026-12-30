import { Button } from '../atoms/button';

/** 渡さない向きのボタンは押せない（最初と最後） */
type Props = { onPrevious?: () => void; onNext?: () => void };

/** 矢印のアイコン */
const Arrow = ({ d }: { d: string }) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" className="size-6 fill-none stroke-current" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <path d={d} />
  </svg>
);

/** 前後の歌に移るボタン */
export function Pager({ onPrevious, onNext }: Props) {
  return (
    <nav aria-label="歌の移動" className="flex justify-center gap-3">
      <Button variant="outline" size="icon" aria-label="前の歌" disabled={!onPrevious} onClick={onPrevious}>
        <Arrow d="M15 5 8 12l7 7" />
      </Button>
      <Button variant="outline" size="icon" aria-label="次の歌" disabled={!onNext} onClick={onNext}>
        <Arrow d="m9 5 7 7-7 7" />
      </Button>
    </nav>
  );
}
