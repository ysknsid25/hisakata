import { ErrorScreen } from './_components/screens/error-screen';

/** ないページを開いたときの画面（404） */
export default function NotFound() {
  return <ErrorScreen title="ページが見つかりません" />;
}
