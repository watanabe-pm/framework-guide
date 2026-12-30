import type { Language, Purpose, Scale, Stack, YesNo } from '../data/types.ts'

export type Conditions = {
  purpose?: Purpose
  /** 空なら絞り込まない */
  languages: Language[]
  login?: YesNo
  storage?: YesNo
  scale?: Scale
}
export type ConditionKey = keyof Conditions

export const emptyConditions: Conditions = { languages: [] }

const tests: Record<ConditionKey, (s: Stack, c: Conditions) => boolean> = {
  // 必要な言語がすべて選ばれているときだけ合う
  languages: (s, c) => c.languages.length === 0 || s.languages.every((l) => c.languages.includes(l)),
  login: (s, c) => !c.login || s.login.includes(c.login),
  storage: (s, c) => !c.storage || s.storage.includes(c.storage),
  scale: (s, c) => !c.scale || s.scales.includes(c.scale),
  purpose: (s, c) => !c.purpose || s.purpose === c.purpose,
}
const keys = Object.keys(tests) as ConditionKey[]

export const isActive = (c: Conditions, key: ConditionKey) =>
  key === 'languages' ? c.languages.length > 0 : c[key] !== undefined

export const findStacks = (stacks: Stack[], c: Conditions) =>
  stacks.filter((s) => keys.every((k) => tests[k](s, c)))

export type Fix = {
  /** 外す条件(言語は外さず、addLanguages で足す) */
  remove: Exclude<ConditionKey, 'languages'>[]
  addLanguages: Language[]
  next: Conditions
  count: number
}

const combinations = <T>(items: T[], size: number): T[][] =>
  size === 0 ? [[]] : items.flatMap((x, i) => combinations(items.slice(i + 1), size - 1).map((rest) => [x, ...rest]))

/**
 * 候補が0件のとき、どの条件を変えれば候補が出るかを返す。
 * 1つ変えるだけで出るものを優先し、なければ2つ、3つと増やして調べる。
 */
export function explainNoMatch(stacks: Stack[], c: Conditions): Fix[] {
  const active = keys.filter((k) => isActive(c, k))
  for (let size = 1; size <= active.length; size++) {
    const fixes = combinations(active, size).flatMap((relaxed) => makeFixes(stacks, c, relaxed))
    if (fixes.length > 0) return fixes
  }
  return []
}

function makeFixes(stacks: Stack[], c: Conditions, relaxed: ConditionKey[]): Fix[] {
  const remove = relaxed.filter((k) => k !== 'languages')
  const base: Conditions = { ...c }
  for (const k of remove) delete base[k]

  if (!relaxed.includes('languages')) {
    const count = findStacks(stacks, base).length
    return count > 0 ? [{ remove, addLanguages: [], next: base, count }] : []
  }

  // 言語は「何を足せばよいか」を、候補ごとに足りない言語から求める
  const missing = new Map<string, Language[]>()
  for (const s of findStacks(stacks, { ...base, languages: [] })) {
    const add = s.languages.filter((l) => !c.languages.includes(l))
    if (add.length > 0) missing.set([...add].sort().join(), add)
  }
  const sets = [...missing.values()]
  return sets
    .filter((a) => !sets.some((b) => b !== a && b.every((l) => a.includes(l)))) // より少ない追加で済むものだけ残す
    .map((addLanguages) => {
      const next = { ...base, languages: [...c.languages, ...addLanguages] }
      return { remove, addLanguages, next, count: findStacks(stacks, next).length }
    })
}
