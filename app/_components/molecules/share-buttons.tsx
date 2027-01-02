import { X_ICON_PATH } from '@/app/_lib/icons';
import { shareLinks } from '@/app/_lib/share';

const SERVICES = [
  {
    key: 'x',
    label: 'X でみんなに自慢する',
    path: X_ICON_PATH,
  },
  {
    key: 'bluesky',
    label: 'Bluesky でみんなに自慢する',
    path: 'M5.202 2.857C7.954 4.922 10.913 9.11 12 11.358c1.087-2.247 4.046-6.436 6.798-8.501C20.783 1.366 24 .213 24 3.883c0 .732-.42 6.156-.667 7.037-.856 3.061-3.978 3.842-6.755 3.37 4.854.826 6.089 3.562 3.422 6.299-5.065 5.196-7.28-1.304-7.847-2.97-.104-.305-.152-.448-.153-.327 0-.121-.05.022-.153.327-.568 1.666-2.782 8.166-7.847 2.97-2.667-2.737-1.432-5.473 3.422-6.3-2.777.473-5.899-.308-6.755-3.369C.42 10.04 0 4.615 0 3.883c0-3.67 3.217-2.517 5.202-1.026',
  },
] as const;

/** 結果を X と Bluesky で自慢するボタン */
export function ShareButtons({ correct, total }: { correct: number; total: number }) {
  const links = shareLinks(correct, total);
  return (
    <div className="grid justify-items-center gap-3">
      <p className="m-0 font-bold">みんなに自慢しよう！</p>
      <ul className="m-0 flex list-none gap-4 p-0">
        {SERVICES.map(({ key, label, path }) => (
          <li key={key}>
            <a
              href={links[key]}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              title={label}
              className="inline-flex size-12 items-center justify-center rounded-full border border-input text-foreground outline-none hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring"
            >
              <svg viewBox="0 0 24 24" aria-hidden="true" className="size-5 fill-current">
                <path d={path} />
              </svg>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
