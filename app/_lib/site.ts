/** 本番の URL。canonical・OG 画像・sitemap の絶対 URL に使う */
export const SITE_URL = new URL(process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000');

/** アプリの名前 */
export const APP_NAME = 'HISAKATA';
/** 一覧の画面の名前。見出し・タイトル・メニューで同じものを使う */
export const POEMS_TITLE = '百人一首一覧';
/** 「覚えた」の印の説明 */
export const LEARNED_HINT = '覚えたらチェック';
/** スタート画面のタイトル。検索されることばを入れる */
export const HOME_TITLE = `百人一首クイズ｜下の句を選んで覚える - ${APP_NAME}`;
