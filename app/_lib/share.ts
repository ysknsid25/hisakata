import { EXTERNAL_LINKS } from './links';
import { APP_NAME, SITE_URL } from './site';

/** クエリを付けた URL にする */
const withQuery = (base: string, query: Record<string, string>) => `${base}?${new URLSearchParams(query)}`;

/** 結果を入れた投稿画面の URL。投稿するかどうかは、開いた先で本人が決める */
export function shareLinks(correct: number, total: number) {
  const text = `#${APP_NAME} で ${total}問中${correct}問正解だったよ！みんなもかるたを覚えよう！`;
  return {
    x: withQuery(EXTERNAL_LINKS.xPost, { text, url: SITE_URL.href }),
    bluesky: withQuery(EXTERNAL_LINKS.blueskyPost, { text: `${text} ${SITE_URL.href}` }),
  };
}
