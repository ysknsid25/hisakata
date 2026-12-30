import { RubyText } from '../atoms/ruby-text';
import { KarutaCard } from './karuta-card';
import { LearnedToggle } from './learned-provider';

type Props = {
  number: number;
  poet: string;
  poetKana: string;
  kamiNoKu: readonly string[];
  shimoNoKu: readonly string[];
  kamiNoKuKana: readonly string[];
  shimoNoKuKana: readonly string[];
  translation: string;
  explanation: string;
  /** 番号とよみ人の見出しの深さ。この部品が画面の主役のときは 1 */
  headingLevel?: 1 | 2;
};

/** 見出しの付いた文章 */
const Section = ({ heading: Heading, title, children }: { heading: 'h2' | 'h3'; title: string; children: string }) => (
  <section className="grid gap-1 justify-self-stretch">
    <Heading className="m-0 border-l-4 border-primary pl-2 font-bold">{title}</Heading>
    <p className="m-0 leading-loose">{children}</p>
  </section>
);

/** 1 首の札と解説。縦書きは右から読むので、上の句を右に置く */
export function PoemExplanation({ number, poet, poetKana, kamiNoKu, shimoNoKu, kamiNoKuKana, shimoNoKuKana, translation, explanation, headingLevel = 2 }: Props) {
  const Heading = `h${headingLevel}` as const;
  const sectionHeading = headingLevel === 1 ? 'h2' : 'h3';

  return (
    <article className="mx-auto grid max-w-md grid-cols-[minmax(0,1fr)] justify-items-center gap-4">
      {/* 長いよみ人の名前が印に重ならないように、左右を同じだけ空ける */}
      <div className="relative justify-self-stretch px-8 text-center">
        <Heading className="m-0 text-lg font-bold text-balance">
          {`${number}番 `}
          <RubyText text={poet} kana={poetKana} />
        </Heading>
        <div className="absolute top-0 right-0">
          <LearnedToggle number={number} />
        </div>
      </div>
      <div className="flex w-full flex-row-reverse justify-center gap-3">
        <KarutaCard phrases={kamiNoKu} readings={kamiNoKuKana} />
        <KarutaCard phrases={shimoNoKu} readings={shimoNoKuKana} />
      </div>
      <Section heading={sectionHeading} title="現代語訳">{translation}</Section>
      <Section heading={sectionHeading} title="解説">{explanation}</Section>
    </article>
  );
}
