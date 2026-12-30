import { ArrowIcon } from '../atoms/arrow-icon';
import { Button } from '../atoms/button';

/** 渡さない向きのボタンは押せない（最初と最後） */
type Props = { onPrevious?: () => void; onNext?: () => void };

/** 前後の歌に移るボタン */
export function Pager({ onPrevious, onNext }: Props) {
  return (
    <nav aria-label="歌の移動" className="flex justify-center gap-3">
      <Button variant="outline" size="icon" aria-label="前の歌" disabled={!onPrevious} onClick={onPrevious}>
        <ArrowIcon direction="previous" />
      </Button>
      <Button variant="outline" size="icon" aria-label="次の歌" disabled={!onNext} onClick={onNext}>
        <ArrowIcon direction="next" />
      </Button>
    </nav>
  );
}
