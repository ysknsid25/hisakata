import { Button } from './button';

const LABEL = 'もう一度';

/** 同じ問題数で、もう一度遊ぶボタン */
export function RetryButton({ onClick }: { onClick?: () => void }) {
  return (
    <Button variant="outline" size="icon" aria-label={LABEL} title={LABEL} onClick={onClick}>
      <svg viewBox="0 0 24 24" aria-hidden="true" className="size-6 fill-none stroke-current" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 12a8 8 0 1 0 2.5-5.8M4 3v5h5" />
      </svg>
    </Button>
  );
}
