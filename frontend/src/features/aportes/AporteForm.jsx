import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { createAporte, fetchAportes, resetCreateStatus } from './aportesSlice'

const today = () => new Date().toISOString().slice(0, 10)

const EMPTY_FORM = {
  ativo: '',
  type: { id: 1, name: 'Compra' },
  quantidade: '',
  valorOperacao: '',
  moedaUtilizada: 'R$',
  data: today(),
}

export default function AporteForm({ onClose }) {
  const dispatch = useDispatch()
  const ativos = useSelector(state => state.ativos.list)
  const createStatus = useSelector(state => state.aportes.createStatus)
  const [form, setForm] = useState(EMPTY_FORM)

  const set = (key, value) => setForm(prev => ({ ...prev, [key]: value }))

  const handleSubmit = async e => {
    e.preventDefault()
    const payload = {
      ...form,
      quantidade: parseFloat(form.quantidade),
      valorOperacao: parseFloat(form.valorOperacao),
      data: new Date(form.data).toISOString(),
    }
    const result = await dispatch(createAporte(payload))
    if (createAporte.fulfilled.match(result)) {
      dispatch(fetchAportes())
      dispatch(resetCreateStatus())
      onClose()
    }
  }

  const row = { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }
  const field = { display: 'flex', flexDirection: 'column', marginBottom: '1rem' }

  return (
    <form onSubmit={handleSubmit}>

      <div style={field}>
        <label className="form-label">Ativo</label>
        <select className="form-select" value={form.ativo} onChange={e => set('ativo', e.target.value)} required>
          <option value="">Selecione o ativo...</option>
          {ativos.map(a => (
            <option key={a._id} value={a._id}>{a.ticker} — {a.name}</option>
          ))}
        </select>
      </div>

      <div style={field}>
        <label className="form-label">Tipo de Operação</label>
        <select
          className="form-select"
          value={form.type.name}
          onChange={e => set('type', { id: e.target.value === 'Compra' ? 1 : 2, name: e.target.value })}
        >
          <option value="Compra">Compra</option>
          <option value="Venda">Venda</option>
        </select>
      </div>

      <div style={row}>
        <div style={field}>
          <label className="form-label">Quantidade</label>
          <input type="number" min="0" step="any" className="form-control"
            value={form.quantidade} onChange={e => set('quantidade', e.target.value)} required />
        </div>
        <div style={field}>
          <label className="form-label">Valor da Operação</label>
          <input type="number" min="0" step="any" className="form-control"
            value={form.valorOperacao} onChange={e => set('valorOperacao', e.target.value)} required />
        </div>
      </div>

      <div style={row}>
        <div style={field}>
          <label className="form-label">Moeda</label>
          <select className="form-select" value={form.moedaUtilizada}
            onChange={e => set('moedaUtilizada', e.target.value)}>
            <option value="R$">R$ — Real</option>
            <option value="US$">US$ — Dólar</option>
          </select>
        </div>
        <div style={field}>
          <label className="form-label">Data</label>
          <input type="date" className="form-control"
            value={form.data} onChange={e => set('data', e.target.value)} required />
        </div>
      </div>

      {createStatus === 'failed' && (
        <p className="alert-error">Erro ao registrar aporte. Verifique os dados e tente novamente.</p>
      )}

      <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem', marginTop: '0.5rem' }}>
        <button type="button" className="btn-ghost" onClick={onClose}>Cancelar</button>
        <button type="submit" className="btn-pax" disabled={createStatus === 'loading'}>
          {createStatus === 'loading' ? 'Salvando...' : 'Registrar Aporte'}
        </button>
      </div>

    </form>
  )
}
