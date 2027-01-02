'use client';

import Link from 'next/link';
import { type MouseEvent, useId } from 'react';
import { EXTERNAL_LINKS } from '@/app/_lib/links';
import { PATHS } from '@/app/_lib/paths';
import { KIMARIJI_TITLE, POEMS_TITLE, SPECTATE_TITLE } from '@/app/_lib/site';

const LABEL = 'メニュー';
const FOCUS_RING = 'outline-none focus-visible:ring-2 focus-visible:ring-ring';
const ITEM = `block rounded-md px-4 py-3 hover:bg-muted ${FOCUS_RING}`;

/** 移動してもヘッダは残るので、項目を押したら閉じる */
const close = (event: MouseEvent<HTMLAnchorElement>) => event.currentTarget.closest<HTMLElement>('[popover]')?.hidePopover();

/** ハンバーガーのボタンで開くメニュー。外を押すか Esc で閉じる */
export function NavMenu() {
  const id = useId();

  return (
    <>
      <button
        type="button"
        popoverTarget={id}
        aria-label={LABEL}
        title={LABEL}
        className={`inline-flex size-10 items-center justify-center rounded-md text-foreground hover:bg-muted ${FOCUS_RING}`}
      >
        <svg viewBox="0 0 24 24" aria-hidden="true" className="size-6 fill-none stroke-current" strokeWidth="2" strokeLinecap="round">
          <path d="M4 7h16M4 12h16M4 17h16" />
        </svg>
      </button>
      <nav id={id} popover="auto" aria-label={LABEL} className="fixed inset-auto top-15 right-4 m-0 rounded-lg border border-border bg-background p-1 text-foreground shadow-lg">
        <ul>
          <li>
            <a href={EXTERNAL_LINKS.issues} target="_blank" rel="noopener noreferrer" className={ITEM} onClick={close}>機能追加・バグ報告</a>
          </li>
          <li>
            <Link href={PATHS.poems} className={ITEM} onClick={close}>{POEMS_TITLE}</Link>
          </li>
          <li>
            <Link href={PATHS.kimariji} className={ITEM} onClick={close}>{KIMARIJI_TITLE}</Link>
          </li>
          <li>
            <Link href={PATHS.spectate} className={ITEM} onClick={close}>{SPECTATE_TITLE}</Link>
          </li>
        </ul>
      </nav>
    </>
  );
}
