// 一覧の画面で共通に使う、歌のカードの並び
import { learnedCheckbox } from '/learned.js';

export const loadPoems = async () => (await fetch('/poems.json')).json();

/** extra は、カードの先頭に足す要素の HTML を返す */
export const poemList = (poems, extra = () => '') => {
  const list = Object.assign(document.createElement('ol'), { className: 'poems' });
  list.innerHTML = poems.map(poem => {
    const { number, poet, kamiNoKu, shimoNoKu } = poem;
    return `<li><a href="/poems/${number}">${extra(poem)}<p>${number}番 ${poet}</p><p>${kamiNoKu.join(' ')}</p><p>${shimoNoKu.join(' ')}</p></a></li>`;
  }).join('');
  list.querySelectorAll('li').forEach((item, index) => item.append(learnedCheckbox(poems[index].number)));
  return list;
};
