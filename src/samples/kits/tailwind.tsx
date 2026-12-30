import type { Kit } from './types'

// Tailwind CSS には出来合いの部品がないため、見た目はすべてここで組み立てている
const focus = 'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600'
const primary = `inline-block rounded-md bg-indigo-600 font-semibold text-white shadow-sm hover:bg-indigo-500 ${focus}`
const secondary = `inline-block rounded-md bg-white font-semibold text-gray-900 shadow-sm ring-1 ring-gray-300 ring-inset hover:bg-gray-50 ${focus}`

export const kit: Kit = {
  Page: ({ brand, links, right, children }) => (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      <header className="bg-white shadow-sm">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center gap-x-5 gap-y-1 p-4">
          <span className="mr-auto font-bold text-indigo-600">{brand}</span>
          {links?.map((l) => <a key={l.href} href={l.href} className="py-1 text-sm font-medium text-gray-600 hover:text-gray-900">{l.label}</a>)}
          {right}
        </div>
      </header>
      <main className="mx-auto max-w-5xl space-y-10 p-4 pb-12">{children}</main>
    </div>
  ),
  Hero: ({ title, text, art, action }) => (
    <div className="mt-2 grid items-center gap-6 rounded-2xl bg-indigo-100 p-6 sm:grid-cols-[1fr_16rem] sm:p-10">
      <div className="space-y-4">
        <h1 className="text-3xl font-bold text-balance">{title}</h1>
        <p className="text-gray-700">{text}</p>
        {action}
      </div>
      <div className="mx-auto w-52 sm:w-full">{art}</div>
    </div>
  ),
  Section: ({ id, title, children }) => (
    <section id={id} className="space-y-4">
      <h2 className="text-xl font-bold">{title}</h2>
      {children}
    </section>
  ),
  Grid: ({ columns, children }) => (
    <div className={`grid items-start gap-5 sm:grid-cols-2 ${columns === 3 ? 'lg:grid-cols-3' : ''}`}>{children}</div>
  ),
  Card: ({ title, media, children, footer }) => (
    <div className="overflow-hidden rounded-xl bg-white shadow-sm">
      {media && <div className="bg-indigo-50">{media}</div>}
      <div className="space-y-3 p-5">
        <h3 className="font-bold">{title}</h3>
        {children}
        {footer && <div className="flex items-center justify-between gap-2 pt-1">{footer}</div>}
      </div>
    </div>
  ),
  Row: ({ between, children }) => <div className={`flex flex-wrap items-center gap-2 ${between ? 'justify-between' : ''}`}>{children}</div>,
  Text: ({ muted, strong, children }) => <p className={`${muted ? 'text-sm text-gray-600' : ''} ${strong ? 'text-lg font-bold' : ''}`}>{children}</p>,
  Button: ({ type = 'button', secondary: second, small, label, onClick, children }) => (
    <button type={type} className={`${second ? secondary : primary} ${small ? 'px-3 py-1.5 text-xs' : 'px-4 py-2 text-sm'}`} aria-label={label} onClick={onClick}>{children}</button>
  ),
  LinkButton: ({ href, children }) => <a href={href} className={`${primary} px-5 py-2.5 text-sm`}>{children}</a>,
  Badge: ({ children }) => <span className="inline-block rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-medium text-amber-800">{children}</span>,
  Choice: ({ label, options, value, onChange }) => (
    <div role="group" aria-label={label} className="flex flex-wrap gap-2">
      {options.map((o) => (
        <button
          key={o} type="button" aria-pressed={o === value} onClick={() => onChange(o)}
          className={`rounded-full bg-white px-4 py-1.5 text-sm font-medium text-gray-700 ring-1 ring-gray-300 ring-inset hover:bg-gray-50 aria-pressed:bg-indigo-600 aria-pressed:text-white aria-pressed:ring-indigo-600 ${focus}`}
        >
          {o}
        </button>
      ))}
    </div>
  ),
  Form: ({ onSubmit, children }) => <form onSubmit={onSubmit} noValidate className="space-y-4">{children}</form>,
  Field: ({ name, label, error, multiline }) => {
    const Control = multiline ? 'textarea' : 'input'
    return (
      <div>
        <label htmlFor={name} className="block text-sm font-medium">{label}</label>
        <Control
          id={name} name={name} rows={multiline ? 3 : undefined} aria-invalid={!!error}
          className="mt-1 block w-full rounded-md bg-white px-3 py-2 text-sm ring-1 ring-gray-300 ring-inset focus:outline-2 focus:outline-indigo-600 aria-invalid:ring-red-500"
        />
        {error && <p className="mt-1 text-sm text-red-600">{error}</p>}
      </div>
    )
  },
  Notice: ({ children }) => <p role="status" className="rounded-md bg-green-50 p-4 text-sm text-green-800">{children}</p>,
  Rows: ({ rows }) => (
    <dl className="divide-y divide-gray-200 rounded-xl bg-white px-5 shadow-sm">
      {rows.map(([k, v]) => (
        <div key={k} className="grid grid-cols-[8rem_1fr] gap-3 py-3 text-sm"><dt className="font-semibold text-gray-600">{k}</dt><dd>{v}</dd></div>
      ))}
    </dl>
  ),
}
