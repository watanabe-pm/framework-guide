import { StackCard } from '@/components/StackCard'
import { purposes } from '@/data/labels'
import { stacks } from '@/data/stacks'

export function ExamplesPage() {
  return (
    <div className="space-y-12">
      <div className="max-w-3xl space-y-2">
        <h2 className="text-xl font-bold">用途別の組み合わせ例</h2>
        <p>代表的な組み合わせです。並び順に優劣の意味はなく、内容は作成者の見解です。</p>
      </div>
      {purposes.map((p) => (
        <section key={p.id} aria-labelledby={`purpose-${p.id}`} className="space-y-4">
          <h2 id={`purpose-${p.id}`} className="border-b-2 border-primary pb-1 text-lg font-bold">{p.name}</h2>
          {stacks.filter((s) => s.purpose === p.id).map((s) => <StackCard key={s.id} stack={s} />)}
        </section>
      ))}
    </div>
  )
}
