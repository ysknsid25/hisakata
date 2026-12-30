import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { FONT_VARIABLES } from './_components/foundations/fonts';
import { Header } from './_components/layouts/header';
import { APP_NAME } from './_lib/site';
import './globals.css';

export const metadata: Metadata = {
  title: { default: APP_NAME, template: `%s | ${APP_NAME}` },
};

/** すべての画面の枠組み */
export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    // ブラウザの拡張機能が <html> に属性を足すことがある。無視するのは、この要素の属性の食い違いだけ
    <html lang="ja" className={FONT_VARIABLES.join(' ')} suppressHydrationWarning>
      <head>
        <meta name="color-scheme" content="light dark" />
      </head>
      <body>
        <Header />
        {children}
      </body>
    </html>
  );
}
