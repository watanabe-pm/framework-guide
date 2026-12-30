// データの型。内容は同じフォルダの各ファイルで編集する。

export type Role = 'skeleton' | 'base' | 'parts' | 'design' | 'server'
export type Purpose = 'site' | 'business' | 'ec' | 'blog'
export type Language = 'js' | 'java' | 'php' | 'python'
export type YesNo = 'yes' | 'no'
export type Scale = 'small' | 'medium' | 'large'
export type LearningLevel = '易しめ' | '標準' | '難しめ'

/** 事実。確認済みなら出典が必須。確認できないものは unknown にし、画面では「不明」と出す。 */
export type Fact<T> =
  | { status: 'confirmed'; value: T; sourceIds: [string, ...string[]] }
  | { status: 'unknown'; note?: string }

export type Framework = {
  id: string
  name: string
  role: Role
  /** 主な役割のほかに受け持てる役割(例: Bootstrap は部品も含む) */
  alsoCovers?: Role[]
  /** ひとことで何か */
  summary: string

  // ---- ここから見解 ----
  goodAt: string[]
  notGoodAt: string[]
  learning: { level: LearningLevel; reason: string }

  /** 必要な言語。空なら「HTML・CSS(言語を問わない)」 */
  languages: Language[]

  // ---- ここから事実 ----
  /** 必要な実行環境の版。言語が決め手になるものだけ書く */
  runtime?: Fact<string>
  latestVersion: Fact<string>
  usage: { downloads: Fact<string>; stars: Fact<number> }
  information: { japaneseDocs: Fact<string>; questionCount: Fact<number> }
}

export type Stack = {
  id: string
  purpose: Purpose
  title: string
  frameworkIds: string[]
  /** すべて必要 */
  languages: Language[]
  /** 対応できる条件 */
  login: YesNo[]
  storage: YesNo[]
  scales: Scale[]
  reasons: string[]
  cautions: string[]
  /** 16種類の対象外で、別途必要になるもの */
  alsoNeeded: string[]
  /** 後からサンプルを追加するための欄 */
  sampleId?: string
}

export type Relation = {
  kind: 'includes' | 'requires' | 'standalone' | 'optional' | 'caution'
  frameworkIds: string[]
  text: string
  sourceIds: [string, ...string[]]
}

export type Source = { id: string; title: string; url: string; checkedAt: string }
