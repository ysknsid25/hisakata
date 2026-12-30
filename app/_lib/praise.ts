import { alchemist } from '@/alchemy';

const { great, good } = alchemist.values.praiseRatios;

export type PraiseRank = 'great' | 'good' | 'keepGoing';

/** 正解の割合から、褒め方を決める */
export function praiseRank(correct: number, total: number): PraiseRank {
  const ratio = correct / total;
  if (ratio >= great) return 'great';
  return ratio >= good ? 'good' : 'keepGoing';
}
