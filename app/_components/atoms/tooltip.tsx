'use client';

import { type ReactNode, useEffect, useRef, useState } from 'react';

type Props = {
  /** 説明する側の aria-describedby に渡す id */
  id: string;
  text: string;
  children: ReactNode;
};

/** カーソルを合わせるか、フォーカス・タップすると出る短い説明。Esc か外をタップで閉じられて、説明の上にカーソルを移しても消えない */
export function Tooltip({ id, text, children }: Props) {
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!open) return;
    /** フォーカスがなくても閉じられるように、画面全体で聞く */
    const close = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    /** スマホでは、ボタンがフォーカスを持たないことがあるので、外を押したら閉じる */
    const leave = (event: PointerEvent) => {
      if (!root.current!.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener('keydown', close);
    document.addEventListener('pointerdown', leave);
    return () => {
      document.removeEventListener('keydown', close);
      document.removeEventListener('pointerdown', leave);
    };
  }, [open]);

  return (
    <span
      ref={root}
      className="relative inline-flex"
      onClick={() => setOpen(true)}
      onPointerEnter={() => setOpen(true)}
      onPointerLeave={(event) => {
        /** 指は離すと外れた扱いになるので、マウスのときだけ閉じる */
        if (event.pointerType === 'mouse') setOpen(false);
      }}
      onFocus={() => setOpen(true)}
      onBlur={() => setOpen(false)}
    >
      {children}
      {/* 余白は padding で取り、カーソルが途中で外れないようにする */}
      <span id={id} role="tooltip" hidden={!open} className="absolute right-0 bottom-full z-10 w-max max-w-56 pb-2">
        <span className="block rounded-md bg-foreground px-2 py-1 text-xs text-background shadow-md">{text}</span>
      </span>
    </span>
  );
}
