import { SourceLinks } from '@/components/FactView'
import { frameworks } from '@/data/frameworks'
import { roles } from '@/data/labels'
import { relations } from '@/data/relations'
import type { Relation } from '@/data/types'
import { getFrameworks, roleBg } from '@/lib/lookup'

const kinds: { id: Relation['kind']; name: string }[] = [
  { id: 'includes', name: '内側に含む' },
  { id: 'requires', name: '先に必要' },
  { id: 'standalone', name: '単独で使える' },
  { id: 'optional', name: '必要なら足せる' },
  { id: 'caution', name: '組み合わせに注意' },
]

export function RolesPage() {
  return (
    <div className="space-y-12">
      <section className="space-y-4">
        <div className="max-w-3xl space-y-2">
          <h2 className="text-xl font-bold">5つの役割</h2>
          <p>
            フレームワークは、どれか1つを選ぶものではなく、役割の違うものを重ねて使います。すべての役割をそろえる必要はありません。
          </p>
        </div>
        <ul className="space-y-1.5">
          {roles.map((r) => (
            <li key={r.id} className="grid overflow-hidden rounded-md bg-card ring-1 ring-foreground/10 md:grid-cols-[11rem_1fr]">
              <div className={`px-4 py-3 text-white ${roleBg[r.id]}`}>
                <h3 className="font-bold">{r.name}</h3>
                {r.name !== r.side && <p className="text-xs">{r.side}</p>}
              </div>
              <div className="px-4 py-3">
                <p className="font-bold">
                  {frameworks.filter((f) => f.role === r.id).map((f) => f.name).join('、')}
                  {frameworks.filter((f) => f.alsoCovers?.includes(r.id)).map((f) => (
                    <span key={f.id} className="font-normal text-muted-foreground">（{f.name}も一部を受け持つ）</span>
                  ))}
                </p>
                <p className="text-sm">{r.description}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-bold">組み合わせのルール</h2>
        <dl className="divide-y rounded-md bg-card ring-1 ring-foreground/10">
          {kinds.map((k) => (
            <div key={k.id} className="grid gap-x-6 gap-y-5 p-4 md:grid-cols-[10rem_1fr]">
              <dt className="font-bold">{k.name}</dt>
              {relations.filter((r) => r.kind === k.id).map((r) => (
                <dd key={r.text} className="space-y-1.5 md:col-start-2">
                  <p>{r.text}<SourceLinks ids={r.sourceIds} /></p>
                  <p className="flex flex-wrap gap-1.5">
                    {getFrameworks(r.frameworkIds).map((f) => (
                      <span key={f.id} className={`rounded-sm px-2 py-0.5 text-xs text-white ${roleBg[f.role]}`}>{f.name}</span>
                    ))}
                  </p>
                </dd>
              ))}
            </div>
          ))}
        </dl>
      </section>
    </div>
  )
}
