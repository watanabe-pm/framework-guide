import { ChevronDown } from 'lucide-react'
import { useRef, useState } from 'react'
import { StackCard } from '@/components/StackCard'
import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'
import { Label } from '@/components/ui/label'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { languages, nameOf, purposes, scales, yesNo } from '@/data/labels'
import { stacks } from '@/data/stacks'
import type { Conditions, Fix } from '@/lib/filter'
import { emptyConditions, explainNoMatch, findStacks } from '@/lib/filter'
import { languageText } from '@/lib/lookup'

type Props = { conditions: Conditions; onChange: (c: Conditions) => void }

export function FinderPage({ conditions: c, onChange }: Props) {
  const [open, setOpen] = useState(true) // スマートフォンでの条件欄の開閉
  const resultRef = useRef<HTMLHeadingElement>(null)
  const results = findStacks(stacks, c)
  const selected = describe(c)

  const showResults = () => {
    setOpen(false)
    requestAnimationFrame(() => {
      resultRef.current?.focus({ preventScroll: true })
      resultRef.current?.scrollIntoView()
    })
  }

  return (
    <div className="grid items-start gap-6 lg:grid-cols-[17rem_1fr] lg:gap-10">
      <section aria-label="条件" className="rounded-md bg-card ring-1 ring-foreground/10 lg:sticky lg:top-6 lg:max-h-[calc(100dvh-3rem)] lg:overflow-y-auto">
        <button
          type="button" aria-expanded={open} aria-controls="conditions" onClick={() => setOpen(!open)}
          className="flex w-full items-center justify-between gap-3 p-4 text-left lg:hidden"
        >
          <span>
            <span className="font-bold">条件</span>
            <span className="block text-sm text-muted-foreground">{selected || '指定なし'}</span>
          </span>
          <ChevronDown className={`size-5 shrink-0 ${open ? 'rotate-180' : ''}`} />
        </button>
        <div id="conditions" className={`${open ? '' : 'hidden'} space-y-5 p-4 pt-0 lg:block lg:pt-4`}>
          <Choice label="作るもの" options={purposes} value={c.purpose} onChange={(purpose) => onChange({ ...c, purpose })} />
          <fieldset>
            <legend className="mb-1 text-sm font-bold">使える言語（複数可）</legend>
            {languages.map((l) => (
              <Label key={l.id} className="flex min-h-9 items-center gap-2.5 font-normal">
                <Checkbox
                  checked={c.languages.includes(l.id)}
                  onCheckedChange={(on) =>
                    onChange({ ...c, languages: on ? [...c.languages, l.id] : c.languages.filter((x) => x !== l.id) })
                  }
                />
                {l.name}
              </Label>
            ))}
          </fieldset>
          <Choice label="ログイン" inline options={yesNo} value={c.login} onChange={(login) => onChange({ ...c, login })} />
          <Choice label="データ保存" inline options={yesNo} value={c.storage} onChange={(storage) => onChange({ ...c, storage })} />
          <Choice
            label="規模" options={scales.map((s) => ({ id: s.id, name: `${s.name}（${s.hint}）` }))}
            value={c.scale} onChange={(scale) => onChange({ ...c, scale })}
          />
          <div className="flex flex-wrap gap-2">
            <Button className="h-10 flex-1 lg:hidden" onClick={showResults}>結果を見る（{results.length}件）</Button>
            <Button variant="outline" className="h-10" disabled={!selected} onClick={() => onChange(emptyConditions)}>
              条件をすべて外す
            </Button>
          </div>
        </div>
      </section>

      <section aria-labelledby="result-title" className="min-w-0 space-y-4">
        <div>
          <h2 id="result-title" ref={resultRef} tabIndex={-1} aria-live="polite" className="text-xl font-bold outline-none">
            {results.length > 0 ? `候補の組み合わせ ${results.length}件` : '条件に合う候補がありません'}
          </h2>
          {results.length > 0 && (
            <p className="text-sm text-muted-foreground">並び順に優劣の意味はありません。合う理由と注意点は作成者の見解です。</p>
          )}
        </div>
        {results.length > 0
          ? results.map((s) => <StackCard key={s.id} stack={s} showPurpose />)
          : <NoMatch conditions={c} onApply={onChange} />}
      </section>
    </div>
  )
}

function describe(c: Conditions) {
  return [
    c.purpose && nameOf(purposes, c.purpose),
    ...c.languages.map((l) => nameOf(languages, l)),
    c.login && `ログイン${nameOf(yesNo, c.login)}`,
    c.storage && `データ保存${nameOf(yesNo, c.storage)}`,
    c.scale && `規模${nameOf(scales, c.scale)}`,
  ].filter(Boolean).join('、')
}

type ChoiceProps<T extends string> = {
  label: string
  options: { id: T; name: string }[]
  value: T | undefined
  onChange: (v: T | undefined) => void
  inline?: boolean
}

function Choice<T extends string>({ label, options, value, onChange, inline }: ChoiceProps<T>) {
  return (
    <fieldset>
      <legend className="mb-1 text-sm font-bold">{label}</legend>
      <RadioGroup
        aria-label={label} value={value ?? 'any'}
        onValueChange={(v) => onChange(options.find((o) => o.id === v)?.id)}
        className={inline ? 'flex flex-wrap gap-x-5 gap-y-0' : 'gap-0'}
      >
        {[{ id: 'any', name: '指定なし' }, ...options].map((o) => (
          <Label key={o.id} className="flex min-h-9 items-center gap-2.5 font-normal">
            <RadioGroupItem value={o.id} />
            {o.name}
          </Label>
        ))}
      </RadioGroup>
    </fieldset>
  )
}

function NoMatch({ conditions: c, onApply }: { conditions: Conditions; onApply: (c: Conditions) => void }) {
  const fixes = explainNoMatch(stacks, c)
  const single = fixes.every((f) => f.remove.length + (f.addLanguages.length > 0 ? 1 : 0) === 1)
  return (
    <div className="space-y-4 rounded-md bg-card p-4 ring-1 ring-foreground/10 sm:p-6">
      <p>
        今の条件: <strong>{describe(c)}</strong>
      </p>
      <p>
        {single
          ? '次の条件が原因です。どれか1つを変えると候補が出ます。'
          : '1つの条件を変えるだけでは候補が出ません。次の条件の組み合わせが原因です。'}
      </p>
      <ul className="divide-y border-y">
        {fixes.map((f) => (
          <li key={fixText(c, f)} className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 py-3">
            <span>
              {fixText(c, f)}と、<strong>{f.count}件</strong>
            </span>
            <Button variant="outline" className="h-10" onClick={() => onApply(f.next)}>この条件に変える</Button>
          </li>
        ))}
      </ul>
      <p className="text-sm text-muted-foreground">
        このページに用意した組み合わせの中での結果です。候補がなくても、作れないという意味ではありません。
      </p>
    </div>
  )
}

function fixText(c: Conditions, f: Fix) {
  const names = { purpose: purposes, login: yesNo, storage: yesNo, scale: scales } as const
  const titles = { purpose: '作るもの', login: 'ログイン', storage: 'データ保存', scale: '規模' } as const
  const removed = f.remove.map((k) => `「${titles[k]}: ${nameOf<string>([...names[k]], c[k] ?? '')}」`).join('と')
  const added = f.addLanguages.length > 0 ? `使える言語に${languageText(f.addLanguages)}を加える` : ''
  if (!removed) return added
  return added ? `${removed}を外し、${added}` : `${removed}を外す`
}
