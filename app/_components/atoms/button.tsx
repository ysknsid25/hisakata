import type { ComponentProps } from 'react';

const VARIANTS = {
  primary: 'bg-primary text-primary-foreground hover:bg-primary-hover',
  outline: 'border border-input bg-background text-foreground hover:bg-muted',
} as const;

const SIZES = {
  md: 'h-9 rounded-md px-4',
  /** アイコンだけの丸いボタン */
  icon: 'size-12 rounded-full',
  /** 画面の主役になるボタン（スタートなど） */
  lg: 'h-14 rounded-full px-16 text-xl shadow-[0_4px_0_var(--primary-shadow)] active:translate-y-1 active:shadow-none',
} as const;

export type ButtonVariant = keyof typeof VARIANTS;
export type ButtonSize = keyof typeof SIZES;

const BASE = 'inline-flex items-center justify-center gap-1.5 whitespace-nowrap font-medium outline-none transition-colors focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50';

/** ボタンと同じ見た目にするクラス。リンクをボタンの見た目にするときにも使う */
export const buttonClassName = (variant: ButtonVariant, size: ButtonSize) => `${BASE} ${SIZES[size]} ${VARIANTS[variant]}`;

type Props = ComponentProps<'button'> & { variant?: ButtonVariant; size?: ButtonSize };

/** アプリの共通のボタン */
export function Button({ variant = 'primary', size = 'md', type = 'button', className = '', ...props }: Props) {
  return <button type={type} className={`${buttonClassName(variant, size)} ${className}`} {...props} />;
}
