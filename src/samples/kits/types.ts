import type { FormEventHandler, ReactNode } from 'react'

/**
 * 見本ページが使う部品の約束事。
 * ページ(../pages)はこの部品だけで組み立て、フレームワークごとの違いは各 kit に閉じ込める。
 */
export type Kit = {
  Page: (p: { brand: string; links?: { label: string; href: string }[]; right?: ReactNode; children: ReactNode }) => ReactNode
  Hero: (p: { title: string; text: string; art: ReactNode; action?: ReactNode }) => ReactNode
  Section: (p: { id?: string; title: string; children: ReactNode }) => ReactNode
  /** 横に並べ、狭い画面では縦に積む */
  Grid: (p: { columns: 2 | 3; children: ReactNode }) => ReactNode
  Card: (p: { title: string; media?: ReactNode; children?: ReactNode; footer?: ReactNode }) => ReactNode
  Row: (p: { between?: boolean; children: ReactNode }) => ReactNode
  Text: (p: { muted?: boolean; strong?: boolean; children: ReactNode }) => ReactNode
  Button: (p: { type?: 'button' | 'submit'; secondary?: boolean; small?: boolean; label?: string; onClick?: () => void; children: ReactNode }) => ReactNode
  LinkButton: (p: { href: string; children: ReactNode }) => ReactNode
  Badge: (p: { children: ReactNode }) => ReactNode
  /** いくつかの中から1つを選ぶ切り替え */
  Choice: (p: { label: string; options: string[]; value: string; onChange: (v: string) => void }) => ReactNode
  Form: (p: { onSubmit: FormEventHandler<HTMLFormElement>; children: ReactNode }) => ReactNode
  Field: (p: { name: string; label: string; error?: string; multiline?: boolean }) => ReactNode
  Notice: (p: { children: ReactNode }) => ReactNode
  Rows: (p: { rows: [string, ReactNode][] }) => ReactNode
}
