// すべての画面に同じヘッダとフッタを出す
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

// 観戦モードは、札を広く見せるためにフッタを出さない
if (!document.body.classList.contains('spectate-page')) {
  document.body.insertAdjacentHTML('beforeend', `
    <footer>
      <small>© 2026 Kanon</small>
      <a href="https://x.com/ysknsid25" target="_blank" rel="noopener noreferrer" aria-label="連絡先の X を開く">𝕏</a>
    </footer>
  `);
}
