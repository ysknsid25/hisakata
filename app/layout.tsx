import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { FONT_VARIABLES } from './_components/foundations/fonts';
import './globals.css';

export const metadata: Metadata = {
  title: { default: 'hisakata', template: '%s | hisakata' },
};

/** すべての画面の枠組み */
export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="ja" className={FONT_VARIABLES.join(' ')}>
      <head>
        <meta name="color-scheme" content="light dark" />
      </head>
      <body>{children}</body>
    </html>
  );
}
