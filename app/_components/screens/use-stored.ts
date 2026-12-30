'use client';

import { useRouter } from 'next/navigation';
import { useEffect, useMemo, useSyncExternalStore } from 'react';
import { PATHS } from '@/app/_lib/paths';

/** 同じタブの中でしか書き換えないので、変化は見張らない */
const subscribe = () => () => {};

/**
 * sessionStorage に残した値を読む。サーバーでは読めないので、その間は null を返す。
 * ブラウザで読んでも値がなければ（画面を直接開いたときなど）、スタート画面に戻す
 */
export function useStored<T>(key: string, parse: (raw: string | null) => T | null): T | null {
  const router = useRouter();
  const raw = useSyncExternalStore(subscribe, () => sessionStorage.getItem(key), () => undefined);
  const value = useMemo(() => (raw === undefined ? null : parse(raw)), [raw, parse]);
  const missing = raw !== undefined && value === null;

  useEffect(() => {
    if (missing) router.replace(PATHS.home);
  }, [missing, router]);

  return value;
}
