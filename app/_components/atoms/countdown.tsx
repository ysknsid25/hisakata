'use client';

import { useEffect, useEffectEvent, useState } from 'react';
import { alchemist } from '@/alchemy';

const TICK_MS = 1000;
/** 円周の長さを 100 とみなして、残りの割合をそのまま線の長さにする */
const RING_LENGTH = 100;

type Props = { seconds?: number; onTimeUp?: () => void };

/** 残り秒数を数える。丸の線が短くなり、0 になると onTimeUp を 1 回呼ぶ。問題ごとに key を変えて、数え直す */
export function Countdown({ seconds = alchemist.values.answerTimeLimitSeconds, onTimeUp }: Props) {
  const [remaining, setRemaining] = useState(seconds);
  const timeUp = useEffectEvent(() => onTimeUp?.());

  /** 1 秒ずつ引くのではなく、始めてからの時間で数える。タブを裏に回して遅れても、残りはずれない */
  useEffect(() => {
    const startedAt = Date.now();
    const timer = setInterval(() => {
      const left = Math.max(seconds - Math.floor((Date.now() - startedAt) / TICK_MS), 0);
      setRemaining(left);
      if (left > 0) return;
      clearInterval(timer);
      timeUp();
    }, TICK_MS);
    return () => clearInterval(timer);
  }, [seconds]);

  return (
    <div role="timer" aria-label={`残り${remaining}秒`} className="relative grid size-14 place-items-center">
      <svg viewBox="0 0 40 40" aria-hidden="true" className="absolute inset-0 -rotate-90">
        <circle cx="20" cy="20" r="18" fill="none" strokeWidth="3" className="stroke-muted" />
        <circle
          cx="20"
          cy="20"
          r="18"
          fill="none"
          strokeWidth="3"
          pathLength={RING_LENGTH}
          strokeDasharray={RING_LENGTH}
          strokeDashoffset={RING_LENGTH * (1 - remaining / seconds)}
          className="stroke-primary transition-[stroke-dashoffset] duration-1000 ease-linear motion-reduce:transition-none"
        />
      </svg>
      <span className="text-2xl font-bold tabular-nums">{remaining}</span>
    </div>
  );
}
