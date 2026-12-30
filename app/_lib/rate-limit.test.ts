import { describe, expect, it, vi } from 'vitest';
import { HTTP_STATUS } from './http';
import { RATE_LIMIT_KEY, RATE_LIMIT_PAGE_PATH, RATE_LIMIT_PERIOD_SECONDS, withRateLimit } from './rate-limit';

const PAGE = '<p>混雑</p>';
const URL_BASE = 'https://example.com';

/** 制限と静的ファイルの代わりを持つ環境 */
const envWith = (limit: () => Promise<{ success: boolean }>) => ({
  RATE_LIMITER: { limit: vi.fn(limit) },
  ASSETS: { fetch: vi.fn(async () => new Response(PAGE)) },
});

/** 本体の処理の代わり */
const app = () => vi.fn(async () => new Response('ok'));

/** そのパスへのリクエスト */
const request = (path: string) => new Request(`${URL_BASE}${path}`);

describe('アプリ全体のアクセス制限', () => {
  it('上限の内なら、本体の処理に渡す。全員で 1 つの回数を使う', async () => {
    const env = envWith(async () => ({ success: true }));
    const next = app();
    const response = await withRateLimit(request('/quiz'), env, next);
    expect(await response.text()).toBe('ok');
    expect(env.RATE_LIMITER.limit).toHaveBeenCalledWith({ key: RATE_LIMIT_KEY });
  });

  it('上限を超えたら、本体を呼ばずに、429 と混雑のページを返す', async () => {
    vi.spyOn(console, 'warn').mockImplementation(() => {});
    const env = envWith(async () => ({ success: false }));
    const next = app();
    const response = await withRateLimit(request('/'), env, next);
    expect(response.status).toBe(HTTP_STATUS.tooManyRequests);
    expect(response.headers.get('retry-after')).toBe(String(RATE_LIMIT_PERIOD_SECONDS));
    expect(response.headers.get('content-type')).toContain('text/html');
    expect(await response.text()).toBe(PAGE);
    expect(next).not.toHaveBeenCalled();
  });

  it('混雑のページそのものは、数えない', async () => {
    const env = envWith(async () => ({ success: false }));
    await withRateLimit(request(RATE_LIMIT_PAGE_PATH), env, app());
    expect(env.RATE_LIMITER.limit).not.toHaveBeenCalled();
  });

  it.each(['/icon.svg', '/apple-icon.png', '/opengraph-image.png', '/favicon.ico'])('静的な画像（%s）は、数えない', async (path) => {
    const env = envWith(async () => ({ success: false }));
    const response = await withRateLimit(request(path), env, app());
    expect(await response.text()).toBe('ok');
    expect(env.RATE_LIMITER.limit).not.toHaveBeenCalled();
  });

  it('制限の判定に失敗したら、中身を見せずに 500 を返す', async () => {
    const log = vi.spyOn(console, 'error').mockImplementation(() => {});
    const env = envWith(async () => {
      throw new Error('秘密の詳細');
    });
    const response = await withRateLimit(request('/'), env, app());
    expect(response.status).toBe(HTTP_STATUS.internalServerError);
    expect(await response.text()).toBe('');
    expect(log).toHaveBeenCalled();
  });
});
