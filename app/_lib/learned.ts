import poems from './poems.json';

/** 覚えた歌を残す Cookie。期限は、ブラウザが受け付ける最長の 400 日 */
export const LEARNED_COOKIE = { name: 'learned', maxAgeSeconds: 400 * 24 * 60 * 60 } as const;

const BITS_PER_DIGIT = 4;
const HEX = 16;
/** 1 首を 1 ビットにして、16 進で持つ */
const VALUE = new RegExp(`^[0-9a-f]{1,${Math.ceil(poems.length / BITS_PER_DIGIT)}}$`);

/** 番号の歌に当たるビット */
const bitOf = (number: number) => BigInt(1) << BigInt(number - 1);

/** 覚えた歌の番号を、Cookie の値にする */
export const encodeLearned = (numbers: readonly number[]) =>
  numbers.reduce((mask, number) => mask | bitOf(number), BigInt(0)).toString(HEX);

/** Cookie の値を、番号の小さい順の一覧にする。利用者が書き換えられるので、読めない値は、何も覚えていないことにする */
export const decodeLearned = (value: string | undefined) => {
  if (!value || !VALUE.test(value)) return [];
  const mask = BigInt(`0x${value}`);
  return poems.map(poem => poem.number).filter(number => mask & bitOf(number));
};
