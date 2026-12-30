import type { Fact, Framework } from './types.ts'

const ok = <T>(value: T, ...sourceIds: [string, ...string[]]): Fact<T> => ({ status: 'confirmed', value, sourceIds })
const unknown = (note?: string): Fact<never> => ({ status: 'unknown', note })

/** npm の週間ダウンロード数(2026-12-22〜28) */
const npmWeekly = (id: string, n: number) =>
  ok(`npm 週${n.toLocaleString('ja-JP')}回`, `${id}-downloads`)
const questions = (n: number) => ok(n, 'stackoverflow')
const noJapaneseDocs = unknown('公式の日本語版を確認できず')

export const frameworks: Framework[] = [
  // ---- 骨組み ----
  {
    id: 'nextjs', name: 'Next.js', role: 'skeleton', summary: 'Reactで作るサイト全体の骨組み',
    goodAt: ['検索で見つけてほしいページと、動きの多い画面が混ざるサイト', '画面とサーバー側の処理を1つにまとめたい開発'],
    notGoodAt: ['数ページだけの案内サイト', 'サーバー側に複雑な業務処理を集めたいシステム'],
    learning: { level: '難しめ', reason: 'Reactに加え、サーバーとブラウザのどちらで動く処理かを意識する必要がある' },
    languages: ['js'],
    runtime: ok('Node.js 20.9以上', 'next-install'),
    latestVersion: ok('16.5.3', 'nextjs-npm'),
    usage: { downloads: npmWeekly('nextjs', 98414066), stars: ok(144191, 'nextjs-github') },
    information: { japaneseDocs: noJapaneseDocs, questionCount: questions(41489) },
  },
  {
    id: 'nuxt', name: 'Nuxt', role: 'skeleton', summary: 'Vueで作るサイト全体の骨組み',
    goodAt: ['Vueで、検索に強いページと動きのある画面を両方作る', '決まった置き場所に沿って、設定を少なく始める'],
    notGoodAt: ['数ページだけの案内サイト', 'React用の部品を使いたい開発'],
    learning: { level: '標準', reason: 'Vueが分かれば入りやすいが、自動で行われることを覚える必要がある' },
    languages: ['js'],
    latestVersion: ok('4.7.1', 'nuxt-npm'),
    usage: { downloads: npmWeekly('nuxt', 3694871), stars: ok(61190, 'nuxt-github') },
    information: { japaneseDocs: noJapaneseDocs, questionCount: questions(12978) },
  },
  {
    id: 'sveltekit', name: 'SvelteKit', role: 'skeleton', summary: 'Svelteで作るサイト全体の骨組み',
    goodAt: ['少ない記述で、動きのあるサイトを作る', '小〜中規模のサイトを1つの仕組みで作る'],
    notGoodAt: ['出来合いの部品を多く使いたい開発', '経験者を多く集めたい開発'],
    learning: { level: '標準', reason: '記述は短いが、困ったときに参考にできる例が比較的少ない' },
    languages: ['js'],
    latestVersion: ok('3.7.0', 'sveltekit-npm'),
    usage: { downloads: npmWeekly('sveltekit', 5440471), stars: ok(20960, 'sveltekit-github') },
    information: { japaneseDocs: ok('日本語版サイトあり', 'kit-ja'), questionCount: questions(2999) },
  },
  {
    id: 'astro', name: 'Astro', role: 'skeleton', summary: '読むことが中心のサイト向けの骨組み',
    goodAt: ['会社案内、ブログ、説明書など、文章と画像が中心のサイト', '必要な場所だけに動きを付ける'],
    notGoodAt: ['ほぼ全画面が操作中心の業務システム', 'ログイン後の機能が多いサービス'],
    learning: { level: '易しめ', reason: 'HTMLに近い書き方で始められ、画面の土台を知らなくても使える' },
    languages: ['js'],
    latestVersion: ok('7.5.5', 'astro-npm'),
    usage: { downloads: npmWeekly('astro', 15273846), stars: ok(65023, 'astro-github') },
    information: { japaneseDocs: ok('公式文書に日本語版あり', 'astro-ja'), questionCount: questions(752) },
  },

  // ---- 画面の土台 ----
  {
    id: 'react', name: 'React', role: 'base', summary: '部品を組み合わせて画面を作る土台',
    goodAt: ['動きや状態の多い画面', '出来合いの部品やライブラリを幅広く選びたい開発'],
    notGoodAt: ['動きのほとんどないページ', '最初から全部そろった仕組みがほしい開発'],
    learning: { level: '標準', reason: '基本は小さいが、周辺の道具を自分で選ぶ必要がある' },
    languages: ['js'],
    latestVersion: ok('19.3.1', 'react-npm'),
    usage: { downloads: npmWeekly('react', 295045991), stars: ok(251713, 'react-github') },
    information: { japaneseDocs: ok('公式サイトに日本語版あり', 'react-ja', 'react-translations'), questionCount: questions(473715) },
  },
  {
    id: 'vue', name: 'Vue', role: 'base', summary: 'HTMLに近い書き方で画面を作る土台',
    goodAt: ['既存のページの一部に動きを足す', 'HTMLとCSSの経験を生かして画面を作る'],
    notGoodAt: ['React専用の部品を使いたい開発'],
    learning: { level: '易しめ', reason: 'HTMLの延長で書き始められ、1つのファイルに画面の要素がまとまる' },
    languages: ['js'],
    latestVersion: ok('3.5.48', 'vue-npm'),
    usage: { downloads: npmWeekly('vue', 26174890), stars: ok(55594, 'vue-github') },
    information: { japaneseDocs: ok('公式サイトに日本語版あり', 'vue-ja', 'vue-translations'), questionCount: questions(107901) },
  },
  {
    id: 'angular', name: 'Angular', role: 'base', summary: '必要な機能がひとそろい入った画面の土台',
    goodAt: ['大人数で長く保守する業務画面', '作り方をチームでそろえたい開発'],
    notGoodAt: ['小さなページや短期間の試作', '必要な道具だけを自由に選びたい開発'],
    learning: { level: '難しめ', reason: '独自の考え方が多く、TypeScriptの理解も前提になる' },
    languages: ['js'],
    latestVersion: ok('22.3.4', 'angular-npm'),
    usage: { downloads: npmWeekly('angular', 7564128), stars: ok(101652, 'angular-github') },
    information: { japaneseDocs: ok('日本語版サイトあり(公式サイトからリンク)', 'angular-ja', 'angular-overview'), questionCount: questions(306368) },
  },
  {
    id: 'svelte', name: 'Svelte', role: 'base', summary: '短い記述で画面を作る土台',
    goodAt: ['少ない記述で動きのある画面を作る', '軽さを大事にしたい小〜中規模の画面'],
    notGoodAt: ['出来合いの部品を多く使いたい開発', '経験者を多く集めたい開発'],
    learning: { level: '易しめ', reason: 'HTML、CSS、JavaScriptに近い書き方で、覚える決まりが少ない' },
    languages: ['js'],
    latestVersion: ok('5.63.1', 'svelte-npm'),
    usage: { downloads: npmWeekly('svelte', 11403559), stars: ok(90553, 'svelte-github') },
    information: { japaneseDocs: ok('日本語版サイトあり', 'svelte-ja'), questionCount: questions(6285) },
  },

  // ---- 部品 ----
  {
    id: 'shadcn', name: 'shadcn/ui', role: 'parts', summary: '部品のコードを自分の手元に取り込んで使う',
    goodAt: ['見た目や動きを自分で細かく変えたい画面', 'Tailwind CSSで統一したデザイン'],
    notGoodAt: ['部品の更新を任せきりにしたい開発', 'React以外の土台'],
    learning: { level: '標準', reason: '使うのは簡単だが、変えるにはReactとTailwind CSSの両方の知識が要る' },
    languages: ['js'],
    latestVersion: ok('4.24.1(導入用コマンドの版)', 'shadcn-npm'),
    usage: { downloads: npmWeekly('shadcn', 19629061), stars: ok(132023, 'shadcn-github') },
    information: { japaneseDocs: noJapaneseDocs, questionCount: questions(389) },
  },
  {
    id: 'mui', name: 'MUI', role: 'parts', summary: 'GoogleのMaterial Designに沿ったReact用の部品集',
    goodAt: ['表、入力欄、日付選択などが多い業務画面', 'デザイン担当がいない開発で見た目をそろえる'],
    notGoodAt: ['Material Designから大きく離れた見た目', 'React以外の土台'],
    learning: { level: '標準', reason: '並べるだけなら早いが、見た目の変更には独自の書き方を覚える必要がある' },
    languages: ['js'],
    latestVersion: ok('9.6.0', 'mui-npm'),
    usage: { downloads: npmWeekly('mui', 12006512), stars: ok(99615, 'mui-github') },
    information: { japaneseDocs: noJapaneseDocs, questionCount: questions(22603) },
  },

  // ---- デザイン ----
  {
    id: 'tailwind', name: 'Tailwind CSS', role: 'design', summary: '小さな指定を組み合わせて見た目を作る',
    goodAt: ['独自の見た目を、決まった余白や色の段階で整える', '画面の土台と組み合わせた開発'],
    notGoodAt: ['出来合いのボタンや表をすぐ並べたい場合', 'CSSを知らない人だけでの開発'],
    learning: { level: '標準', reason: 'CSSの知識が前提で、指定の名前に慣れる時間が要る' },
    languages: [],
    latestVersion: ok('4.3.5', 'tailwind-npm'),
    usage: { downloads: npmWeekly('tailwind', 200713689), stars: ok(99352, 'tailwind-github') },
    information: { japaneseDocs: noJapaneseDocs, questionCount: questions(10550) },
  },
  {
    id: 'bootstrap', name: 'Bootstrap', role: 'design', alsoCovers: ['parts'], summary: '見た目と基本の部品がまとまったもの',
    goodAt: ['管理画面や社内システムを早く形にする', 'サーバー側で画面を作る構成'],
    notGoodAt: ['ほかと違う独自の見た目', 'React、Vue、Angularで動く部品として使うこと'],
    learning: { level: '易しめ', reason: '見本を写して並べれば、CSSに詳しくなくても形になる' },
    languages: [],
    latestVersion: ok('5.3.9', 'bootstrap-npm'),
    usage: { downloads: npmWeekly('bootstrap', 6328903), stars: ok(175702, 'bootstrap-github') },
    information: { japaneseDocs: ok('有志による日本語訳あり(5.3)', 'bootstrap-ja', 'bootstrap-translations'), questionCount: questions(102653) },
  },

  // ---- サーバー側 ----
  {
    id: 'spring-boot', name: 'Spring Boot', role: 'server', summary: 'Javaでサーバー側を作る仕組み',
    goodAt: ['決まりごとの多い業務システム', '複数チームで長く保守するシステム'],
    notGoodAt: ['数画面だけの小さなツール', '動きのない案内サイト'],
    learning: { level: '難しめ', reason: 'Javaに加え、Spring独自の考え方と設定を理解する必要がある' },
    languages: ['java'],
    runtime: ok('Java 17以上', 'spring-requirements'),
    latestVersion: ok('4.2.1', 'spring-release'),
    usage: { downloads: unknown('公開された集計を確認できず'), stars: ok(82163, 'spring-boot-github') },
    information: { japaneseDocs: ok('公式とは別の日本語訳サイトあり', 'spring-ja'), questionCount: questions(150226) },
  },
  {
    id: 'laravel', name: 'Laravel', role: 'server', summary: 'PHPでサーバー側と画面を作る仕組み',
    goodAt: ['会員、投稿、注文などを扱うサイト', '必要な機能がそろった状態から早く作る'],
    notGoodAt: ['PHPを使えない環境', '動きのない案内サイト'],
    learning: { level: '標準', reason: '機能は多いが、決まった作り方に沿って進められる' },
    languages: ['php'],
    runtime: ok('PHP 8.3以上', 'laravel-deployment'),
    latestVersion: ok('13.50.0', 'laravel-release'),
    usage: { downloads: ok('Packagist 月34,574,265回', 'laravel-packagist'), stars: ok(35435, 'laravel-github') },
    information: { japaneseDocs: noJapaneseDocs, questionCount: questions(212320) },
  },
  {
    id: 'django', name: 'Django', role: 'server', summary: 'Pythonでサーバー側と画面を作る仕組み',
    goodAt: ['管理画面が必要なサイトや社内システム', '集計やデータ処理とつなげるシステム'],
    notGoodAt: ['画面の動きが中心のサービスを単独で作ること', '動きのない案内サイト'],
    learning: { level: '標準', reason: '最初に覚える決まりはあるが、日本語の公式文書と入門用の教材がある' },
    languages: ['python'],
    runtime: ok('Python 3.12〜3.15', 'django-faq'),
    latestVersion: ok('6.1.4', 'django-download'),
    usage: { downloads: ok('PyPI 週11,476,910回', 'django-pypistats'), stars: ok(90436, 'django-github') },
    information: { japaneseDocs: ok('公式文書に日本語版あり', 'django-ja'), questionCount: questions(311127) },
  },
  {
    id: 'express', name: 'Express', role: 'server', summary: 'JavaScriptでサーバー側を作る小さな仕組み',
    goodAt: ['小さなサーバー機能を早く用意する', '画面とサーバー側を同じ言語でそろえる'],
    notGoodAt: ['ログインや管理画面が最初から必要なシステム', '決まった作り方がほしい大人数の開発'],
    learning: { level: '易しめ', reason: '基本の機能が少なく始めやすいが、足りない部分は自分で選ぶ' },
    languages: ['js'],
    runtime: ok('Node.js 18以上', 'express-install'),
    latestVersion: ok('5.3.0', 'express-npm'),
    usage: { downloads: npmWeekly('express', 206259783), stars: ok(69961, 'express-github') },
    information: { japaneseDocs: ok('公式サイトに日本語版あり', 'express-ja'), questionCount: questions(94703) },
  },
]
