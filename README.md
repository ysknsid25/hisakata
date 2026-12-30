# hisakata

## 含まれるもの

- Next.js・React・Tailwind CSS（ランタイムは Node.js）
- Hono（`app/_lib/backend/`。`route.ts` は handler を渡すだけ）
- Valibot（`alchemy/` の中だけで使う、Alchemist パターン）
- ESLint（`eslint.config.js` と自作ルール `eslint/rules/`）
- Vitest（Unit・Emulator・Storybook、カバレッジの下限 95%）
- Playwright（本番の実装とモック `mock/` に同じシナリオを流す）
- Storybook（アクセシビリティの検査つき）

`eslint.config.js`・`vitest.config.ts`・`playwright.config.ts` はどのリポジトリでも同じものを使います。リポジトリごとの違いは `project.config.ts` に書きます。CI の設定は含みません。

## 各種ドキュメント

- [開発の方針](./AGENTS.md)
- [ADR](./docs/ADR/)
- `docs/deploy.md`：デプロイ（初期化で作られます）
- `docs/auth.md`：ログインの設定（ログインを作った場合）

## セットアップ

Node.js・npm・sfw などのバージョンは [mise](https://mise.jdx.dev/) で `mise.toml` に固定しています。

```sh
brew install mise
echo 'eval "$(mise activate zsh)"' >> ~/.zshrc   # シェルを再起動する

mise trust
mise install
sfw npm install
npx playwright install chromium
```

`mise.toml` の Node.js と npm を上げた場合は、`package.json` の `engines` も同じ版にそろえてください。

## コマンド

| コマンド | 内容 |
| --- | --- |
| `npm run dev` | 開発サーバーを起動する。ログインありの構成では Auth Emulator も起動する（管理画面は http://127.0.0.1:4000） |
| `npm run build` / `npm run start` | 本番ビルドと、その起動 |
| `npm run lint` / `npm run lint:fix` | lint とフォーマット |
| `npm run typecheck` | 型チェック |
| `npm test` / `npm run test:coverage` | テストと、カバレッジ |
| `npm run test:e2e` / `npm run test:e2e:mock` | e2e を、実装とモックに対して実行する |
| `npm run storybook` / `npm run build-storybook` | Storybook |
| `npm run ci:audit` | sfw 経由でインストールし、署名を検証する |

## 公開の制限

`proxy.ts` は、次の環境変数で公開を制限します。

| 環境変数 | 内容 |
| --- | --- |
| `BASIC_AUTH_CREDENTIALS` | `ID:パスワード`。あるあいだは、Basic 認証を求める（secret に登録する） |
| `RESTRICTED_PATHS` | 移動させるパス（カンマ区切り）。`/` にすると、移動先のほかはすべて移す |
| `RESTRICTION_REDIRECT_TO` | 移動先のパス |
