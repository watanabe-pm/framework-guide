import type { Kit } from './types'

export const kit: Kit = {
  Page: ({ brand, links, right, children }) => (
    <>
      <header className="navbar bg-dark" data-bs-theme="dark">
        <div className="container-lg gap-3">
          <span className="navbar-brand me-auto">{brand}</span>
          {links && (
            <nav className="nav">
              {links.map((l) => <a key={l.href} className="nav-link link-light px-2" href={l.href}>{l.label}</a>)}
            </nav>
          )}
          {right}
        </div>
      </header>
      <main className="container-lg d-grid gap-5 pt-4 pb-5">{children}</main>
    </>
  ),
  Hero: ({ title, text, art, action }) => (
    <div className="bg-body-tertiary rounded-3 p-4 p-md-5">
      <div className="row align-items-center g-4">
        <div className="col-sm-8">
          <h1 className="fw-bold">{title}</h1>
          <p className="lead">{text}</p>
          {action}
        </div>
        <div className="col-8 col-sm-4 mx-auto">{art}</div>
      </div>
    </div>
  ),
  Section: ({ id, title, children }) => (
    <section id={id} className="vstack gap-3">
      <h2 className="h4 mb-0">{title}</h2>
      {children}
    </section>
  ),
  Grid: ({ columns, children }) => (
    <div className={`row row-cols-1 row-cols-sm-2 ${columns === 3 ? 'row-cols-lg-3' : ''} g-3`}>
      {(Array.isArray(children) ? children.flat() : [children]).map((c, i) => <div key={c?.key ?? i} className="col">{c}</div>)}
    </div>
  ),
  Card: ({ title, media, children, footer }) => (
    <div className="card">
      {media && <div className="card-img-top bg-body-secondary">{media}</div>}
      <div className="card-body vstack gap-2">
        <h3 className="card-title h5 mb-0">{title}</h3>
        {children}
      </div>
      {footer && <div className="card-footer d-flex justify-content-between align-items-center gap-2">{footer}</div>}
    </div>
  ),
  Row: ({ between, children }) => <div className={`d-flex flex-wrap align-items-center gap-2 ${between ? 'justify-content-between' : ''}`}>{children}</div>,
  Text: ({ muted, strong, children }) => <p className={`mb-0 ${muted ? 'small text-body-secondary' : ''} ${strong ? 'fs-5 fw-bold' : ''}`}>{children}</p>,
  Button: ({ type = 'button', secondary, small, label, onClick, children }) => (
    <button type={type} className={`btn ${secondary ? 'btn-outline-secondary' : 'btn-primary'} ${small ? 'btn-sm' : ''}`} aria-label={label} onClick={onClick}>{children}</button>
  ),
  LinkButton: ({ href, children }) => <a className="btn btn-primary btn-lg" href={href}>{children}</a>,
  Badge: ({ children }) => <span className="badge text-bg-secondary">{children}</span>,
  Choice: ({ label, options, value, onChange }) => (
    <div role="group" aria-label={label} className="nav nav-pills">
      {options.map((o) => (
        <button key={o} type="button" className={`nav-link ${o === value ? 'active' : ''}`} aria-pressed={o === value} onClick={() => onChange(o)}>{o}</button>
      ))}
    </div>
  ),
  Form: ({ onSubmit, children }) => <form onSubmit={onSubmit} noValidate className="vstack gap-3 align-items-start">{children}</form>,
  Field: ({ name, label, error, multiline }) => {
    const Control = multiline ? 'textarea' : 'input'
    return (
      <div className="w-100">
        <label htmlFor={name} className="form-label">{label}</label>
        <Control id={name} name={name} className={`form-control ${error ? 'is-invalid' : ''}`} />
        {error && <div className="invalid-feedback">{error}</div>}
      </div>
    )
  },
  Notice: ({ children }) => <div className="alert alert-success mb-0" role="status">{children}</div>,
  Rows: ({ rows }) => (
    <table className="table table-striped mb-0">
      <tbody>{rows.map(([k, v]) => <tr key={k}><th scope="row">{k}</th><td>{v}</td></tr>)}</tbody>
    </table>
  ),
}
