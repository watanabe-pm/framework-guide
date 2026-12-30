// 「見た目を比べる」の見本。
// 用途を増やすときは、samples/<用途>/ のHTMLと src/samples/pages/ のページを作り、ここに足す。

export const samplePurposes = [
  { id: 'business', name: '業務システム', description: '猫とコーヒーの問屋が使う、受注管理の画面です。' },
  { id: 'site', name: '店舗サイト', description: '看板猫のいる喫茶店、「喫茶のびのびしっぽ亭」の案内ページです。' },
  { id: 'ec', name: 'ECサイト', description: 'コーヒー豆の通販、「にゃんばい豆店」です。カートに入れて注文まで試せます。' },
  { id: 'blog', name: 'ブログ', description: '猫とコーヒーの日々をつづる「肉球ドリップ日記」です。記事を開いて読めます。' },
]

export const looks: { id: string; name: string; note: string; detail: string }[] = [
  {
    id: 'shadcn', name: 'shadcn/ui',
    note: '部品も色も初期設定のままです。白黒を基調に、線と余白で区切ります。',
    detail: '部品のコードが手元にあるので、色や形を後から自由に変えられます。',
  },
  {
    id: 'mui', name: 'MUI',
    note: '部品も色も初期設定のままです。青い帯、影の付いた面、動くラベルが特徴です。',
    detail: '入力欄を押すとラベルが上に動き、ボタンを押すと波紋が広がります。',
  },
  {
    id: 'tailwind', name: 'Tailwind CSS',
    note: '出来合いの部品がないため、これは作成者が組み立てた一例です。同じTailwind CSSでも、作る人によって見た目は大きく変わります。',
    detail: '色と余白は、最初から用意されている段階の中から選んでいます。',
  },
  {
    id: 'bootstrap', name: 'Bootstrap',
    note: '部品も色も初期設定のままです。はっきりした色のボタンと、しま模様の表が特徴です。',
    detail: 'ボタンや印には、役割ごとに決まった色が用意されています。',
  },
]
