// すべての画面に同じヘッダを出す
document.body.insertAdjacentHTML('afterbegin', `
  <header>
    <a href="/" aria-label="スタート画面に戻る">🎴</a>
    <a href="/" class="title">HISAKATA</a>
    <a class="issues" href="https://github.com/ysknsid25/hisakata/issues" target="_blank" rel="noopener noreferrer" aria-label="機能の要望・不具合の報告（GitHub Issues）">GitHub</a>
  </header>
`);
