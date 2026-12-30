# フレームワーク選びの手引き

見た目を見比べ、作るものに合うフレームワークの組み合わせを検討するためのページです。

**公開ページ：** https://watanabe-pm.github.io/framework-guide/

## 動かし方

Node.js 24 で確認しています。

```
npm install
npm run dev      # http://localhost:5173/framework-guide/
npm run check    # データの整合性と絞り込みの確認
npm run lint
npm run build
```

## 内容の直し方

内容は `src/data/` にまとまっています。直したら `npm run check` を実行してください。

| ファイル | 内容 |
|---|---|
| `frameworks.ts` | 16種類の説明、最新版、利用状況 |
| `stacks.ts` | 組み合わせ例(「条件で探す」と共用) |
| `relations.ts` | フレームワーク同士の関係 |
| `sources.ts` | 出典のURLと確認日 |
| `samples.ts` | 「見た目を比べる」の見本の一覧と説明 |
| `labels.ts` | 役割、用途、言語、規模の表示名 |

- 事実は `ok(値, 出典のid)`、確認できないものは `unknown()` と書きます。`unknown()` は画面で「不明」になります。

## 見た目の見本

4用途(業務システム、店舗サイト、ECサイト、ブログ) × 4種類(shadcn/ui、MUI、Tailwind CSS、Bootstrap)の16ページです。
CSSが混ざらないよう、`samples/` のHTMLから1つずつ独立したページとして開きます。

- `src/samples/pages/`: 店舗サイト、ECサイト、ブログの内容と動き(4種類で共通)
- `src/samples/kits/`: 上のページで使う部品を、フレームワークごとに書いたもの
- `src/samples/business/`: 業務システム。内容と動きは `useOrders.ts` で共通

店名、取引先、商品などはすべて架空です。

## 公開

`main` に反映すると、`.github/workflows/deploy.yml` が確認と変換を行い、GitHub Pagesに公開します。
初回だけ、GitHubのリポジトリの Settings → Pages で、Source を「GitHub Actions」にします。

リポジトリ名を変えるときは、`vite.config.ts` の `repositoryName` も合わせて変えます。
