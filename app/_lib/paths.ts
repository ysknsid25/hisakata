/** アプリのパスは、ここで定義して参照する */
export const PATHS = {
  home: '/',
  quiz: '/quiz',
  result: '/result',
  review: '/review',
  /** 百人一首の一覧 */
  poems: '/poems',
  /** ブラウザが CSP の違反を報告する受け口 */
  cspReport: '/csp',
  health: '/api/health',
  robots: '/robots.txt',
  sitemap: '/sitemap.xml',
} as const;

/** 1 首のページのパス */
export const poemPath = (number: number) => `${PATHS.poems}/${number}`;
