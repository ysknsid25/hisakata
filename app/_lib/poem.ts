import poems from './poems.json' with { type: 'json' };
import { APP_NAME } from './site';

/** パスの番号に当たる歌。「01」のような別の書き方は、当たらないことにする */
export const findPoem = (number: string) => poems.find(poem => String(poem.number) === number);

/** 1 首のページのタイトル。APP_NAME はレイアウトが足すので、含めない */
export const poemTitle = ({ number, poet, kamiNoKu }: { number: number; poet: string; kamiNoKu: readonly string[] }) =>
  `${number}番 ${poet}「${kamiNoKu[0]}」の意味`;

/** ブラウザのタブに出る、1 首のページのタイトル */
export const poemDocumentTitle = (poem: Parameters<typeof poemTitle>[0]) => `${poemTitle(poem)} | ${APP_NAME}`;
