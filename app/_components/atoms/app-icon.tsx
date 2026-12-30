import { APP_NAME } from '@/app/_lib/site';

/** アプリのアイコン。裏向き（緑）のかるたに、表向き（緑の縁の白い札）を1枚重ねた形 */
export function AppIcon({ className = 'size-10' }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" role="img" aria-label={APP_NAME} className={className}>
      <rect x="6" y="4" width="21" height="29" rx="2" transform="rotate(-12 16.5 18.5)" className="fill-primary stroke-card-paper" strokeWidth="1" />
      <g transform="rotate(8 24 22)">
        <rect x="13.5" y="7.5" width="21" height="29" rx="2" className="fill-primary stroke-card-paper" strokeWidth="1" />
        <rect x="16.5" y="10.5" width="15" height="23" className="fill-card-paper" />
        <path d="M27.5 14c-1 2 1 3 0 5s0 3-.5 5M21 18c1 2-1 3 0 5s0 4 .5 6" fill="none" className="stroke-card-ink" strokeWidth="1.5" strokeLinecap="round" />
      </g>
    </svg>
  );
}
