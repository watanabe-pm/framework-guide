import { useEffect, useRef } from 'react'
import { createRoot } from 'react-dom/client'
import '../tailwind.css'
import { allStatuses, columns, statuses, useOrders, yen } from './useOrders'

// Tailwind CSS には出来合いの部品がないため、見た目はすべてここで組み立てている
const primary = 'rounded-md bg-indigo-600 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-indigo-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600'
const secondary = 'rounded-md bg-white px-4 py-2 text-sm font-semibold text-gray-900 shadow-sm ring-1 ring-gray-300 ring-inset hover:bg-gray-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600'
const label = 'block text-sm font-medium text-gray-900'
const input = 'mt-1 block h-10 w-full rounded-md bg-white px-3 text-sm text-gray-900 ring-1 ring-gray-300 ring-inset focus:outline-2 focus:outline-indigo-600'
const pill = 'inline-block rounded-full px-2.5 py-0.5 text-xs font-medium'
const badge = { 未対応: 'bg-red-100 text-red-800', 対応中: 'bg-blue-100 text-blue-800', 完了: 'bg-green-100 text-green-800' }

function App() {
  const o = useOrders()
  const dialogRef = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const dialog = dialogRef.current!
    if (o.dialogOpen && !dialog.open) dialog.showModal()
    if (!o.dialogOpen && dialog.open) dialog.close()
  }, [o.dialogOpen])

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      <header className="flex items-center justify-between bg-white px-4 py-4 shadow-sm">
        <span className="font-bold text-indigo-600">受注管理</span>
        <span className="text-sm text-gray-600">店長 ミケ</span>
      </header>
      <main className="mx-auto max-w-5xl space-y-4 p-4">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold">受注一覧</h1>
          <button type="button" className={primary} onClick={() => o.setDialogOpen(true)}>新規登録</button>
        </div>
        {o.message && <p role="status" className="rounded-md bg-green-50 p-4 text-sm text-green-800">{o.message}</p>}
        <form key={o.filterKey} onSubmit={o.search} className="flex flex-col gap-4 rounded-lg bg-white p-4 shadow-sm sm:flex-row sm:items-end">
          <div className="sm:flex-1">
            <label htmlFor="keyword" className={label}>取引先・受注番号</label>
            <input id="keyword" name="keyword" className={input} />
          </div>
          <div className="sm:w-40">
            <label htmlFor="status" className={label}>状態</label>
            <select id="status" name="status" className={input} defaultValue={allStatuses}>
              {[allStatuses, ...statuses].map((s) => <option key={s}>{s}</option>)}
            </select>
          </div>
          <div className="flex gap-2">
            <button type="submit" className={primary}>検索</button>
            <button type="button" className={secondary} onClick={o.clear}>クリア</button>
          </div>
        </form>
        <p className="text-sm text-gray-600">{o.rows.length}件</p>
        <div className="overflow-x-auto rounded-lg bg-white shadow-sm">
          <table className="w-full text-left text-sm whitespace-nowrap">
            <thead className="bg-gray-100 text-gray-600">
              <tr>{columns.map((c) => <th key={c} scope="col" className={`px-4 py-3 font-semibold ${c === '金額' ? 'text-right' : ''}`}>{c}</th>)}</tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {o.rows.map((r) => (
                <tr key={r.id} className="hover:bg-gray-50">
                  <td className="px-4 py-3">{r.id}</td>
                  <td className="px-4 py-3">{r.customer}{r.urgent && <span className={`ml-2 bg-amber-100 text-amber-800 ${pill}`}>至急</span>}</td>
                  <td className="px-4 py-3">{r.date}</td>
                  <td className="px-4 py-3 text-right">{yen(r.amount)}</td>
                  <td className="px-4 py-3"><span className={`${pill} ${badge[r.status]}`}>{r.status}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </main>
      <dialog
        ref={dialogRef} aria-labelledby="dialog-title"
        onClose={() => o.setDialogOpen(false)}
        className="m-auto w-[calc(100%-2rem)] max-w-lg rounded-lg bg-white p-6 shadow-xl backdrop:bg-gray-900/50"
      >
        <form key={o.formKey} onSubmit={o.register} noValidate className="space-y-4">
          <div>
            <h2 id="dialog-title" className="text-lg font-bold">受注の新規登録</h2>
            <p className="text-sm text-gray-600">取引先は必ず入力してください。</p>
          </div>
          <div>
            <label htmlFor="customer" className={label}>取引先</label>
            <input id="customer" name="customer" aria-invalid={!!o.error} className={`${input} aria-invalid:ring-red-500`} />
            {o.error && <p className="mt-1 text-sm text-red-600">{o.error}</p>}
          </div>
          <div>
            <label htmlFor="date" className={label}>受注日</label>
            <input id="date" name="date" type="date" className={input} defaultValue="2026-12-30" />
          </div>
          <div>
            <label htmlFor="amount" className={label}>金額（円）</label>
            <input id="amount" name="amount" type="number" min={0} className={input} defaultValue={10000} />
          </div>
          <label className="flex items-center gap-2 text-sm">
            <input name="urgent" type="checkbox" className="size-4 accent-indigo-600" />至急
          </label>
          <div className="flex justify-end gap-2">
            <button type="button" className={secondary} onClick={() => o.setDialogOpen(false)}>キャンセル</button>
            <button type="submit" className={primary}>登録</button>
          </div>
        </form>
      </dialog>
    </div>
  )
}

createRoot(document.getElementById('root')!).render(<App />)
