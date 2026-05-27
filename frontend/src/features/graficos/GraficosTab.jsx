import React, { useEffect, useMemo } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { fetchConsolidado } from './graficosSlice'
import { fetchAportes } from '../aportes/aportesSlice'
import {
  BarChart, Bar, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  AreaChart, Area, Legend,
} from 'recharts'

const BRL       = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' })
const BRL_SHORT = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 })

const COLORS = ['#1b6b3a', '#4f9cf9', '#9561e2', '#f59e0b', '#e3342f', '#06b6d4']

// Build monthly cumulative totals per asset category for the last 5 years
function buildAreaData(aportes) {
  const categories = [
    ...new Set(aportes.map(ap => ap.ativo?.type?.name).filter(Boolean)),
  ]
  if (categories.length === 0) return { data: [], categories: [] }

  const now   = new Date()
  const start = new Date(now.getFullYear() - 5, now.getMonth(), 1)

  const sorted = [...aportes]
    .filter(ap => ap.data)
    .sort((a, b) => new Date(a.data) - new Date(b.data))

  const running = Object.fromEntries(categories.map(c => [c, 0]))

  // Generate one entry per month
  const data = []
  let aporteIdx = 0
  const cursor = new Date(start)

  while (cursor <= now) {
    const monthEnd = new Date(cursor.getFullYear(), cursor.getMonth() + 1, 0, 23, 59, 59)

    while (aporteIdx < sorted.length && new Date(sorted[aporteIdx].data) <= monthEnd) {
      const ap  = sorted[aporteIdx]
      const cat = ap.ativo?.type?.name
      if (cat !== undefined && running[cat] !== undefined) {
        const val = ap.valorOperacaoReais || 0
        running[cat] = Math.max(0, running[cat] + (ap.type?.name === 'Compra' ? val : -val))
      }
      aporteIdx++
    }

    const point = { date: `${cursor.getFullYear()}-${String(cursor.getMonth() + 1).padStart(2, '0')}` }
    categories.forEach(cat => { point[cat] = parseFloat(running[cat].toFixed(2)) })
    data.push(point)

    cursor.setMonth(cursor.getMonth() + 1)
  }

  return { data, categories }
}

