import React, { useState } from 'react'
import Navbar from './components/Navbar'
import GraficosTab from './features/graficos/GraficosTab'
import AtivosTab from './features/ativos/AtivosTab'
import AportesTab from './features/aportes/AportesTab'

function Section({ id, title, children }) {
  const [open, setOpen] = useState(true)
  return (
    <section id={id} className="section-panel">
      <button
        className="section-toggle"
        onClick={() => setOpen(o => !o)}
        aria-expanded={open}
      >
        <h5 className="section-title">{title}</h5>
        <span className={`section-chevron${open ? ' section-chevron--open' : ''}`}>
          ‹
        </span>
      </button>
      {open && <div className="section-body">{children}</div>}
    </section>
  )
}

export default function App() {
  return (
    <>
      <Navbar />
      <div className="page-wrapper">
        <Section id="graficos" title="Gráficos"><GraficosTab /></Section>
        <Section id="ativos"   title="Ativos">  <AtivosTab />  </Section>
        <Section id="aportes"  title="Aportes"> <AportesTab /> </Section>
      </div>
    </>
  )
}
