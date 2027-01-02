import { X_ICON_PATH } from '@/app/_lib/icons';
import { EXTERNAL_LINKS } from '@/app/_lib/links';
import { CONTACT_LABEL, COPYRIGHT } from '@/app/_lib/site';

/** 画面の下に出すフッタ。著作権の表示と、連絡先 */
export function Footer() {
  return (
    <footer className="flex items-center justify-between gap-2 border-t border-border px-4 py-2 text-muted-foreground">
      <small className="text-sm">{COPYRIGHT}</small>
      <a
        href={EXTERNAL_LINKS.contact}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={CONTACT_LABEL}
        title={CONTACT_LABEL}
        className="inline-flex size-10 items-center justify-center rounded-md outline-none hover:bg-muted hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring"
      >
        <svg viewBox="0 0 24 24" aria-hidden="true" className="size-4 fill-current">
          <path d={X_ICON_PATH} />
        </svg>
      </a>
    </footer>
  );
}
