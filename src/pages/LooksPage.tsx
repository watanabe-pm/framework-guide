import { useState } from 'react'
import { looks, samplePurposes } from '@/data/samples'

export function LooksPage() {
  const [purposeId, setPurposeId] = useState(samplePurposes[0].id)
  const [lookId, setLookId] = useState(looks[0].id)
  // 一度開いた見た目は残しておき、切り替えても入力や検索の状態が消えないようにする
  const [opened, setOpened] = useState([lookId])
  const purpose = samplePurposes.find((p) => p.id === purposeId)!
  const look = looks.find((l) => l.id === lookId)!
  const url = (id: string) => `${import.meta.env.BASE_URL}samples/${purposeId}/${id}.html`

  const selectPurpose = (id: string) => {
    setPurposeId(id)
    setOpened([lookId])
  }
  const selectLook = (id: string) => {
    setLookId(id)
    if (!opened.includes(id)) setOpened([...opened, id])
  }

  return (
    <div className="space-y-4">
      <div className="max-w-3xl space-y-1">
        <h2 className="text-xl font-bold">同じ画面を切り替えて見比べる</h2>
        <p>文章、項目、動きは同じで、違うのは見た目を作るフレームワークだけです。</p>
      </div>

      <Switch label="作るもの" options={samplePurposes} value={purposeId} onChange={selectPurpose} />
      <Switch label="フレームワーク" options={looks} value={lookId} onChange={selectLook} />

      <div aria-live="polite" className="text-sm">
        <p>{purpose.description}</p>
        <p>{look.name}: {look.note}{look.detail}</p>
      </div>

      <div className="h-[80dvh] min-h-[32rem] overflow-hidden rounded-md bg-card ring-1 ring-input">
        {opened.map((id) => (
          <iframe
            key={`${purposeId}/${id}`} src={url(id)} title={`${purpose.name}の見本（${looks.find((l) => l.id === id)?.name}）`}
            className={`size-full ${id === lookId ? '' : 'hidden'}`}
          />
        ))}
      </div>
      <p className="text-sm">
        <a href={url(lookId)} target="_blank" rel="noreferrer" className="text-ring underline underline-offset-2">
          {purpose.name}の見本（{look.name}）を画面いっぱいに開く
        </a>
        <span className="block text-muted-foreground">店名、取引先、商品などはすべて架空です。入力した内容は保存も送信もされません。</span>
      </p>

      <section className="max-w-3xl space-y-2 border-t pt-6 text-sm">
        <h3 className="text-base font-bold">ほかの12種類が切り替えにない理由</h3>
        <ul className="list-disc space-y-1 pl-5">
          <li>React、Vue、Angular、Svelteは画面を動かす仕組みです。同じ見た目を作れるため、切り替えても違いが出ません。</li>
          <li>Next.js、Nuxt、SvelteKit、Astroの違いは、主にサイトの作り方や動き方です。</li>
          <li>Spring Boot、Laravel、Django、Expressは画面の裏側で動きます。</li>
        </ul>
        <p>見本は、条件をそろえるため、すべてReactの上で動かしています。</p>
      </section>
    </div>
  )
}

type SwitchProps = { label: string; options: { id: string; name: string }[]; value: string; onChange: (id: string) => void }

function Switch({ label, options, value, onChange }: SwitchProps) {
  return (
    <div role="group" aria-label={label} className="grid gap-x-4 gap-y-1 lg:grid-cols-[7rem_1fr] lg:items-center">
      <span className="text-sm font-bold">{label}</span>
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        {options.map((o) => (
          <button
            key={o.id} type="button" aria-pressed={o.id === value} onClick={() => onChange(o.id)}
            className="min-h-11 rounded-md bg-card px-3 font-bold ring-1 ring-input ring-inset hover:bg-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring aria-pressed:bg-primary aria-pressed:text-primary-foreground"
          >
            {o.name}
          </button>
        ))}
      </div>
    </div>
  )
}
