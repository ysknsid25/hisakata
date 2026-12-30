'use client';

import { alchemist } from '@/alchemy';
import type { QuestionCount } from '@/alchemy';

type Props = { defaultValue?: QuestionCount; onChange?: (count: QuestionCount) => void };

const { questionCounts } = alchemist.values;

/** 問題数の切り替えスイッチ。押して進むボタンと間違えないように、緑を使わない。中身は radio なので、キーボードでも選べる */
export function QuestionCountPicker({ defaultValue = questionCounts[0], onChange }: Props) {
  return (
    <fieldset className="m-0 grid justify-items-center gap-1.5 border-0 p-0">
      <legend className="mx-auto mb-1.5 text-sm text-muted-foreground">問題数</legend>
      <div className="grid w-56 grid-cols-2 rounded-xl bg-muted p-1">
        {questionCounts.map(count => (
          <label
            key={count}
            className="flex h-10 cursor-pointer items-center justify-center rounded-lg text-lg has-checked:bg-background has-checked:font-bold has-checked:shadow-md has-focus-visible:ring-2 has-focus-visible:ring-ring"
          >
            <input
              type="radio"
              name="question-count"
              value={count}
              defaultChecked={count === defaultValue}
              onChange={() => onChange?.(count)}
              className="sr-only"
            />
            {`${count}問`}
          </label>
        ))}
      </div>
    </fieldset>
  );
}
