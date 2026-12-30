import { sources } from '@/data/sources'

export function SourcesPage() {
  return (
    <div className="max-w-4xl space-y-8">
      <section className="space-y-2">
        <h2 className="text-xl font-bold">情報の扱い</h2>
        <ul className="list-disc space-y-1 pl-5">
          <li>最新版、利用状況、日本語の文書、質問の件数、必要な実行環境、組み合わせのルールは、下の出典で確認しました。</li>
          <li>確認できなかった項目は「不明」とし、推定では埋めていません。</li>
          <li>得意・不向き、学びやすさ、組み合わせの理由と注意点は、作成者の見解です。</li>
          <li>数値は確認日のもので、その後変わります。npmの取得数は2026年12月22日〜28日の1週間分です。</li>
          <li>npm、PyPI、Packagistは集計の方法と期間が違うため、互いに比べられません。</li>
        </ul>
      </section>
      <section className="space-y-3">
        <h2 className="text-xl font-bold">出典（{sources.length}件）</h2>
        <ul className="divide-y rounded-md bg-card ring-1 ring-foreground/10">
          {sources.map((s) => (
            <li key={s.id} className="flex flex-col gap-x-6 px-4 py-3 text-sm sm:flex-row sm:justify-between">
              <span className="min-w-0">
                {s.title}
                <a href={s.url} target="_blank" rel="noreferrer" className="block break-all text-ring underline underline-offset-2">{s.url}</a>
              </span>
              <span className="shrink-0 text-muted-foreground">確認日 {s.checkedAt}</span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}
