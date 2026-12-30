import type { Stack } from './types.ts'

// 組み合わせ例。「条件で探す」と「組み合わせ例」の両方で使う。
// 並び順に優劣の意味はない。内容は作成者の見解。
export const stacks: Stack[] = [
  // ---- 会社・店舗サイト ----
  {
    id: 'site-astro', purpose: 'site', title: '軽い案内サイト',
    frameworkIds: ['astro', 'tailwind'],
    languages: ['js'], login: ['no'], storage: ['no'], scales: ['small', 'medium'],
    reasons: ['会社案内や店舗情報のように、見せる内容が中心のサイトに向く', '完成したページを置くだけで公開でき、サーバーの管理が要らない'],
    cautions: ['ログインや会員向けの機能が必要になると、構成の見直しが要る', '更新する人がコードを触れない場合は、別に更新用の管理画面が必要'],
    alsoNeeded: ['お問い合わせを受け付けるなら、外部のフォームサービス', 'ファイルを置く公開先'],
  },
  {
    id: 'site-next', purpose: 'site', title: '機能を増やしていくサイト',
    frameworkIds: ['nextjs', 'react', 'shadcn', 'tailwind'],
    languages: ['js'], login: ['yes', 'no'], storage: ['yes', 'no'], scales: ['medium', 'large'],
    reasons: ['案内ページから始めて、予約や会員ページを後から足しやすい', '画面とサーバー側の処理を同じ言語で書ける'],
    cautions: ['数ページの案内だけなら、覚えることも保守の手間も過剰になりやすい', 'ログインの仕組みは自分で選んで組み込む'],
    alsoNeeded: ['ログインを付けるなら認証サービスか認証用ライブラリ', 'データを保存するならデータベース'],
  },
  {
    id: 'site-laravel', purpose: 'site', title: 'お知らせやお問い合わせを管理するサイト',
    frameworkIds: ['bootstrap', 'laravel'],
    languages: ['php'], login: ['yes', 'no'], storage: ['yes'], scales: ['small', 'medium'],
    reasons: ['お知らせの更新やお問い合わせの保存まで、PHPだけでまとめて作れる', '画面はBootstrapの部品を並べれば形になる'],
    cautions: ['PHPが動くサーバーとデータベースの管理が必要', '見た目がBootstrapらしくなりやすく、独自の印象を出すには調整が要る'],
    alsoNeeded: ['データベース', 'PHPが動くサーバー'],
  },

  // ---- 業務システム ----
  {
    id: 'business-react-spring', purpose: 'business', title: '画面とサーバーを分けた業務システム',
    frameworkIds: ['react', 'mui', 'spring-boot'],
    languages: ['js', 'java'], login: ['yes'], storage: ['yes'], scales: ['medium', 'large'],
    reasons: ['一覧、検索、入力が多い画面をMUIの部品で組み立てやすい', '画面側とサーバー側で担当を分けられる', '複雑な業務の決まりごとをJava側にまとめられる'],
    cautions: ['JavaScript・TypeScriptとJavaの両方が必要', '画面とサーバーの間のデータの約束事を決め、保つ手間がかかる', '小さな社内ツールには大がかり'],
    alsoNeeded: ['データベース', '画面用とサーバー用の実行環境', 'ページ切り替え用のライブラリ'],
  },
  {
    id: 'business-angular-spring', purpose: 'business', title: '作り方をそろえたい大きめの業務システム',
    frameworkIds: ['angular', 'spring-boot'],
    languages: ['js', 'java'], login: ['yes'], storage: ['yes'], scales: ['medium', 'large'],
    reasons: ['Angularは画面づくりの機能がひとそろい入っており、人による作り方の差が出にくい', '長く保守する、担当者が入れ替わる開発に合わせやすい'],
    cautions: ['どちらも覚えることが多く、立ち上がりに時間がかかる', '画面の部品とデザインは別に選ぶ必要がある'],
    alsoNeeded: ['データベース', 'Angular向けの部品集(対象16種類の外)'],
  },
  {
    id: 'business-spring-bootstrap', purpose: 'business', title: 'Javaだけで作る社内システム',
    frameworkIds: ['bootstrap', 'spring-boot'],
    languages: ['java'], login: ['yes', 'no'], storage: ['yes'], scales: ['small', 'medium'],
    reasons: ['画面もJava側で作るので、必要な言語がJavaだけで済む', '登録、一覧、編集が中心の画面なら十分にまかなえる'],
    cautions: ['ドラッグ操作や即時の再計算など、動きの多い画面には向かない', '後から画面だけを作り替えるのは手間がかかる'],
    alsoNeeded: ['データベース', '画面のひな型を扱う仕組み(Thymeleafなど)'],
  },
  {
    id: 'business-django', purpose: 'business', title: '管理画面を早く用意する社内システム',
    frameworkIds: ['bootstrap', 'django'],
    languages: ['python'], login: ['yes', 'no'], storage: ['yes'], scales: ['small', 'medium'],
    reasons: ['Djangoにはデータを登録・編集する管理画面が最初から付いている', '集計やデータ処理もPythonで続けて書ける'],
    cautions: ['付属の管理画面は担当者向けで、一般の利用者向けの画面は別に作る', '動きの多い画面には、画面の土台を足す必要がある'],
    alsoNeeded: ['データベース', 'Pythonが動くサーバー'],
  },
  {
    id: 'business-react-express', purpose: 'business', title: 'JavaScriptだけで作る社内ツール',
    frameworkIds: ['react', 'mui', 'express'],
    languages: ['js'], login: ['yes', 'no'], storage: ['yes', 'no'], scales: ['small', 'medium'],
    reasons: ['画面とサーバー側を同じ言語で書ける', 'Expressは小さく始めて、必要な機能だけを足せる'],
    cautions: ['ログイン、入力の検査、フォルダの分け方などを自分で決める必要がある', '決まりを作らないまま大きくすると、書き方がばらつきやすい'],
    alsoNeeded: ['データを保存するならデータベース', 'ログインを付けるなら認証用ライブラリ', 'ページ切り替え用のライブラリ'],
  },

  // ---- ECサイト ----
  {
    id: 'ec-next', purpose: 'ec', title: '見せ方にこだわるECサイト',
    frameworkIds: ['nextjs', 'react', 'shadcn', 'tailwind'],
    languages: ['js'], login: ['yes', 'no'], storage: ['yes', 'no'], scales: ['medium', 'large'],
    reasons: ['検索から来てほしい商品ページと、動きのあるカート画面を1つにまとめられる', '商品や注文の管理を外部のECサービスに任せ、画面だけを自作できる'],
    cautions: ['在庫、注文、返品まで自作すると作業が大きく膨らむ', 'カード情報は自分で扱わず、決済サービスに任せる'],
    alsoNeeded: ['決済サービス', '商品・注文を管理するECサービスかデータベース'],
  },
  {
    id: 'ec-laravel-vue', purpose: 'ec', title: '注文の処理まで自作するECサイト',
    frameworkIds: ['vue', 'tailwind', 'laravel'],
    languages: ['js', 'php'], login: ['yes', 'no'], storage: ['yes'], scales: ['small', 'medium'],
    reasons: ['会員、注文、メール送信などサーバー側の機能がLaravelにそろっている', '独自の割引や受注の流れを組み込みやすい'],
    cautions: ['PHPとJavaScript・TypeScriptの両方が必要', '決済や個人情報を扱うため、安全対策と更新を続ける必要がある'],
    alsoNeeded: ['決済サービス', 'データベース', 'PHPが動くサーバー'],
  },
  {
    id: 'ec-nuxt', purpose: 'ec', title: '小さく始めるECサイト',
    frameworkIds: ['nuxt', 'vue', 'tailwind'],
    languages: ['js'], login: ['yes', 'no'], storage: ['yes', 'no'], scales: ['small', 'medium'],
    reasons: ['HTMLに近い書き方のVueで、商品ページとカートを作れる', '外部のECサービスとつなげば、サーバー側の自作を減らせる'],
    cautions: ['外部のECサービスの費用と機能の制限を先に確かめる必要がある', '在庫や注文を自作するなら、サーバー側の設計が別に必要'],
    alsoNeeded: ['決済サービス', '商品・注文を管理するECサービスかデータベース'],
  },

  // ---- ブログ・記事サイト ----
  {
    id: 'blog-astro', purpose: 'blog', title: 'ファイルで記事を書くブログ',
    frameworkIds: ['astro', 'tailwind'],
    languages: ['js'], login: ['no'], storage: ['no'], scales: ['small', 'medium'],
    reasons: ['記事をMarkdownのファイルで管理でき、データベースが要らない', '読むことが中心のページを軽く保ちやすい'],
    cautions: ['コメント欄や会員限定の記事には、外部サービスなどの追加が必要', 'ブラウザの管理画面から投稿したい場合は、別に仕組みが必要'],
    alsoNeeded: ['ファイルを置く公開先'],
  },
  {
    id: 'blog-sveltekit', purpose: 'blog', title: '動きのある記事サイト',
    frameworkIds: ['sveltekit', 'svelte', 'tailwind'],
    languages: ['js'], login: ['yes', 'no'], storage: ['yes', 'no'], scales: ['small', 'medium'],
    reasons: ['記事の中に、操作できる図や絞り込みなどを短い記述で入れられる', '後から投稿機能やログインを足せる'],
    cautions: ['ReactやVueに比べ、質問サイトの蓄積が少ない', '記事を管理する仕組みは自分で用意する'],
    alsoNeeded: ['データを保存するならデータベース', 'ログインを付けるなら認証用ライブラリ'],
  },
  {
    id: 'blog-django', purpose: 'blog', title: '複数人で投稿する記事サイト',
    frameworkIds: ['bootstrap', 'django'],
    languages: ['python'], login: ['yes', 'no'], storage: ['yes'], scales: ['small', 'medium'],
    reasons: ['付属の管理画面から、ブラウザで記事を投稿・編集できる', '投稿者ごとの権限を分けられる'],
    cautions: ['1人で書くだけのブログには、サーバーとデータベースの管理が重い', 'アクセスが増えたときの備えを自分で考える必要がある'],
    alsoNeeded: ['データベース', 'Pythonが動くサーバー', '画像の保存先'],
  },
]
