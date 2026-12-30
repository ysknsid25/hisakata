'use client';

import { useEffect, useRef } from 'react';

/** 増やすと、スマホでカクつく */
const PIECES = 300;
const GOLD = '#e6b422';
const KARAKURENAI = '#e95464';
/** 高貴な色とされた紫 */
const MURASAKI = '#674196';
const KOBAI = '#f2a0a1';
const FUJI = '#a59aca';
/** 並べた数の割合で降る。紫・金・韓紅を多めにする */
const COLORS = [MURASAKI, GOLD, KARAKURENAI, MURASAKI, GOLD, KARAKURENAI, MURASAKI, GOLD, KARAKURENAI, KOBAI, FUJI];
/**
 * 金の紙のきらめき。紙に重ねた白の濃さだけを変える（filter は毎回描き直すので重い）。
 * 目への刺激を抑えるため、1 秒に 2 回より遅くする
 */
const SPARKLE = [{ opacity: 0 }, { opacity: 0.9 }, { opacity: 0 }];
const SPARKLE_MS = { min: 500, spread: 500 };
const DURATION_MS = { min: 2700, spread: 2300 };
/** 上から降り始める時間を散らす幅。1 枚が落ちきる時間と同じくらいにすると、縦に長く舞う */
const RAIN_MS = 3100;
/** 落ちながら横に流れる幅と、回る角度の最大 */
const DRIFT_PX = 240;
const SPIN_DEG = 1080;

/** 画面の上から紙吹雪を 1 回だけ降らせる。動きを減らす設定の人には出さない */
export function Confetti() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = ref.current;
    if (!container || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const pieces = Array.from({ length: PIECES }, (_, i) => {
      const piece = document.createElement('span');
      piece.className = 'absolute top-[-16px] h-[12px] w-[7px]';
      piece.style.left = `${Math.random() * 100}%`;
      const color = COLORS[i % COLORS.length]!;
      piece.style.backgroundColor = color;
      container.append(piece);
      const duration = DURATION_MS.min + Math.random() * DURATION_MS.spread;
      const fall = piece.animate(
        [
          { transform: 'translate(0, 0) rotate(0deg)', opacity: 1 },
          { transform: `translate(${(Math.random() - 0.5) * DRIFT_PX}px, 105vh) rotate(${Math.random() * SPIN_DEG}deg)`, opacity: 0.8 },
        ],
        { duration, delay: Math.random() * RAIN_MS, easing: 'linear', fill: 'backwards' },
      );
      if (color === GOLD) {
        const glint = piece.appendChild(document.createElement('span'));
        glint.className = 'absolute inset-0 bg-white opacity-0';
        glint.animate(SPARKLE, { duration: SPARKLE_MS.min + Math.random() * SPARKLE_MS.spread, iterations: Infinity });
      }
      /** 落ち終わった紙は片付ける */
      fall.onfinish = () => piece.remove();
      return piece;
    });
    return () => pieces.forEach(piece => piece.remove());
  }, []);

  return <div ref={ref} aria-hidden="true" data-testid="confetti" className="pointer-events-none fixed inset-0 z-50 overflow-hidden" />;
}
