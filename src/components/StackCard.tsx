import { Card } from '@/components/ui/card'
import { nameOf, purposes, scales } from '@/data/labels'
import type { Stack } from '@/data/types'
import { languageText } from '@/lib/lookup'
import { StackDiagram } from './StackDiagram'

const support = (values: Stack['login']) =>
  values.length === 2 ? 'あり・なしどちらも' : values[0] === 'yes' ? 'ありの場合' : 'なしの場合'

export function StackCard({ stack, showPurpose = false }: { stack: Stack; showPurpose?: boolean }) {
  const facts = [
    ['必要な言語', languageText(stack.languages)],
    ['ログイン', support(stack.login)],
    ['データ保存', support(stack.storage)],
    ['規模', stack.scales.map((s) => nameOf(scales, s)).join('・')],
  ]
  return (
    <Card className="block space-y-4 rounded-md p-4 sm:p-6">
      <div>
        {showPurpose && <p className="text-xs text-muted-foreground">{nameOf(purposes, stack.purpose)}</p>}
        <h3 className="text-lg font-bold">{stack.title}</h3>
      </div>
      <div className="grid gap-x-8 gap-y-4 md:grid-cols-2">
        <StackDiagram stack={stack} />
        <dl className="grid grid-cols-[6rem_1fr] content-start gap-y-1.5 text-sm">
          {facts.map(([k, v]) => (
            <div key={k} className="contents">
              <dt className="text-muted-foreground">{k}</dt>
              <dd>{v}</dd>
            </div>
          ))}
        </dl>
        <Points title="合う理由" items={stack.reasons} />
        <Points title="注意点" items={stack.cautions} />
      </div>
      {stack.alsoNeeded.length > 0 && (
        <p className="border-t pt-3 text-sm">
          <span className="text-muted-foreground">別途必要なもの: </span>
          {stack.alsoNeeded.join('、')}
        </p>
      )}
    </Card>
  )
}

function Points({ title, items }: { title: string; items: string[] }) {
  return (
    <div>
      <h4 className="mb-1 text-sm font-bold">{title}</h4>
      <ul className="list-disc space-y-1 pl-5 text-sm marker:text-muted-foreground">
        {items.map((x) => <li key={x}>{x}</li>)}
      </ul>
    </div>
  )
}
