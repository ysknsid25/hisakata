import { useId } from 'react';
import { LEARNED_HINT } from '@/app/_lib/site';
import { Tooltip } from './tooltip';

type Props = {
  number: number;
  checked: boolean;
  /** まだ読み込めていないので、押せない */
  disabled?: boolean;
  /** 保存しているあいだは、押しても変えない。フォーカスは残す */
  busy?: boolean;
  onChange: (checked: boolean) => void;
};

/** 歌を覚えたかの印 */
export function LearnedCheckbox({ number, checked, disabled = false, busy = false, onChange }: Props) {
  const hintId = useId();

  return (
    <Tooltip id={hintId} text={LEARNED_HINT}>
      <input
        type="checkbox"
        className="size-6 cursor-pointer accent-primary outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-default disabled:opacity-50"
        aria-label={`${number}番を覚えた`}
        aria-describedby={hintId}
        checked={checked}
        disabled={disabled}
        aria-disabled={busy || undefined}
        onChange={(event) => { if (!busy) onChange(event.target.checked); }}
      />
    </Tooltip>
  );
}
