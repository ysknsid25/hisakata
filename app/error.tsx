'use client';

import { RetryButton } from './_components/atoms/retry-button';
import { ErrorScreen } from './_components/screens/error-screen';

/** 画面で例外が起きたときの画面。例外の内容は、利用者に見せない */
export default function ErrorPage({ retry }: { retry: () => void }) {
  return (
    <ErrorScreen title="エラーが起きました">
      <RetryButton onClick={retry} />
    </ErrorScreen>
  );
}
