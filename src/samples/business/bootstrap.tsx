import { Modal } from 'bootstrap'
import 'bootstrap/dist/css/bootstrap.min.css'
import { useEffect, useRef } from 'react'
import { createRoot } from 'react-dom/client'
import { allStatuses, columns, statuses, useOrders, yen } from './useOrders'

const badge = { 未対応: 'text-bg-danger', 対応中: 'text-bg-primary', 完了: 'text-bg-success' }

function App() {
  const o = useOrders()
  const modalRef = useRef<HTMLDivElement>(null)
  const { dialogOpen, setDialogOpen } = o

  // 開閉は Bootstrap 本体の JavaScript に任せ、閉じられたことだけを受け取る
  useEffect(() => {
    const modal = Modal.getOrCreateInstance(modalRef.current!)
    if (dialogOpen) modal.show()
    else modal.hide()
  }, [dialogOpen])
  useEffect(() => {
    const el = modalRef.current!
    const onHidden = () => {
      setDialogOpen(false)
    }
    el.addEventListener('hidden.bs.modal', onHidden)
    return () => el.removeEventListener('hidden.bs.modal', onHidden)
  })

  return (
    <>
      <header className="navbar bg-dark" data-bs-theme="dark">
        <div className="container-lg">
          <span className="navbar-brand">受注管理</span>
          <span className="navbar-text">店長 ミケ</span>
        </div>
      </header>
      <main className="container-lg py-3">
        <div className="d-flex justify-content-between align-items-center mb-3">
          <h1 className="h3 mb-0">受注一覧</h1>
          <button type="button" className="btn btn-primary" onClick={() => setDialogOpen(true)}>新規登録</button>
        </div>
        {o.message && <div className="alert alert-success" role="status">{o.message}</div>}
        <div className="card mb-3">
          <form key={o.filterKey} onSubmit={o.search} className="card-body row g-3 align-items-end">
            <div className="col-sm">
              <label htmlFor="keyword" className="form-label">取引先・受注番号</label>
              <input id="keyword" name="keyword" className="form-control" />
            </div>
            <div className="col-sm-3">
              <label htmlFor="status" className="form-label">状態</label>
              <select id="status" name="status" className="form-select" defaultValue={allStatuses}>
                {[allStatuses, ...statuses].map((s) => <option key={s}>{s}</option>)}
              </select>
            </div>
            <div className="col-sm-auto d-flex gap-2">
              <button type="submit" className="btn btn-primary">検索</button>
              <button type="button" className="btn btn-outline-secondary" onClick={o.clear}>クリア</button>
            </div>
          </form>
        </div>
        <p className="text-body-secondary mb-2">{o.rows.length}件</p>
        <div className="table-responsive">
          <table className="table table-striped table-hover align-middle text-nowrap">
            <thead>
              <tr>{columns.map((c) => <th key={c} scope="col" className={c === '金額' ? 'text-end' : ''}>{c}</th>)}</tr>
            </thead>
            <tbody>
              {o.rows.map((r) => (
                <tr key={r.id}>
                  <td>{r.id}</td>
                  <td>{r.customer}{r.urgent && <span className="badge text-bg-warning ms-2">至急</span>}</td>
                  <td>{r.date}</td>
                  <td className="text-end">{yen(r.amount)}</td>
                  <td><span className={`badge ${badge[r.status]}`}>{r.status}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </main>
      <div ref={modalRef} className="modal fade" tabIndex={-1} aria-labelledby="dialog-title">
        <div className="modal-dialog">
          <form key={o.formKey} className="modal-content" onSubmit={o.register} noValidate>
            <div className="modal-header">
              <h2 id="dialog-title" className="modal-title fs-5">受注の新規登録</h2>
              <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="閉じる" />
            </div>
            <div className="modal-body">
              <p>取引先は必ず入力してください。</p>
              <div className="mb-3">
                <label htmlFor="customer" className="form-label">取引先</label>
                <input id="customer" name="customer" className={`form-control ${o.error && 'is-invalid'}`} />
                <div className="invalid-feedback">{o.error}</div>
              </div>
              <div className="mb-3">
                <label htmlFor="date" className="form-label">受注日</label>
                <input id="date" name="date" type="date" className="form-control" defaultValue="2026-12-30" />
              </div>
              <div className="mb-3">
                <label htmlFor="amount" className="form-label">金額（円）</label>
                <input id="amount" name="amount" type="number" min={0} className="form-control" defaultValue={10000} />
              </div>
              <div className="form-check">
                <input id="urgent" name="urgent" type="checkbox" className="form-check-input" />
                <label htmlFor="urgent" className="form-check-label">至急</label>
              </div>
            </div>
            <div className="modal-footer">
              <button type="button" className="btn btn-secondary" data-bs-dismiss="modal">キャンセル</button>
              <button type="submit" className="btn btn-primary">登録</button>
            </div>
          </form>
        </div>
      </div>
    </>
  )
}

createRoot(document.getElementById('root')!).render(<App />)
