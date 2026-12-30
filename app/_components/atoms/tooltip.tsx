'use client';

import { type ReactNode, useEffect, useState } from 'react';

type Props = {
  /** 説明する側の aria-describedby に渡す id */
  id: string;
  text: string;
  children: ReactNode;
};

/** カーソルを合わせるか、フォーカスすると出る短い説明。Esc で閉じられて、説明の上にカーソルを移しても消えない */
export function Tooltip({ id, text, children }: Props) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    /** フォーカスがなくても閉じられるように、画面全体で聞く */
    const close = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    document.addEventListener('keydown', close);
    return () => document.removeEventListener('keydown', close);
  }, [open]);

  return (
    <span
      className="relative inline-flex"
      onPointerEnter={() => setOpen(true)}
      onPointerLeave={() => setOpen(false)}
      onFocus={() => setOpen(true)}
      onBlur={() => setOpen(false)}
    >
      {children}
      {/* 余白は padding で取り、カーソルが途中で外れないようにする */}
      <span id={id} role="tooltip" hidden={!open} className="absolute right-0 bottom-full z-10 pb-2">
        <span className="block rounded-md bg-foreground px-2 py-1 text-xs whitespace-nowrap text-background shadow-md">{text}</span>
      </span>
    </span>
  );
}
