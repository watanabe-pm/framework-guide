import type { Fact } from '@/data/types'
import { getSources } from '@/lib/lookup'

/** 事実を出典つきで表示する。確認できないものは「不明」と出す。 */
export function FactView<T extends string | number>({ fact, unit = '' }: { fact: Fact<T>; unit?: string }) {
  if (fact.status === 'unknown')
    return (
      <span>
        不明{fact.note && <span className="text-muted-foreground">（{fact.note}）</span>}
      </span>
    )
  const value = typeof fact.value === 'number' ? fact.value.toLocaleString('ja-JP') : fact.value
  return (
    <span>
      {value}{unit}
      <SourceLinks ids={fact.sourceIds} />
    </span>
  )
}

export function SourceLinks({ ids }: { ids: string[] }) {
  return getSources(ids).map((s) => (
    <a
      key={s.id} href={s.url} target="_blank" rel="noreferrer"
      title={`${s.title}（${s.checkedAt} 確認）`} aria-label={`出典: ${s.title}`}
      className="ml-1.5 inline-block text-xs whitespace-nowrap text-ring underline underline-offset-2"
    >
      出典
    </a>
  ))
}
