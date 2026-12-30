import { Alert, AlertDescription } from '@/components/ui/alert'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Field, FieldError, FieldLabel } from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import { Table, TableBody, TableCell, TableHead, TableRow } from '@/components/ui/table'
import { Textarea } from '@/components/ui/textarea'
import type { Kit } from './types'

export const kit: Kit = {
  Page: ({ brand, links, right, children }) => (
    <>
      <header className="border-b">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center gap-x-4 gap-y-1 p-4">
          <span className="mr-auto font-semibold">{brand}</span>
          {links?.map((l) => <Button key={l.href} variant="ghost" size="sm" asChild><a href={l.href}>{l.label}</a></Button>)}
          {right}
        </div>
      </header>
      <main className="mx-auto max-w-5xl space-y-10 p-4 pb-12">{children}</main>
    </>
  ),
  Hero: ({ title, text, art, action }) => (
    <div className="grid items-center gap-6 py-6 sm:grid-cols-[1fr_16rem]">
      <div className="space-y-4">
        <h1 className="text-3xl font-semibold text-balance">{title}</h1>
        <p className="text-muted-foreground">{text}</p>
        {action}
      </div>
      <div className="mx-auto w-52 sm:w-full">{art}</div>
    </div>
  ),
  Section: ({ id, title, children }) => (
    <section id={id} className="space-y-4">
      <h2 className="text-xl font-semibold">{title}</h2>
      {children}
    </section>
  ),
  Grid: ({ columns, children }) => (
    <div className={`grid items-start gap-4 sm:grid-cols-2 ${columns === 3 ? 'lg:grid-cols-3' : ''}`}>{children}</div>
  ),
  Card: ({ title, media, children, footer }) => (
    <Card className={media ? 'pt-0' : ''}>
      {media && <div className="bg-muted">{media}</div>}
      <CardHeader><CardTitle><h3>{title}</h3></CardTitle></CardHeader>
      {children && <CardContent className="space-y-3">{children}</CardContent>}
      {footer && <CardFooter className="justify-between gap-2">{footer}</CardFooter>}
    </Card>
  ),
  Row: ({ between, children }) => <div className={`flex flex-wrap items-center gap-2 ${between ? 'justify-between' : ''}`}>{children}</div>,
  Text: ({ muted, strong, children }) => <p className={`${muted ? 'text-sm text-muted-foreground' : ''} ${strong ? 'text-lg font-semibold' : ''}`}>{children}</p>,
  Button: ({ type = 'button', secondary, small, label, onClick, children }) => (
    <Button type={type} variant={secondary ? 'outline' : 'default'} size={small ? 'sm' : 'default'} aria-label={label} onClick={onClick}>{children}</Button>
  ),
  LinkButton: ({ href, children }) => <Button asChild><a href={href}>{children}</a></Button>,
  Badge: ({ children }) => <Badge variant="secondary">{children}</Badge>,
  Choice: ({ label, options, value, onChange }) => (
    <div role="group" aria-label={label} className="flex flex-wrap gap-2">
      {options.map((o) => (
        <Button key={o} variant={o === value ? 'default' : 'outline'} size="sm" aria-pressed={o === value} onClick={() => onChange(o)}>{o}</Button>
      ))}
    </div>
  ),
  Form: ({ onSubmit, children }) => <form onSubmit={onSubmit} noValidate className="space-y-4">{children}</form>,
  Field: ({ name, label, error, multiline }) => {
    const Control = multiline ? Textarea : Input
    return (
      <Field data-invalid={!!error}>
        <FieldLabel htmlFor={name}>{label}</FieldLabel>
        <Control id={name} name={name} aria-invalid={!!error} />
        {error && <FieldError>{error}</FieldError>}
      </Field>
    )
  },
  Notice: ({ children }) => <Alert><AlertDescription>{children}</AlertDescription></Alert>,
  Rows: ({ rows }) => (
    <Table>
      <TableBody>
        {rows.map(([k, v]) => (
          <TableRow key={k}><TableHead scope="row" className="whitespace-normal">{k}</TableHead><TableCell className="whitespace-normal">{v}</TableCell></TableRow>
        ))}
      </TableBody>
    </Table>
  ),
}
