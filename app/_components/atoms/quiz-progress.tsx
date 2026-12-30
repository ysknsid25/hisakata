/** 全部で何問あり、今が何問目かを出す */
export function QuizProgress({ current, total }: { current: number; total: number }) {
  return <p className="m-0 text-center text-muted-foreground">{`全${total}問中 ${current}問目`}</p>;
}
