import { roles } from '@/data/labels'
import type { Role, Stack } from '@/data/types'
import { getFrameworks, roleBg } from '@/lib/lookup'

/** 組み合わせを、画面側からサーバー側へ積み重ねた図で見せる */
export function StackDiagram({ stack }: { stack: Stack }) {
  const items = getFrameworks(stack.frameworkIds)
  const covered = new Set<Role>(items.flatMap((f) => [f.role, ...(f.alsoCovers ?? [])]))
  const unused = roles.filter((r) => !covered.has(r.id))

  return (
    <div>
      <ul className="space-y-1">
        {roles.flatMap((role) =>
          items.filter((f) => f.role === role.id).map((f) => (
            <li key={f.id} className={`flex items-baseline gap-3 rounded-sm px-3 py-2 text-white ${roleBg[role.id]}`}>
              <span className="w-24 shrink-0 text-xs">
                {[role, ...roles.filter((r) => f.alsoCovers?.includes(r.id))].map((r) => r.name).join('・')}
              </span>
              <span className="text-base font-bold">{f.name}</span>
            </li>
          )),
        )}
      </ul>
      {unused.length > 0 && (
        <p className="mt-2 text-xs text-muted-foreground">使わない役割: {unused.map((r) => r.name).join('、')}</p>
      )}
    </div>
  )
}
