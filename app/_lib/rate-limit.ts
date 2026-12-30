import { HTTP_STATUS } from './http';
import { error, LOG_EVENT, warn } from './log';

/** ログインがなく利用者を区別しないので、全員で 1 つの回数を使う */
export const RATE_LIMIT_KEY = 'global';
/** wrangler.jsonc の period と合わせる */
export const RATE_LIMIT_PERIOD_SECONDS = 60;
export const RATE_LIMIT_PAGE_PATH = '/too-many-requests';

/** Next.js が Worker から配る、静的な画像 */
const STATIC_PATHS = ['/icon.svg', '/apple-icon.png', '/opengraph-image.png', '/favicon.ico'];

/** 数えないパス。静的なものと、混雑のページ */
const isExempt = (path: string) => path === RATE_LIMIT_PAGE_PATH || STATIC_PATHS.includes(path);

export type RateLimitEnv = {
  RATE_LIMITER: { limit: (options: { key: string }) => Promise<{ success: boolean }> };
  ASSETS: { fetch: (url: URL) => Promise<Response> };
};

/** 上限を超えたときの応答。静的なページを、429 で返す */
async function tooManyRequests(url: URL, env: RateLimitEnv) {
  const page = await env.ASSETS.fetch(new URL(RATE_LIMIT_PAGE_PATH, url));
  return new Response(page.body, {
    status: HTTP_STATUS.tooManyRequests,
    headers: {
      'content-type': 'text/html; charset=utf-8',
      'cache-control': 'no-store',
      'retry-after': String(RATE_LIMIT_PERIOD_SECONDS),
    },
  });
}

/** 回数を確かめてから、本体の処理に渡す。ビルドした JS や CSS は Worker を通らないので、数えない */
export async function withRateLimit(request: Request, env: RateLimitEnv, next: () => Promise<Response>) {
  const url = new URL(request.url);
  const path = url.pathname;
  if (isExempt(path)) return next();
  try {
    const { success } = await env.RATE_LIMITER.limit({ key: RATE_LIMIT_KEY });
    if (success) return await next();
    warn({ event: LOG_EVENT.rateLimited, path });
    return await tooManyRequests(url, env);
  }
  catch (cause) {
    /** 失敗の詳しい中身は、応答に出さない */
    error({ event: LOG_EVENT.rateLimitFailed, path, reason: cause instanceof Error ? cause.name : typeof cause });
    return new Response(null, { status: HTTP_STATUS.internalServerError });
  }
}
