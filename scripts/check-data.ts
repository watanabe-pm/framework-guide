// データの整合性と絞り込みの動きを確かめる。 npm run check
import assert from 'node:assert/strict'
import { existsSync } from 'node:fs'
import { frameworks } from '../src/data/frameworks.ts'
import { purposes, roles } from '../src/data/labels.ts'
import { relations } from '../src/data/relations.ts'
import { looks, samplePurposes } from '../src/data/samples.ts'
import { sources } from '../src/data/sources.ts'
import { stacks } from '../src/data/stacks.ts'
import type { Conditions } from '../src/lib/filter.ts'
import { explainNoMatch, findStacks } from '../src/lib/filter.ts'

const unique = (ids: string[], what: string) => assert.equal(new Set(ids).size, ids.length, `${what} の id が重複`)
unique(frameworks.map((f) => f.id), 'frameworks')
unique(stacks.map((s) => s.id), 'stacks')
unique(sources.map((s) => s.id), 'sources')

const fw = new Map(frameworks.map((f) => [f.id, f]))
const src = new Set(sources.map((s) => s.id))
const used = new Set<string>()
const checkSources = (ids: string[], where: string) => {
  for (const id of ids) {
    assert(src.has(id), `${where}: 出典 ${id} がない`)
    used.add(id)
  }
}

assert.equal(frameworks.length, 16)
for (const r of roles) assert(frameworks.some((f) => f.role === r.id), `${r.name} が空`)
for (const f of frameworks) {
  for (const x of [f.runtime, f.latestVersion, f.usage.downloads, f.usage.stars, f.information.japaneseDocs, f.information.questionCount])
    if (x?.status === 'confirmed') checkSources(x.sourceIds, f.id)
  assert(stacks.some((s) => s.frameworkIds.includes(f.id)), `${f.id} が組み合わせ例に出てこない`)
}
for (const r of relations) {
  checkSources(r.sourceIds, r.text)
  for (const id of r.frameworkIds) assert(fw.has(id), `relations: ${id} がない`)
}
for (const id of src) assert(used.has(id), `出典 ${id} が使われていない`)
for (const s of sources) assert.match(s.checkedAt, /^\d{4}-\d{2}-\d{2}$/)

for (const s of stacks) {
  for (const id of s.frameworkIds) {
    const f = fw.get(id)
    assert(f, `${s.id}: ${id} がない`)
    for (const l of f.languages) assert(s.languages.includes(l), `${s.id}: ${f.name} に必要な言語 ${l} がない`)
  }
  // 「含む」「前提」の相手が組み合わせに入っているか
  for (const r of relations.filter((x) => x.kind === 'includes' || x.kind === 'requires')) {
    const [owner, ...needs] = r.frameworkIds
    if (s.frameworkIds.includes(owner)) for (const n of needs) assert(s.frameworkIds.includes(n), `${s.id}: ${owner} に必要な ${n} がない`)
  }
  assert(s.reasons.length && s.cautions.length && s.login.length && s.storage.length && s.scales.length, `${s.id}: 空の項目がある`)
}
for (const p of purposes) assert(stacks.filter((s) => s.purpose === p.id).length >= 2, `${p.name} の例が2件未満`)
assert(stacks.some((s) => s.purpose === 'business' && s.frameworkIds.includes('spring-boot')))

for (const p of samplePurposes)
  for (const l of looks) assert(existsSync(`samples/${p.id}/${l.id}.html`), `見本 ${p.id}/${l.id}.html がない`)

// ---- 絞り込み ----
const ids = (c: Conditions) => findStacks(stacks, c).map((s) => s.id)
assert.equal(ids({ languages: [] }).length, stacks.length)
assert.deepEqual(ids({ purpose: 'business', languages: ['java'] }), ['business-spring-bootstrap'])
assert(ids({ purpose: 'business', languages: ['java', 'js'] }).includes('business-react-spring'))

// すべての条件の組で、0件なら必ず直し方が出て、示した件数が実際と一致する
const opt = <T>(...xs: T[]) => [undefined, ...xs]
const langs = ['js', 'java', 'php', 'python'] as const
let total = 0, empty = 0
for (const purpose of opt('site', 'business', 'ec', 'blog') as Conditions['purpose'][])
  for (const login of opt('yes', 'no') as Conditions['login'][])
    for (const storage of opt('yes', 'no') as Conditions['storage'][])
      for (const scale of opt('small', 'medium', 'large') as Conditions['scale'][])
        for (let m = 0; m < 16; m++) {
          const c: Conditions = { purpose, login, storage, scale, languages: langs.filter((_, i) => m & (1 << i)) }
          total++
          if (findStacks(stacks, c).length > 0) continue
          empty++
          const fixes = explainNoMatch(stacks, c)
          assert(fixes.length > 0, `直し方が出ない: ${JSON.stringify(c)}`)
          for (const f of fixes) {
            assert(f.count > 0)
            assert.equal(findStacks(stacks, f.next).length, f.count)
          }
        }
console.log(`OK: ${frameworks.length}種類 / 組み合わせ${stacks.length}件 / 出典${sources.length}件 / 条件${total}通り(うち候補なし${empty}通り)`)
