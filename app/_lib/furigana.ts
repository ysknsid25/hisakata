export type FuriganaSegment = { text: string; reading?: string };

const KANJI_RUN = /([一-鿿々]+)/;

/** 漢字の並びに読みを割り当てる方法を、すべて挙げる。偶数番目はかな、奇数番目は漢字 */
function candidates([part, ...rest]: string[], kana: string, isKanji = false): string[][] {
  if (part === undefined) return kana === '' ? [[]] : [];
  if (!isKanji) return kana.startsWith(part) ? candidates(rest, kana.slice(part.length), true) : [];
  return Array.from({ length: kana.length }, (_, index) => kana.slice(0, index + 1))
    .flatMap(reading => candidates(rest, kana.slice(reading.length), false).map(others => [reading, ...others]));
}

/** 漢字の並びと、それ以外に分けて、漢字にだけ読みを割り当てる。かなの部分は、読みと同じ字であることを手がかりにする */
export function furigana(text: string, kana: string): FuriganaSegment[] {
  const parts = text.split(KANJI_RUN);
  const kanjiRuns = parts.filter((_, index) => index % 2 === 1);
  /** 1 字あたりの読みが長い漢字があるほど大きくなる。小さいものが、自然な分け方 */
  const unevenness = (readings: string[]) => readings.reduce((sum, reading, index) => sum + (reading.length / kanjiRuns[index]!.length) ** 2, 0);
  const [readings] = candidates(parts, kana).sort((a, b) => unevenness(a) - unevenness(b));
  if (!readings) return [{ text, reading: kana }];
  return parts
    .map((part, index) => (index % 2 === 1 ? { text: part, reading: readings[(index - 1) / 2] } : { text: part }))
    .filter(segment => segment.text !== '');
}
