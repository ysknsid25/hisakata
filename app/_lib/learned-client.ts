import { alchemist } from '@/alchemy';
import { fetchWithRetry, HTTP_METHOD } from './http';
import { learnedPath, PATHS } from './paths';

const LOCK_NAME = 'learned';

/**
 * 覚えた歌は 1 つの Cookie にまとまっていて、書くたびに作り直される。並行に送ると片方の印が消えるので、
 * 前の応答を受け取ってから次を送る。Web Locks は、同じサイトのすべてのタブで共有される
 */
const request = <T>(path: string, method: string, read: (response: Response) => Promise<T>) =>
  navigator.locks.request(LOCK_NAME, async () => {
    const response = await fetchWithRetry(path, { method });
    if (!response.ok) throw new Error(`覚えた歌の API が失敗しました: ${response.status}`);
    return read(response);
  });

/** 覚えた歌の番号を読む。GET も Cookie を書き直すので、同じ順番に並ぶ */
export const fetchLearned = () => request(PATHS.learned, HTTP_METHOD.get, async (response) => {
  const understood = alchemist.understand.learnedList(await response.json());
  if (!understood.ok) throw new Error('覚えた歌の API の応答を読めません');
  return understood.value.numbers;
});

/** 1 首の印を付けるか外す */
export const saveLearned = (number: number, learned: boolean) =>
  request(learnedPath(number), learned ? HTTP_METHOD.put : HTTP_METHOD.delete, async () => {});
