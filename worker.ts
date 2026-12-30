/** Cloudflare Workers の入口。OpenNext が作る Worker を、Rate Limit で包む */
// eslint-disable-next-line @typescript-eslint/ban-ts-comment -- ビルドで作るファイルなので、型がなく、ビルド前は存在しない
// @ts-ignore
import openNext from './.open-next/worker.js';
import { type RateLimitEnv, withRateLimit } from './app/_lib/rate-limit';

const worker = {
  /** すべてのリクエストを、回数を確かめてから OpenNext に渡す */
  fetch: (request: Request, env: RateLimitEnv, context: unknown) =>
    withRateLimit(request, env, () => openNext.fetch(request, env, context) as Promise<Response>),
};

export default worker;
