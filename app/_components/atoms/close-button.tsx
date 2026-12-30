import { Button } from './button';

/** 画面を閉じるボタン。不正解の「ばつ」と間違えないように、細い線にする */
export function CloseButton({ label, onClick }: { label: string; onClick?: () => void }) {
  return (
    <Button variant="outline" size="icon" aria-label={label} title={label} onClick={onClick} className="text-muted-foreground">
      <svg viewBox="0 0 24 24" aria-hidden="true" className="size-5 fill-none stroke-current" strokeWidth="2" strokeLinecap="round">
        <path d="M6 6 18 18M18 6 6 18" />
      </svg>
    </Button>
  );
}
