import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { fetchAportes } from './aportesSlice'
import { fetchAtivos } from '../ativos/ativosSlice'
import AporteForm from './AporteForm'

const BRL = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' })
const DATE = new Intl.DateTimeFormat('pt-BR')

export default function AportesTab() {
  const dispatch = useDispatch()
  const { list, status } = useSelector(state => state.aportes)
  const ativosStatus = useSelector(state => state.ativos.status)
  const [showForm, setShowForm] = useState(false)

  useEffect(() => {
    if (status === 'idle') dispatch(fetchAportes())
    if (ativosStatus === 'idle') dispatch(fetchAtivos())
  }, [status, ativosStatus, dispatch])

  if (status === 'loading') return <p className="empty-state">Carregando aportes...</p>
  if (status === 'failed') return <p className="empty-state" style={{ color: '#b91c1c' }}>Erro ao carregar aportes.</p>

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '1rem' }}>
        <button className="btn-pax" onClick={() => setShowForm(v => !v)}>
          {showForm ? 'Cancelar' : '+ Registrar Aporte'}
        </button>
      </div>

      {showForm && (
        <div className="form-panel">
          <p className="form-panel-title">Novo Aporte</p>
          <AporteForm onClose={() => setShowForm(false)} />
        </div>
      )}

      <table className="pax-table">
        <thead>
          <tr>
            <th>Data</th>
            <th>Ativo</th>
            <th>Tipo</th>
            <th className="text-end">Quantidade</th>
            <th className="text-end">Valor</th>
            <th>Moeda</th>
            <th className="text-end">Valor (R$)</th>
          </tr>
        </thead>
        <tbody>
          {list.length === 0 ? (
            <tr>
              <td colSpan={7} className="empty-state">Nenhum aporte registrado.</td>
            </tr>
          ) : list.map(ap => (
            <tr key={ap._id}>
              <td>{ap.data ? DATE.format(new Date(ap.data)) : '—'}</td>
              <td><span className="ticker">{ap.ativo?.ticker || '—'}</span></td>
              <td>
                {ap.type?.name === 'Compra'
                  ? <span className="badge-compra">Compra</span>
                  : <span className="badge-venda">Venda</span>}
              </td>
              <td className="text-end">{ap.quantidade}</td>
              <td className="text-end">{BRL.format(ap.valorOperacao)}</td>
              <td>{ap.moedaUtilizada}</td>
              <td className="text-end">{BRL.format(ap.valorOperacaoReais)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
