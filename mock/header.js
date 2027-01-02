// すべての画面に同じヘッダを出す
document.body.insertAdjacentHTML('afterbegin', `
  <header>
    <a href="/" aria-label="スタート画面に戻る">🎴</a>
    <a href="/" class="title">HISAKATA</a>
    <button type="button" class="menu-button" popovertarget="menu" aria-label="メニュー">☰</button>
    <nav id="menu" popover aria-label="メニュー">
      <a href="https://github.com/ysknsid25/hisakata/issues" target="_blank" rel="noopener noreferrer">機能追加・バグ報告</a>
      <a href="/poems">百人一首一覧</a>
      <a href="/kimariji">決まり字一覧</a>
      <a href="/spectate">観戦モード</a>
    </nav>
  </header>
`);
