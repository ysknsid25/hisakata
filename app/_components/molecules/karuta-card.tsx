import { RubyText } from '../atoms/ruby-text';

type Props = {
  /** 句の区切りごとの文字。1 つが縦書きの 1 行になる */
  phrases: readonly string[];
  /** 句ごとの読み仮名。渡すと、漢字にふりがなを付ける */
  readings?: readonly string[];
  /** 渡すと、札を押して選べる */
  onSelect?: () => void;
};

const CARD = 'flex h-[clamp(12rem,30svh,14rem)] w-40 min-w-0 max-w-full shrink justify-center rounded-md border-8 border-primary bg-card-paper px-1 py-2 text-card-ink shadow-md';

/** 百人一首の札。歌は筆文字の縦書きにする */
export function KarutaCard({ phrases, readings, onSelect }: Props) {
  const text = (
    <span className="block font-brush text-[clamp(1rem,min(5.5vw,2.8svh),1.25rem)] leading-[2] [writing-mode:vertical-rl]">
      {phrases.map((phrase, index) => (
        /* 行を少しずつ下げて、札の書き方に寄せる */
        <span key={phrase} className="block" style={{ paddingInlineStart: `${index * 0.5}em` }}>
          <RubyText text={phrase} kana={readings?.[index]} />
        </span>
      ))}
    </span>
  );
  if (!onSelect) return <div className={CARD}>{text}</div>;
  return (
    <button
      type="button"
      onClick={onSelect}
      className={`${CARD} cursor-pointer outline-none transition-transform hover:-translate-y-1 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 motion-reduce:transition-none`}
    >
      {text}
    </button>
  );
}
