import { createRoot } from 'react-dom/client'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Checkbox } from '@/components/ui/checkbox'
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Field, FieldError, FieldGroup, FieldLabel } from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import '../shadcn.css'
import { allStatuses, columns, statuses, useOrders, yen } from './useOrders'

const badge = { 未対応: 'destructive', 対応中: 'secondary', 完了: 'outline' } as const

function App() {
  const o = useOrders()
  return (
    <>
      <header className="flex items-center justify-between border-b px-4 py-3">
        <span className="font-semibold">受注管理</span>
        <span className="text-sm text-muted-foreground">店長 ミケ</span>
      </header>
      <main className="mx-auto max-w-5xl space-y-4 p-4">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-semibold">受注一覧</h1>
          <Button onClick={() => o.setDialogOpen(true)}>新規登録</Button>
        </div>
        {o.message && <Alert><AlertDescription>{o.message}</AlertDescription></Alert>}
        <Card>
          <CardContent>
            <form key={o.filterKey} onSubmit={o.search} className="flex flex-col gap-4 sm:flex-row sm:items-end">
              <Field className="sm:flex-1">
                <FieldLabel htmlFor="keyword">取引先・受注番号</FieldLabel>
                <Input id="keyword" name="keyword" />
              </Field>
              <Field className="sm:w-40">
                <FieldLabel htmlFor="status">状態</FieldLabel>
                <Select name="status" defaultValue={allStatuses}>
                  <SelectTrigger id="status"><SelectValue /></SelectTrigger>
                  <SelectContent>
                    {[allStatuses, ...statuses].map((s) => <SelectItem key={s} value={s}>{s}</SelectItem>)}
                  </SelectContent>
                </Select>
              </Field>
              <div className="flex gap-2">
                <Button type="submit">検索</Button>
                <Button type="button" variant="outline" onClick={o.clear}>クリア</Button>
              </div>
            </form>
          </CardContent>
        </Card>
        <p className="text-sm text-muted-foreground">{o.rows.length}件</p>
        <Table>
          <TableHeader>
            <TableRow>
              {columns.map((c) => <TableHead key={c} className={c === '金額' ? 'text-right' : ''}>{c}</TableHead>)}
            </TableRow>
          </TableHeader>
          <TableBody>
            {o.rows.map((r) => (
              <TableRow key={r.id}>
                <TableCell>{r.id}</TableCell>
                <TableCell>{r.customer}{r.urgent && <Badge className="ml-2">至急</Badge>}</TableCell>
                <TableCell>{r.date}</TableCell>
                <TableCell className="text-right">{yen(r.amount)}</TableCell>
                <TableCell><Badge variant={badge[r.status]}>{r.status}</Badge></TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </main>
      <Dialog open={o.dialogOpen} onOpenChange={o.setDialogOpen}>
        <DialogContent>
          <form onSubmit={o.register} noValidate className="grid gap-4">
            <DialogHeader>
              <DialogTitle>受注の新規登録</DialogTitle>
              <DialogDescription>取引先は必ず入力してください。</DialogDescription>
            </DialogHeader>
            <FieldGroup>
              <Field data-invalid={!!o.error}>
                <FieldLabel htmlFor="customer">取引先</FieldLabel>
                <Input id="customer" name="customer" aria-invalid={!!o.error} />
                {o.error && <FieldError>{o.error}</FieldError>}
              </Field>
              <Field>
                <FieldLabel htmlFor="date">受注日</FieldLabel>
                <Input id="date" name="date" type="date" defaultValue="2026-12-30" />
              </Field>
              <Field>
                <FieldLabel htmlFor="amount">金額（円）</FieldLabel>
                <Input id="amount" name="amount" type="number" min={0} defaultValue={10000} />
              </Field>
              <Field orientation="horizontal">
                <Checkbox id="urgent" name="urgent" />
                <FieldLabel htmlFor="urgent">至急</FieldLabel>
              </Field>
            </FieldGroup>
            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => o.setDialogOpen(false)}>キャンセル</Button>
              <Button type="submit">登録</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </>
  )
}

createRoot(document.getElementById('root')!).render(<App />)
