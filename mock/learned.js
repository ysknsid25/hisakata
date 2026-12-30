// モックは、覚えた歌をブラウザの中だけに置く（本番は、サーバーが発行する Cookie）
const KEY = 'learned';
const read = () => JSON.parse(localStorage.getItem(KEY) ?? '[]');

export const learnedCheckbox = (number) => {
  const label = Object.assign(document.createElement('label'), { className: 'learned' });
  const input = Object.assign(document.createElement('input'), { type: 'checkbox', checked: read().includes(number) });
  input.setAttribute('aria-label', `${number}番を覚えた`);
  input.addEventListener('change', () => {
    const others = read().filter(other => other !== number);
    localStorage.setItem(KEY, JSON.stringify(input.checked ? [...others, number] : others));
  });
  const hint = Object.assign(document.createElement('span'), { className: 'hint', role: 'tooltip', textContent: '覚えたらチェック' });
  label.append(input, hint);
  return label;
};
