import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { FONT_VARIABLES } from './_components/foundations/fonts';
import { Header } from './_components/layouts/header';
import { APP_NAME, GOOGLE_SITE_VERIFICATION, SITE_URL } from './_lib/site';
import './globals.css';

const DESCRIPTION = '上の句から下の句を選ぶクイズで、百人一首を気軽に覚えられます。';

export const metadata: Metadata = {
  /** OG 画像などの絶対 URL は、本番の URL を基準にする */
  metadataBase: SITE_URL,
  title: { default: APP_NAME, template: `%s | ${APP_NAME}` },
  description: DESCRIPTION,
  openGraph: { type: 'website', siteName: APP_NAME, title: APP_NAME, description: DESCRIPTION, locale: 'ja_JP' },
  twitter: { card: 'summary_large_image' },
  verification: { google: GOOGLE_SITE_VERIFICATION },
};

/** すべての画面の枠組み */
export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    // ブラウザの拡張機能が <html> に属性を足すことがある。無視するのは、この要素の属性の食い違いだけ
    <html lang="ja" className={FONT_VARIABLES.join(' ')} suppressHydrationWarning>
      <head>
        <meta name="color-scheme" content="light dark" />
      </head>
      {/* data-fill の画面は、ヘッダを除いた残りの高さに収める */}
      <body className="has-data-fill:flex has-data-fill:h-dvh has-data-fill:flex-col">
        <Header />
        {children}
      </body>
    </html>
  );
}
