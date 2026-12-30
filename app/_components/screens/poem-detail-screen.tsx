import Link from 'next/link';
import { PATHS, poemPath } from '@/app/_lib/paths';
import poems from '@/app/_lib/poems.json';
import { POEMS_TITLE } from '@/app/_lib/site';
import { ArrowIcon } from '../atoms/arrow-icon';
import { buttonClassName } from '../atoms/button';
import { PoemExplanation } from '../molecules/poem-explanation';

const DIRECTIONS = [
  { direction: 'previous', label: '前の歌', step: -1, position: 'col-start-1' },
  { direction: 'next', label: '次の歌', step: 1, position: 'col-start-2 justify-self-end' },
] as const;

/** 1 首の画面。最初と最後の歌では、ない向きのリンクを出さない */
export function PoemDetailScreen({ poem }: { poem: (typeof poems)[number] }) {
  return (
    <main className="mx-auto grid max-w-md grid-cols-[minmax(0,1fr)] justify-items-center gap-6 px-4 py-8">
      <PoemExplanation {...poem} headingLevel={1} />
      <nav aria-label="歌の移動" className="grid grid-cols-2 justify-self-stretch">
        {DIRECTIONS.map(({ direction, label, step, position }) => {
          const number = poem.number + step;
          return number >= 1 && number <= poems.length && (
            <Link key={direction} href={poemPath(number)} aria-label={label} title={label} className={`${buttonClassName('outline', 'icon')} ${position}`}>
              <ArrowIcon direction={direction} />
            </Link>
          );
        })}
      </nav>
      <Link href={PATHS.poems} className="rounded-md underline outline-none focus-visible:ring-2 focus-visible:ring-ring">{POEMS_TITLE}</Link>
    </main>
  );
}
