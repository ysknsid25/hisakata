import type { Locator } from '@playwright/test';
import poems from '../app/_lib/poems.json' with { type: 'json' };

export { poems };

/** 画面の文字から、ふりがなと空白を除く */
export const plainText = (locator: Locator) => locator.evaluate((element) => {
  const copy = element.cloneNode(true) as Element;
  for (const ruby of copy.querySelectorAll('rt')) ruby.remove();
  return (copy.textContent ?? '').replace(/\s/g, '');
});

/** 上の句から、どの歌かを調べる */
export async function poemOf(kamiNoKu: Locator) {
  const text = await plainText(kamiNoKu);
  const poem = poems.find(candidate => candidate.kamiNoKu.join('') === text);
  if (!poem) throw new Error(`歌が見つかりません: ${text}`);
  return poem;
}
