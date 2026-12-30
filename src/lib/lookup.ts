import { frameworks } from '@/data/frameworks'
import { languages, nameOf } from '@/data/labels'
import { sources } from '@/data/sources'
import type { Framework, Language, Role, Source } from '@/data/types'

const frameworkMap = new Map(frameworks.map((f) => [f.id, f]))
const sourceMap = new Map(sources.map((s) => [s.id, s]))

export const getFrameworks = (ids: string[]) =>
  ids.map((id) => frameworkMap.get(id)).filter((f): f is Framework => f !== undefined)
export const getSources = (ids: string[]) =>
  ids.map((id) => sourceMap.get(id)).filter((s): s is Source => s !== undefined)

export const languageText = (ids: Language[]) => ids.map((l) => nameOf(languages, l)).join(' + ')

// Tailwind はクラス名を文字列のまま探すため、役割ごとに書き出しておく
export const roleBg: Record<Role, string> = {
  skeleton: 'bg-skeleton', base: 'bg-foundation', parts: 'bg-parts', design: 'bg-design', server: 'bg-server',
}
