/** 0 以上 1 未満の乱数を返す。テストでは固定の値を渡す */
type Random = () => number;

export type Question<T> = { answer: T; choices: [T, T] };

/** 0 以上 length 未満の整数 */
const randomIndex = (length: number, random: Random) => Math.floor(random() * length);

/** 重ならないように count 個を選ぶ（Fisher–Yates を、必要な数だけ進める） */
function sample<T>(items: readonly T[], count: number, random: Random) {
  const rest = [...items];
  for (let index = 0; index < count; index++) {
    const picked = index + randomIndex(rest.length - index, random);
    [rest[index], rest[picked]] = [rest[picked]!, rest[index]!];
  }
  return rest.slice(0, count);
}

/** 重ならない歌を count 首選び、それぞれに誤りの札を 1 枚足して、左右をランダムに並べる */
export function createQuiz<T>(poems: readonly T[], count: number, random: Random = Math.random): Question<T>[] {
  return sample(poems, count, random).map((answer) => {
    const others = poems.filter(poem => poem !== answer);
    const wrong = others[randomIndex(others.length, random)]!;
    return { answer, choices: random() < 0.5 ? [answer, wrong] : [wrong, answer] };
  });
}
