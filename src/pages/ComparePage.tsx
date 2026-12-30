import type { ReactNode } from 'react'
import { FactView } from '@/components/FactView'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { frameworks } from '@/data/frameworks'
import { roles } from '@/data/labels'
import type { Framework } from '@/data/types'
import { languageText, roleBg } from '@/lib/lookup'

const List = ({ items }: { items: string[] }) => (
  <ul className="list-disc space-y-1 pl-5 marker:text-muted-foreground">
    {items.map((x) => <li key={x}>{x}</li>)}
  </ul>
)

const rows: { label: string; opinion?: boolean; render: (f: Framework) => ReactNode }[] = [
  { label: '得意なもの', opinion: true, render: (f) => <List items={f.goodAt} /> },
  { label: '不向きなもの', opinion: true, render: (f) => <List items={f.notGoodAt} /> },
  { label: '学びやすさ', opinion: true, render: (f) => <><strong>{f.learning.level}</strong><br />{f.learning.reason}</> },
  {
    label: '必要な言語',
    render: (f) => (
      <>
        {f.languages.length > 0 ? languageText(f.languages) : 'HTML・CSS（言語を問わない）'}
        {f.runtime && <><br /><FactView fact={f.runtime} /></>}
      </>
    ),
  },
  {
    label: '情報の多さ',
    render: (f) => (
      <>
        日本語の文書: <FactView fact={f.information.japaneseDocs} /><br />
        質問の件数: <FactView fact={f.information.questionCount} unit="件" />
      </>
    ),
  },
  { label: '最新版', render: (f) => <FactView fact={f.latestVersion} /> },
  {
    label: '利用状況',
    render: (f) => (
      <>
        取得数: <FactView fact={f.usage.downloads} /><br />
        GitHubのスター: <FactView fact={f.usage.stars} />
      </>
    ),
  },
]

const Opinion = () => <span className="block text-xs font-normal text-muted-foreground">作成者の見解</span>

export function ComparePage() {
  return (
    <div className="space-y-12">
      <div className="max-w-3xl space-y-2">
        <h2 className="text-xl font-bold">役割ごとの比較</h2>
        <p>役割の違うものは比べず、同じ役割の中だけで並べています。</p>
        <p className="text-sm text-muted-foreground">
          取得数は自動処理による取得も含み、利用者の数ではありません。質問の件数はStack Overflowに積み重なった合計で、古くからあるものほど多くなります。
        </p>
      </div>
      {roles.map((role) => {
        const items = frameworks.filter((f) => f.role === role.id)
        return (
          <section key={role.id} aria-labelledby={`role-${role.id}`} className="space-y-3">
            <div className="flex items-start gap-3">
              <span className={`mt-1 h-6 w-1.5 shrink-0 rounded-sm ${roleBg[role.id]}`} aria-hidden />
              <div>
                <h3 id={`role-${role.id}`} className="text-lg font-bold">{role.name}</h3>
                <p className="text-sm text-muted-foreground">{role.description}</p>
              </div>
            </div>

            {/* PC: 製品を横に並べた表 */}
            <div className="hidden rounded-md bg-card ring-1 ring-foreground/10 lg:block">
              <Table className="table-fixed whitespace-normal">
                <TableHeader>
                  <TableRow>
                    <TableHead className="w-32"><span className="sr-only">項目</span></TableHead>
                    {items.map((f) => (
                      <TableHead key={f.id} scope="col" className="h-auto p-4 align-top whitespace-normal">
                        <span className="text-base font-bold">{f.name}</span>
                        <span className="block text-sm font-normal text-muted-foreground">{f.summary}</span>
                      </TableHead>
                    ))}
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {rows.map((r) => (
                    <TableRow key={r.label}>
                      <TableHead scope="row" className="h-auto p-4 align-top whitespace-normal">{r.label}{r.opinion && <Opinion />}</TableHead>
                      {items.map((f) => (
                        <TableCell key={f.id} className="p-4 align-top whitespace-normal">{r.render(f)}</TableCell>
                      ))}
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>

            {/* スマートフォン: 1製品1枚 */}
            <div className="grid items-start gap-4 sm:grid-cols-2 lg:hidden">
              {items.map((f) => (
                <article key={f.id} className="min-w-0 rounded-md bg-card p-4 ring-1 ring-foreground/10">
                  <h4 className="text-lg font-bold">{f.name}</h4>
                  <p className="text-sm text-muted-foreground">{f.summary}</p>
                  <dl className="mt-3 space-y-3 text-sm">
                    {rows.map((r) => (
                      <div key={r.label}>
                        <dt className="font-bold">
                          {r.label}
                          {r.opinion && <span className="ml-2 text-xs font-normal text-muted-foreground">作成者の見解</span>}
                        </dt>
                        <dd>{r.render(f)}</dd>
                      </div>
                    ))}
                  </dl>
                </article>
              ))}
            </div>
          </section>
        )
      })}
    </div>
  )
}
