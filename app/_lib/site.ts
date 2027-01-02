/** 本番の URL。canonical・OG 画像・sitemap の絶対 URL に使う */
export const SITE_URL = new URL(process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000');

/** アプリの名前 */
export const APP_NAME = 'HISAKATA';
/** Google Search Console の所有権の確認。公開される値で、消すと確認が外れる */
export const GOOGLE_SITE_VERIFICATION = 'wuBTZscCcwpkiaH-NqVIhrcJFKRSzqtUzEnlOQGbVbw';
/** 一覧の画面の名前。見出し・タイトル・メニューで同じものを使う */
export const POEMS_TITLE = '百人一首一覧';
/** 決まり字ごとの一覧の画面の名前。見出し・タイトル・メニューで同じものを使う */
export const KIMARIJI_TITLE = '決まり字一覧';
/** 決まり字の字数ごとのまとまりの見出し */
export const kimarijiHeading = (length: number) => `${length}字決まり`;
/** 「覚えた」の印の説明 */
export const LEARNED_HINT = '覚えたらチェック';
/** 出題から覚えた歌を外す設定の名前と、その説明 */
export const EXCLUDE_LEARNED_LABEL = '覚えた歌を除く';
export const EXCLUDE_LEARNED_HINT = '覚えていない歌が出題数より少ないときは、覚えた歌からも出題します';
/** スタート画面のタイトル。検索されることばを入れる */
export const HOME_TITLE = `百人一首クイズ｜下の句を選んで覚える - ${APP_NAME}`;
/** 観戦モードの画面の名前 */
export const SPECTATE_TITLE = '観戦モード';
/** フッタに出す著作権の表示。年は、公開した年 */
export const COPYRIGHT = '© 2026 Kanon';
/** 連絡先へのリンクの名前 */
export const CONTACT_LABEL = '連絡先の X を開く';
