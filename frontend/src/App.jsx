import React, { useState } from 'react'
import { useSelector } from 'react-redux'
import Navbar from './components/Navbar'
import GraficosTab from './features/graficos/GraficosTab'
import AtivosTab from './features/ativos/AtivosTab'
import AportesTab from './features/aportes/AportesTab'

const BRL = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' })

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
  const graficosData = useSelector(s => s.graficos.data)

  return (
    <>
      <Navbar />
      <div className="page-wrapper">
        {graficosData && (
          <div className="stat-card" style={{ padding: '1.25rem 1rem', height: 'auto', width: 200, marginBottom: '2rem' }}>
            <span className="stat-label">Patrimônio Total</span>
            <span className="stat-value" style={{ fontSize: '1.5rem' }}>{BRL.format(graficosData.patrimonio_total)}</span>
          </div>
        )}
        <Section id="graficos" title="Gráficos"><GraficosTab /></Section>
        <Section id="ativos"   title="Ativos">  <AtivosTab />  </Section>
        <Section id="aportes"  title="Aportes"> <AportesTab /> </Section>
      </div>
    </>
  )
}
