/** アプリのパスは、ここで定義して参照する */
export const PATHS = {
  home: '/',
  quiz: '/quiz',
  result: '/result',
  review: '/review',
  /** 百人一首の一覧 */
  poems: '/poems',
  /** 決まり字ごとの一覧 */
  kimariji: '/kimariji',
  /** 観戦モード */
  spectate: '/spectate',
  /** ブラウザが CSP の違反を報告する受け口 */
  cspReport: '/csp',
  health: '/api/health',
  /** 覚えた歌を読み書きする API */
  learned: '/api/learned',
  robots: '/robots.txt',
  sitemap: '/sitemap.xml',
} as const;

/** 1 首のページのパス */
export const poemPath = (number: number) => `${PATHS.poems}/${number}`;

/** 1 首の「覚えた」を付け外しする API のパス */
export const learnedPath = (number: number | string) => `${PATHS.learned}/${number}`;