export default function GraficosTab() {
  const dispatch     = useDispatch()
  const { data, status } = useSelector(s => s.graficos)
  const aportesList  = useSelector(s => s.aportes.list)
  const aportesStatus = useSelector(s => s.aportes.status)

  useEffect(() => {
    if (status === 'idle')       dispatch(fetchConsolidado())
    if (aportesStatus === 'idle') dispatch(fetchAportes())
  }, [status, aportesStatus, dispatch])

  const { data: areaData, categories } = useMemo(
    () => buildAreaData(aportesList),
    [aportesList],
  )

  // X-axis ticks: only January of each year
  const yearTicks = useMemo(
    () => areaData.filter(d => d.date.endsWith('-01')).map(d => d.date),
    [areaData],
  )

  if (status === 'loading') return <p className="empty-state">Carregando...</p>
  if (status === 'failed')  return <p className="empty-state" style={{ color: '#b91c1c' }}>Erro ao carregar dados.</p>
  if (!data) return null

  const categorias = data.categorias || {}
  const barData = Object.entries(categorias).map(([name, { subtotal, porcentagem }]) => ({
    name, subtotal, porcentagem,
  }))

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>

      {/* ── Charts row with stat card top-left ───────────────────────────── */}
      <div style={{ display: 'grid', gridTemplateColumns: '200px 1fr 1fr', gap: '1.25rem', alignItems: 'start' }}>

        {/* ── Stat card ── */}
        <div className="stat-card" style={{ padding: '1.25rem 1rem', height: 'auto' }}>
          <span className="stat-label">Patrimônio Total</span>
          <span className="stat-value" style={{ fontSize: '1.5rem' }}>{BRL.format(data.patrimonio_total)}</span>
        </div>

          {/* Bar chart — current snapshot */}
          <div className="chart-panel">
            <p className="chart-panel-title">Alocação por Categoria</p>
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={barData} margin={{ top: 4, right: 16, left: 8, bottom: 4 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e4e7ee" vertical={false} />
                <XAxis
                  dataKey="name"
                  tick={{ fontSize: 12, fill: '#9097b1' }}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis
                  tickFormatter={v => BRL_SHORT.format(v)}
                  tick={{ fontSize: 11, fill: '#9097b1' }}
                  axisLine={false}
                  tickLine={false}
                  width={80}
                />
                <Tooltip
                  formatter={(val, _n, { payload }) =>
                    [`${BRL.format(val)} (${payload.porcentagem}%)`, 'Subtotal']
                  }
                  contentStyle={{ borderRadius: 8, border: '1px solid #e4e7ee', fontSize: 13 }}
                  cursor={{ fill: 'rgba(27,107,58,0.06)' }}
                />
                <Bar dataKey="subtotal" radius={[4, 4, 0, 0]} maxBarSize={60}>
                  {barData.map((_, i) => (
                    <Cell key={i} fill={COLORS[i % COLORS.length]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Area chart — 5-year evolution */}
          <div className="chart-panel">
            <p className="chart-panel-title">Evolução por Categoria — 5 anos</p>
            {areaData.length === 0 ? (
              <p className="empty-state" style={{ fontSize: '0.8rem' }}>
                Sem aportes para exibir.
              </p>
            ) : (
              <ResponsiveContainer width="100%" height={220}>
                <AreaChart data={areaData} margin={{ top: 4, right: 16, left: 8, bottom: 4 }}>
                  <defs>
                    {categories.map((cat, i) => (
                      <linearGradient key={cat} id={`ag-${i}`} x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%"  stopColor={COLORS[i % COLORS.length]} stopOpacity={0.4} />
                        <stop offset="95%" stopColor={COLORS[i % COLORS.length]} stopOpacity={0.05} />
                      </linearGradient>
                    ))}
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e4e7ee" vertical={false} />
                  <XAxis
                    dataKey="date"
                    ticks={yearTicks}
                    tickFormatter={v => v.slice(0, 4)}
                    tick={{ fontSize: 11, fill: '#9097b1' }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <YAxis
                    tickFormatter={v => BRL_SHORT.format(v)}
                    tick={{ fontSize: 11, fill: '#9097b1' }}
                    axisLine={false}
                    tickLine={false}
                    width={80}
                  />
                  <Tooltip
                    formatter={(val, name) => [BRL.format(val), name]}
                    labelFormatter={label => label}
                    contentStyle={{ borderRadius: 8, border: '1px solid #e4e7ee', fontSize: 13 }}
                  />
                  <Legend iconType="circle" iconSize={8} wrapperStyle={{ fontSize: 11, paddingTop: 6 }} />
                  {categories.map((cat, i) => (
                    <Area
                      key={cat}
                      type="monotone"
                      dataKey={cat}
                      stackId="1"
                      stroke={COLORS[i % COLORS.length]}
                      fill={`url(#ag-${i})`}
                      strokeWidth={2}
                    />
                  ))}
                </AreaChart>
              </ResponsiveContainer>
            )}
          </div>

        </div>

        {/* ── Summary table ──────────────────────────────────────────────────── */}
        <table className="pax-table">
          <thead>
            <tr>
              <th>Categoria</th>
              <th className="text-end">Subtotal</th>
              <th className="text-end">% Patrimônio</th>
            </tr>
          </thead>
          <tbody>
            {barData.map(({ name, subtotal, porcentagem }, i) => (
              <tr key={name}>
                <td>
                  <span style={{
                    display: 'inline-block', width: 10, height: 10,
                    borderRadius: 3, marginRight: 8, verticalAlign: 'middle',
                    backgroundColor: COLORS[i % COLORS.length],
                  }} />
                  {name}
                </td>
                <td className="text-end">{BRL.format(subtotal)}</td>
                <td className="text-end">{porcentagem}%</td>
              </tr>
            ))}
          </tbody>
        </table>

    </div>
  )
}
