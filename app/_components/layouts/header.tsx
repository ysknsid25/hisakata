import Link from 'next/link';
import { PATHS } from '@/app/_lib/paths';
import { APP_NAME } from '@/app/_lib/site';
import { AppIcon } from '../atoms/app-icon';
import { NavMenu } from '../molecules/nav-menu';

const HOME_LINK = 'rounded-md outline-none focus-visible:ring-2 focus-visible:ring-ring';

/** すべての画面の上に出すヘッダ。アイコンかアプリ名で、スタート画面に戻る */
export function Header() {
  return (
    <header className="flex items-center gap-2 border-b border-border px-4 py-2">
      <Link href={PATHS.home} aria-label="スタート画面に戻る" className={`${HOME_LINK}`}>
        <AppIcon />
      </Link>
      <Link href={PATHS.home} className={`${HOME_LINK} mr-auto font-title text-2xl tracking-widest`}>
        {APP_NAME}
      </Link>
      <NavMenu />
    </header>
  );
}
