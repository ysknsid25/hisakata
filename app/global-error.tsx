'use client';

import { FONT_VARIABLES } from './_components/foundations/fonts';
import ErrorPage from './error';
import './globals.css';

/** 枠組み（layout）ごと例外になったときの画面。html から自分で組み立てる */
export default function GlobalError({ retry }: { retry: () => void }) {
  return (
    <html lang="ja" className={FONT_VARIABLES.join(' ')}>
      <head>
        <meta name="color-scheme" content="light dark" />
      </head>
      <body>
        <ErrorPage retry={retry} />
      </body>
    </html>
  );
}
