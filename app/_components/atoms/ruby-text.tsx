import { furigana } from '@/app/_lib/furigana';

/** 読み仮名を渡すと、漢字にだけふりがなを付ける */
export function RubyText({ text, kana }: { text: string; kana?: string }) {
  if (!kana) return text;
  return furigana(text, kana).map(({ text: part, reading }, index) => (reading
    ? (
        <ruby key={index}>
          {part}
          <rt className="text-[0.5em]">{reading}</rt>
        </ruby>
      )
    : part));
}
