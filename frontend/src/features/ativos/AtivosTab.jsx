import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { fetchAtivos } from './ativosSlice'

const BRL = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' })

export default function AtivosTab() {
  const dispatch = useDispatch()
  const { list, status } = useSelector(state => state.ativos)

  useEffect(() => {
    if (status === 'idle') dispatch(fetchAtivos())
  }, [status, dispatch])

  if (status === 'loading') return <p className="empty-state">Carregando ativos...</p>
  if (status === 'failed') return <p className="empty-state" style={{ color: '#b91c1c' }}>Erro ao carregar ativos.</p>

  return (
    <table className="pax-table">
      <thead>
        <tr>
          <th>Ticker</th>
          <th>Nome</th>
          <th>Tipo</th>
          <th className="text-end">Qtde. Cotas</th>
          <th className="text-end">Total Investido</th>
          <th className="text-end">Cotação Atual</th>
        </tr>
      </thead>
      <tbody>
        {list.length === 0 ? (
          <tr>
            <td colSpan={6} className="empty-state">Nenhum ativo cadastrado.</td>
          </tr>
        ) : list.map(a => (
          <tr key={a._id}>
            <td><span className="ticker">{a.ticker}</span></td>
            <td>{a.name}</td>
            <td><span className="badge-tipo">{a.type?.name}</span></td>
            <td className="text-end">{a.qtdeCotas}</td>
            <td className="text-end">{BRL.format(a.total)}</td>
            <td className="text-end">{a.cotacaoAtual ? BRL.format(a.cotacaoAtual) : '—'}</td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}
