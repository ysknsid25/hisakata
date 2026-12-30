/** 正解は緑の丸、不正解は赤のばつ */
export function AnswerMark({ correct }: { correct: boolean }) {
  return (
    <svg
      viewBox="0 0 24 24"
      role="img"
      aria-label={correct ? '正解' : '不正解'}
      className={`size-10 fill-none ${correct ? 'stroke-primary' : 'stroke-destructive'}`}
      strokeWidth="3"
      strokeLinecap="round"
    >
      {correct ? <circle cx="12" cy="12" r="9" /> : <path d="M5 5 19 19M19 5 5 19" />}
    </svg>
  );
}
