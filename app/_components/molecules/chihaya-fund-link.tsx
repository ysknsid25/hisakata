import { EXTERNAL_LINKS } from '@/app/_lib/links';

/** ちはやふる基金への寄付をお願いするリンク。このアプリの目的の半分なので、目立たせる */
export function ChihayaFundLink() {
  return (
    <a
      href={EXTERNAL_LINKS.chihayaFund}
      target="_blank"
      rel="noopener noreferrer"
      className="mx-auto flex max-w-md items-center gap-3 rounded-xl border-4 border-gold bg-primary px-4 py-3 font-bold text-primary-foreground no-underline shadow-md outline-none hover:bg-primary-hover focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
    >
      <span>
        <span className="inline-block">もしよければ</span>
        <span className="inline-block">
          『
          <strong className="text-xl text-gold-bright">ちはやふる基金</strong>
          』への
        </span>
        <span className="inline-block">寄付を何卒</span>
        <span className="inline-block">よろしくお願いします</span>
      </span>
      <svg viewBox="0 0 24 24" aria-hidden="true" className="size-6 shrink-0 fill-none stroke-zinc-300" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14 4h6v6M20 4 10 14M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5" />
      </svg>
    </a>
  );
}
