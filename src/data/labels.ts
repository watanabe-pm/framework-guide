import type { Language, Purpose, Role, Scale, YesNo } from './types.ts'

export const roles: { id: Role; name: string; side: '画面側' | 'サーバー側'; description: string }[] = [
  { id: 'skeleton', name: '骨組み', side: '画面側', description: 'ページの切り替えや表示の仕方など、サイト全体の作りを受け持つ。多くは「画面の土台」を内側に含む。' },
  { id: 'base', name: '画面の土台', side: '画面側', description: 'ボタンを押すと表示が変わるような、動きのある画面を作る仕組み。' },
  { id: 'parts', name: '部品', side: '画面側', description: 'ボタン、入力欄、表など、出来合いの画面部品。特定の土台に合わせて作られている。' },
  { id: 'design', name: 'デザイン', side: '画面側', description: '色、余白、文字などの見た目を整える仕組み。' },
  { id: 'server', name: 'サーバー側', side: 'サーバー側', description: 'ログイン、データの保存、業務上の計算など、利用者の画面の外で動く処理を受け持つ。' },
]

export const purposes: { id: Purpose; name: string }[] = [
  { id: 'site', name: '会社・店舗サイト' },
  { id: 'business', name: '業務システム' },
  { id: 'ec', name: 'ECサイト' },
  { id: 'blog', name: 'ブログ・記事サイト' },
]

export const languages: { id: Language; name: string }[] = [
  { id: 'js', name: 'JavaScript・TypeScript' },
  { id: 'java', name: 'Java' },
  { id: 'php', name: 'PHP' },
  { id: 'python', name: 'Python' },
]

export const yesNo: { id: YesNo; name: string }[] = [
  { id: 'yes', name: '要' },
  { id: 'no', name: '不要' },
]

export const scales: { id: Scale; name: string; hint: string }[] = [
  { id: 'small', name: '小', hint: '1人で数画面' },
  { id: 'medium', name: '中', hint: '数人で数十画面' },
  { id: 'large', name: '大', hint: '複数チームで長期運用' },
]

export const nameOf = <T extends string>(list: { id: T; name: string }[], id: T) =>
  list.find((x) => x.id === id)?.name ?? id
