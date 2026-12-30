import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { HTTP_METHOD, HTTP_STATUS } from '../../http';
import { encodeLearned, LEARNED_COOKIE } from '../../learned';
import { LOG_EVENT } from '../../log';
import { learnedPath, PATHS } from '../../paths';
import { app } from '..';

const ORIGIN = 'http://localhost:3000';

/** 覚えた歌の Cookie を持つブラウザからのヘッダー */
const cookie = (numbers: number[]) => ({ cookie: `${LEARNED_COOKIE.name}=${encodeLearned(numbers)}` });

/** 自分のサイトの画面から、印を付け外しする */
const change = (method: string, number: string, numbers: number[] = []) =>
  app.request(learnedPath(number), { method, headers: { origin: ORIGIN, ...cookie(numbers) } });

beforeEach(() => {
  vi.spyOn(console, 'info').mockImplementation(() => {});
});

afterEach(() => {
  vi.restoreAllMocks();
});

describe('覚えた歌の API', () => {
  it('覚えた番号を返し、Cookie の期限を延ばす。応答は残させない', async () => {
    const response = await app.request(PATHS.learned, { headers: cookie([17, 1]) });
    expect(await response.json()).toEqual({ numbers: [1, 17] });
    expect(response.headers.get('cache-control')).toBe('no-store');
    const issued = response.headers.get('set-cookie');
    for (const attribute of [`Max-Age=${LEARNED_COOKIE.maxAgeSeconds}`, `Path=${PATHS.learned}`, 'HttpOnly', 'SameSite=Lax']) {
      expect(issued).toContain(attribute);
    }
  });

  it('何も覚えていなければ、Cookie を作らない', async () => {
    const response = await app.request(PATHS.learned);
    expect(await response.json()).toEqual({ numbers: [] });
    expect(response.headers.get('set-cookie')).toBeNull();
  });

  it('PUT で足し、番号を INFO に出す', async () => {
    const log = vi.spyOn(console, 'info');
    const response = await change(HTTP_METHOD.put, '17', [1]);
    expect(await response.json()).toEqual({ numbers: [1, 17] });
    expect(response.headers.get('set-cookie')).toContain(`${LEARNED_COOKIE.name}=${encodeLearned([1, 17])}`);
    expect(log.mock.calls.join()).toContain(LOG_EVENT.learnedAdded);
  });

  it('DELETE で外し、なくなれば Cookie を消す', async () => {
    const response = await change(HTTP_METHOD.delete, '17', [17]);
    expect(await response.json()).toEqual({ numbers: [] });
    expect(response.headers.get('set-cookie')).toContain('Max-Age=0');
  });

  it('ない番号は 400 にして、WARNING に出す', async () => {
    const log = vi.spyOn(console, 'warn').mockImplementation(() => {});
    const response = await change(HTTP_METHOD.put, '101');
    expect(response.status).toBe(HTTP_STATUS.badRequest);
    expect(response.headers.get('set-cookie')).toBeNull();
    expect(String(log.mock.calls[0]?.[0])).toContain(LOG_EVENT.inputRejected);
  });

  it('ほかのサイトからの付け外しは、拒む', async () => {
    vi.spyOn(console, 'warn').mockImplementation(() => {});
    const response = await app.request(learnedPath('17'), { method: HTTP_METHOD.put, headers: { origin: 'https://example.com' } });
    expect(response.status).toBe(HTTP_STATUS.forbidden);
  });
});
