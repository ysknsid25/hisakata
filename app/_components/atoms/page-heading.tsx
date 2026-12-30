import type { ReactNode } from 'react';

/** 画面の見出し */
export function PageHeading({ children }: { children: ReactNode }) {
  return <h1 className="m-0 text-center text-2xl font-bold text-balance">{children}</h1>;
}
