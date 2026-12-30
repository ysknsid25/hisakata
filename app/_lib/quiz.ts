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

/** 覚えていない歌から選ぶ。足りなければ全部を使い、覚えた歌から足して、並びを混ぜる */
function pick<T>(poems: readonly T[], count: number, random: Random, isLearned: (poem: T) => boolean) {
  const unlearned = poems.filter(poem => !isLearned(poem));
  if (unlearned.length >= count) return sample(unlearned, count, random);
  return sample([...unlearned, ...sample(poems.filter(isLearned), count - unlearned.length, random)], count, random);
}

/** 重ならない歌を count 首選び、それぞれに誤りの札を 1 枚足して、左右をランダムに並べる。isLearned の歌は、できるだけ出さない */
export function createQuiz<T>(poems: readonly T[], count: number, random: Random = Math.random, isLearned: (poem: T) => boolean = () => false): Question<T>[] {
  return pick(poems, count, random, isLearned).map((answer) => {
    const others = poems.filter(poem => poem !== answer);
    const wrong = others[randomIndex(others.length, random)]!;
    return { answer, choices: random() < 0.5 ? [answer, wrong] : [wrong, answer] };
  });
}
