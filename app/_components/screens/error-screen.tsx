import Link from 'next/link';
import type { ReactNode } from 'react';
import { PATHS } from '@/app/_lib/paths';
import { PageHeading } from '../atoms/page-heading';

/** ページがないときや、例外が起きたときの画面。children には、次にできる操作を足せる */
export function ErrorScreen({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <main className="mx-auto grid max-w-md justify-items-center gap-6 px-4 py-8">
      <PageHeading>{title}</PageHeading>
      {children}
      <Link href={PATHS.home} className="rounded-md underline outline-none focus-visible:ring-2 focus-visible:ring-ring">スタート画面へ</Link>
    </main>
  );
}
