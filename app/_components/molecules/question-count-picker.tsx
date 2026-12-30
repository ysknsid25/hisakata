'use client';

import { alchemist } from '@/alchemy';
import type { QuestionCount } from '@/alchemy';

type Props = { defaultValue?: QuestionCount; onChange?: (count: QuestionCount) => void };

const { questionCounts } = alchemist.values;

/** 問題数を選ぶ丸いボタン。中身は radio なので、キーボードでも選べる */
export function QuestionCountPicker({ defaultValue = questionCounts[0], onChange }: Props) {
  return (
    <fieldset className="flex justify-center gap-6">
      <legend className="sr-only">問題数</legend>
      {questionCounts.map(count => (
        <label
          key={count}
          className="flex size-16 cursor-pointer items-center justify-center rounded-full border-2 border-primary text-2xl font-bold has-checked:bg-primary has-checked:text-primary-foreground has-focus-visible:ring-2 has-focus-visible:ring-ring has-focus-visible:ring-offset-2"
        >
          <input
            type="radio"
            name="question-count"
            value={count}
            defaultChecked={count === defaultValue}
            onChange={() => onChange?.(count)}
            aria-label={`${count}問`}
            className="sr-only"
          />
          {count}
        </label>
      ))}
    </fieldset>
  );
}
