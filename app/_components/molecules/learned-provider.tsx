'use client';

import { createContext, type ReactNode, useContext, useEffect, useState } from 'react';
import { fetchLearned, saveLearned } from '@/app/_lib/learned-client';
import { LOG_EVENT, warn } from '@/app/_lib/log';
import { LearnedCheckbox } from '../atoms/learned-checkbox';

type Learned = {
  /** 覚えた歌の番号。読み込むまで null */
  numbers: ReadonlySet<number> | null;
  /** 保存している途中の番号 */
  saving: ReadonlySet<number>;
  change: (number: number, learned: boolean) => void;
};

/** 囲まれていないところでは、読み込み中と同じく押せない */
const LearnedContext = createContext<Learned>({
  numbers: null,
  saving: new Set(),
  /** 何もしない */
  change: () => {},
});

/** 番号を足すか除いた、新しい集まり */
const withNumber = (numbers: ReadonlySet<number>, number: number, included: boolean) => {
  const next = new Set(numbers);
  if (included) next.add(number);
  else next.delete(number);
  return next;
};

/** 通信の失敗は、画面の印で分かるようにしたうえで、記録する */
const report = () => warn({ event: LOG_EVENT.learnedSyncFailed });

type Props = {
  children: ReactNode;
  /** ストーリーでは、通信しないものに差し替える */
  load?: typeof fetchLearned;
  save?: typeof saveLearned;
};

/** 覚えた歌を 1 回だけ読み込んで、中の「覚えた」に配る */
export function LearnedProvider({ children, load = fetchLearned, save = saveLearned }: Props) {
  const [numbers, setNumbers] = useState<ReadonlySet<number> | null>(null);
  const [saving, setSaving] = useState<ReadonlySet<number>>(new Set());

  useEffect(() => {
    /** 開発時は effect が 2 回走る。後から届いた古い応答で、付けた印を消さないようにする */
    let current = true;
    load()
      .then((loaded) => {
        if (current) setNumbers(new Set(loaded));
      })
      .catch(report);
    return () => {
      current = false;
    };
  }, [load]);

  /** 先に画面を変え、保存できなければ戻す */
  const change = async (number: number, learned: boolean) => {
    setNumbers(current => current && withNumber(current, number, learned));
    setSaving(current => withNumber(current, number, true));
    try {
      await save(number, learned);
    }
    catch {
      report();
      setNumbers(current => current && withNumber(current, number, !learned));
    }
    setSaving(current => withNumber(current, number, false));
  };

  return <LearnedContext value={{ numbers, saving, change }}>{children}</LearnedContext>;
}

/** 読み込んだ状態につながった「覚えた」 */
export function LearnedToggle({ number }: { number: number }) {
  const { numbers, saving, change } = useContext(LearnedContext);
  return (
    <LearnedCheckbox
      number={number}
      checked={numbers?.has(number) ?? false}
      disabled={!numbers}
      busy={saving.has(number)}
      onChange={learned => change(number, learned)}
    />
  );
}
