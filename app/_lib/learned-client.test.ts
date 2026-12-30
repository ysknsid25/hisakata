import { afterEach, beforeEach, expect, test, vi } from 'vitest';
import { app } from './backend';
import { HTTP_STATUS } from './http';
import { fetchLearned, saveLearned } from './learned-client';
import { SITE_URL } from './site';

/** ブラウザの代わりに、Cookie を持って本物の API を呼ぶ。Cookie は、送る時点のものを使う */
const browser = () => {
  let cookie = '';
  return async (path: string, init: RequestInit) => {
    const response = await app.request(path, { ...init, headers: { origin: SITE_URL.origin, cookie } });
    /** 応答が届くまでの間に、次のリクエストが始められるようにする */
    await new Promise(resolve => setTimeout(resolve, 1));
    const issued = response.headers.get('set-cookie');
    if (issued) cookie = issued.split(';')[0]!;
    return response;
  };
};

beforeEach(() => {
  vi.spyOn(console, 'info').mockImplementation(() => {});
  vi.stubGlobal('fetch', vi.fn(browser()));
});

afterEach(() => {
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

test('続けて押しても、どの印も消えない', async () => {
  await Promise.all([saveLearned(1, true), saveLearned(17, true), saveLearned(100, true)]);
  await Promise.all([saveLearned(17, false), fetchLearned(), saveLearned(2, true)]);
  expect(await fetchLearned()).toEqual([1, 2, 100]);
});

test('API が失敗の応答を返したら例外にして、後のリクエストは止めない', async () => {
  vi.spyOn(console, 'warn').mockImplementation(() => {});
  await expect(saveLearned(101, true)).rejects.toThrow(String(HTTP_STATUS.badRequest));
  await saveLearned(1, true);
  expect(await fetchLearned()).toEqual([1]);
});

test('読めない応答は、例外にする', async () => {
  vi.stubGlobal('fetch', vi.fn(async () => Response.json({ numbers: 'broken' })));
  await expect(fetchLearned()).rejects.toThrow();
});
