import { useEffect, useState } from 'react'
import type { Conditions } from '@/lib/filter'
import { emptyConditions } from '@/lib/filter'
import { ComparePage } from '@/pages/ComparePage'
import { ExamplesPage } from '@/pages/ExamplesPage'
import { FinderPage } from '@/pages/FinderPage'
import { LooksPage } from '@/pages/LooksPage'
import { RolesPage } from '@/pages/RolesPage'
import { SourcesPage } from '@/pages/SourcesPage'

const pages = [
  { hash: '#/', name: '見た目を比べる' },
  { hash: '#/find', name: '条件で探す' },
  { hash: '#/compare', name: '比較表' },
  { hash: '#/examples', name: '組み合わせ例' },
  { hash: '#/roles', name: '役割と関係' },
  { hash: '#/sources', name: '出典' },
]

const currentHash = () => pages.find((p) => p.hash === window.location.hash)?.hash ?? '#/'

export default function App() {
  const [hash, setHash] = useState(currentHash)
  // ほかのページを見て戻っても条件が残るよう、ここで持つ
  const [conditions, setConditions] = useState<Conditions>(emptyConditions)

  useEffect(() => {
    const onChange = () => {
      setHash(currentHash())
      window.scrollTo(0, 0)
    }
    window.addEventListener('hashchange', onChange)
    return () => window.removeEventListener('hashchange', onChange)
  }, [])

  return (
    <div className="mx-auto max-w-6xl px-4 pb-16 sm:px-6">
      <header className="pt-6 sm:pt-10">
        <h1 className="text-2xl font-bold sm:text-3xl">フレームワーク選びの手引き</h1>
        <p className="mt-1 text-muted-foreground">見た目を見比べ、作るものに合うフレームワークの組み合わせを検討するページです。</p>
        <nav aria-label="ページの切り替え" className="mt-5 mb-8 flex flex-wrap gap-x-1 border-b sm:gap-x-3">
          {pages.map((p) => (
            <a
              key={p.hash} href={p.hash} aria-current={p.hash === hash ? 'page' : undefined}
              className="-mb-px border-b-[3px] border-transparent px-2 py-2.5 text-sm text-muted-foreground hover:text-foreground aria-[current=page]:border-primary aria-[current=page]:font-bold aria-[current=page]:text-foreground sm:text-base"
            >
              {p.name}
            </a>
          ))}
        </nav>
      </header>
      <main>
        {hash === '#/' && <LooksPage />}
        {hash === '#/find' && <FinderPage conditions={conditions} onChange={setConditions} />}
        {hash === '#/compare' && <ComparePage />}
        {hash === '#/examples' && <ExamplesPage />}
        {hash === '#/roles' && <RolesPage />}
        {hash === '#/sources' && <SourcesPage />}
      </main>
    </div>
  )
}
