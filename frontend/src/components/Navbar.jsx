import React from 'react'

const LINKS = [
  { href: '#graficos', label: 'Gráficos' },
  { href: '#ativos', label: 'Ativos' },
  { href: '#aportes', label: 'Aportes' },
]

export default function Navbar() {
  return (
    <nav className="navbar-pax sticky-top" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 2rem' }}>
      <span className="navbar-brand">PAX</span>
      <ul style={{ display: 'flex', gap: '0.25rem', listStyle: 'none', margin: 0, padding: 0 }}>
        {LINKS.map(({ href, label }) => (
          <li key={href}>
            <a className="nav-link-pax" href={href}>{label}</a>
          </li>
        ))}
      </ul>
    </nav>
  )
}
