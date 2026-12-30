import { Confetti } from '@/app/_components/atoms/confetti';
import { praiseRank, type PraiseRank } from '@/app/_lib/praise';

const MESSAGES: Record<PraiseRank, string> = { great: 'すごい！', good: 'あとすこし！', keepGoing: 'もう少し頑張ろう' };

/** 結果の正解数と、割合に応じた言葉 */
export function Praise({ correct, total }: { correct: number; total: number }) {
  const rank = praiseRank(correct, total);
  return (
    <div className="grid justify-items-center gap-2">
      <p className="m-0 text-2xl font-bold">{`${total}問中${correct}問正解`}</p>
      <p className="m-0 text-3xl font-bold text-primary">{MESSAGES[rank]}</p>
      {rank === 'great' && <Confetti />}
    </div>
  );
}
