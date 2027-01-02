import { groupByKimariji } from '@/app/_lib/kimariji';
import poems from '@/app/_lib/poems.json';
import { KIMARIJI_TITLE, kimarijiHeading } from '@/app/_lib/site';
import { PageHeading } from '../atoms/page-heading';
import { PoemCards } from '../molecules/poem-cards';

const GROUPS = groupByKimariji(poems);

/** 決まり字ごとの一覧の画面。字数でまとめ、2字決まり以降は最初の音で分ける */
export function KimarijiListScreen() {
  return (
    <main className="mx-auto grid max-w-7xl grid-cols-[minmax(0,1fr)] gap-8 px-4 py-8">
      <PageHeading>{KIMARIJI_TITLE}</PageHeading>
      {GROUPS.map(({ length, poems, sounds }) => {
        const id = `kimariji-${length}`;
        return (
          <section key={length} aria-labelledby={id} className="grid gap-4">
            <h2 id={id} className="m-0 border-b-2 border-primary text-xl font-bold">{kimarijiHeading(length)}</h2>
            {sounds.length === 0 && <PoemCards poems={poems} labelledBy={id} showKimariji />}
            {sounds.map(({ sound, poems }) => (
              <div key={sound} className="grid gap-3">
                <h3 id={`${id}-${sound}`} className="m-0 border-l-4 border-primary pl-2 text-lg font-bold">{sound}</h3>
                <PoemCards poems={poems} labelledBy={`${id}-${sound}`} showKimariji />
              </div>
            ))}
          </section>
        );
      })}
    </main>
  );
}
