import { useId } from 'react';
import { EXCLUDE_LEARNED_HINT, EXCLUDE_LEARNED_LABEL } from '@/app/_lib/site';
import { Tooltip } from '../atoms/tooltip';

/** 覚えた歌を出題から除く設定。足りないときの扱いは、i のアイコンで説明する */
export function ExcludeLearnedOption({ onChange }: { onChange: (exclude: boolean) => void }) {
  const hintId = useId();

  return (
    <div className="flex items-center gap-2">
      <label className="inline-flex cursor-pointer items-center gap-2">
        <input
          type="checkbox"
          className="size-5 accent-primary outline-none focus-visible:ring-2 focus-visible:ring-ring"
          onChange={event => onChange(event.target.checked)}
        />
        {EXCLUDE_LEARNED_LABEL}
      </label>
      <Tooltip id={hintId} text={EXCLUDE_LEARNED_HINT}>
        <button
          type="button"
          aria-label={`${EXCLUDE_LEARNED_LABEL}の説明`}
          aria-describedby={hintId}
          className="inline-flex size-8 cursor-pointer items-center justify-center rounded-full text-muted-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <svg viewBox="0 0 24 24" aria-hidden="true" className="size-5 fill-none stroke-current" strokeWidth="2" strokeLinecap="round">
            <circle cx="12" cy="12" r="9" />
            <path d="M12 11v6M12 7.5h.01" />
          </svg>
        </button>
      </Tooltip>
    </div>
  );
}
