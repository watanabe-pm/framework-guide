import type { FormEvent } from 'react'
import { useState } from 'react'

// 4つの見本で共通の内容と動き。ここをそろえることで、違いが見た目だけになる。

export const statuses = ['未対応', '対応中', '完了'] as const
export type Status = (typeof statuses)[number]
export type Order = { id: string; customer: string; date: string; amount: number; status: Status; urgent: boolean }

export const allStatuses = 'すべて'
export const columns = ['受注番号', '取引先', '受注日', '金額', '状態']
export const customerError = '取引先を入力してください'

const initialOrders: Order[] = [
  { id: 'NYA-1008', customer: '喫茶ゴロゴロのど', date: '2026-12-25', amount: 128000, status: '未対応', urgent: true },
  { id: 'NYA-1007', customer: 'しっぽ深煎り工業', date: '2026-12-24', amount: 540000, status: '対応中', urgent: false },
  { id: 'NYA-1006', customer: 'ひげぶくろ商会', date: '2026-12-22', amount: 36500, status: '対応中', urgent: false },
  { id: 'NYA-1005', customer: '喫茶ゴロゴロのど', date: '2026-12-18', amount: 82000, status: '完了', urgent: false },
  { id: 'NYA-1004', customer: '香箱すわり珈琲', date: '2026-12-15', amount: 219800, status: '完了', urgent: false },
  { id: 'NYA-1003', customer: 'しっぽ深煎り工業', date: '2026-12-11', amount: 1250000, status: '完了', urgent: true },
]

export const yen = (n: number) => `${n.toLocaleString('ja-JP')}円`

export function useOrders() {
  const [orders, setOrders] = useState(initialOrders)
  const [filter, setFilter] = useState({ keyword: '', status: allStatuses })
  const [filterKey, setFilterKey] = useState(0) // 変えると検索欄が初期状態に戻る
  const [dialogOpen, setDialogOpen] = useState(false)
  const [formKey, setFormKey] = useState(0) // 登録画面を開くたびに変え、前の入力を残さない
  const [error, setError] = useState('')
  const [message, setMessage] = useState('')

  const rows = orders.filter(
    (o) =>
      (o.customer.includes(filter.keyword) || o.id.includes(filter.keyword)) &&
      (filter.status === allStatuses || o.status === filter.status),
  )

  return {
    rows, filterKey, formKey, dialogOpen, error, message,
    search(e: FormEvent<HTMLFormElement>) {
      e.preventDefault()
      const data = new FormData(e.currentTarget)
      setFilter({ keyword: String(data.get('keyword') ?? '').trim(), status: String(data.get('status') ?? allStatuses) })
    },
    clear() {
      setFilter({ keyword: '', status: allStatuses })
      setFilterKey((k) => k + 1)
    },
    setDialogOpen(open: boolean) {
      setError('')
      if (open) {
        setMessage('')
        setFormKey((k) => k + 1)
      }
      setDialogOpen(open)
    },
    register(e: FormEvent<HTMLFormElement>) {
      e.preventDefault()
      const data = new FormData(e.currentTarget)
      const customer = String(data.get('customer') ?? '').trim()
      if (!customer) return setError(customerError)
      const id = `NYA-${1003 + orders.length}`
      setOrders([
        {
          id, customer,
          date: String(data.get('date') ?? ''),
          amount: Number(data.get('amount')) || 0,
          status: '未対応',
          urgent: data.get('urgent') !== null,
        },
        ...orders,
      ])
      setError('')
      setDialogOpen(false)
      setMessage(`${id}を登録しました（見本のため、保存はされません）`)
    },
  }
}
