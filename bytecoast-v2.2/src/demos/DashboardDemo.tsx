import { useMemo, useState } from 'react'
import { ArrowDownRight, ArrowUpRight, CalendarDays, Check, ChevronDown, Clock3, DollarSign, PackageCheck, Plus, RotateCcw, Search, ShoppingBag, X } from 'lucide-react'
import './DashboardDemo.css'

type Status = 'Novo' | 'Em andamento' | 'Concluído' | 'Cancelado'
type Order = { id: number; customer: string; item: string; date: string; value: number; status: Status }

const statuses: Status[] = ['Novo', 'Em andamento', 'Concluído', 'Cancelado']
const products = [
  { name: 'Kit de organização', price: 129.90 },
  { name: 'Luminária de mesa', price: 219.90 },
  { name: 'Vaso em cerâmica', price: 89.90 },
  { name: 'Conjunto de bandejas', price: 159.90 },
  { name: 'Cesto de algodão', price: 79.90 },
]
const customers = ['Cliente Demo A', 'Cliente Demo B', 'Cliente Demo C', 'Cliente Demo D', 'Cliente Demo E', 'Cliente Demo F']
const currency = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' })
const normalizeSearch = (value: string) => value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim()
function dateKey(daysAgo = 0) {
  const date = new Date()
  date.setHours(12, 0, 0, 0)
  date.setDate(date.getDate() - daysAgo)
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`
}
function dateLabel(key: string) {
  const date = new Date(`${key}T12:00:00`)
  return date.toLocaleDateString('pt-BR', { day: '2-digit', month: 'short' }).replace('.', '')
}
function makeOrders(): Order[] {
  const samples: Array<[number, number, number, Status, number]> = [
    [0, 1, 1, 'Novo', 1], [0, 3, 2, 'Em andamento', 2], [0, 2, 1, 'Concluído', 3],
    [1, 0, 2, 'Concluído', 4], [1, 4, 3, 'Concluído', 5], [1, 2, 1, 'Cancelado', 6],
    [2, 1, 2, 'Concluído', 3], [2, 4, 1, 'Em andamento', 1], [3, 3, 3, 'Concluído', 2],
    [4, 2, 4, 'Concluído', 4], [4, 0, 1, 'Cancelado', 5], [5, 1, 1, 'Concluído', 6],
    [5, 4, 2, 'Concluído', 1], [6, 0, 3, 'Concluído', 2], [6, 3, 1, 'Concluído', 3],
  ]
  return samples.map(([days, prod, quantity, status, customer], index) => ({
    id: 1015 - index,
    customer: customers[customer - 1],
    item: `${products[prod].name} ×${quantity}`,
    date: dateKey(days),
    value: products[prod].price * quantity,
    status,
  }))
}
const statusClass: Record<Status, string> = { Novo: 'new', 'Em andamento': 'progress', Concluído: 'done', Cancelado: 'cancelled' }

export default function DashboardDemo() {
  const [orders, setOrders] = useState<Order[]>(makeOrders)
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState<Status | 'Todos'>('Todos')
  const [showAdd, setShowAdd] = useState(false)
  const [product, setProduct] = useState(0)
  const [quantity, setQuantity] = useState(1)
  const [customer, setCustomer] = useState(customers[0])
  const [notice, setNotice] = useState('')

  const done = orders.filter(order => order.status === 'Concluído')
  const total = done.reduce((sum, order) => sum + order.value, 0)
  const pending = orders.filter(order => order.status === 'Novo' || order.status === 'Em andamento').length
  const filtered = useMemo(() => {
    const term = normalizeSearch(search)
    return orders.filter(order =>
      (filter === 'Todos' || order.status === filter) &&
      (!term || normalizeSearch(`#${order.id} ${order.customer} ${order.item}`).includes(term))
    )
  }, [orders, search, filter])
  const days = Array.from({ length: 7 }, (_, i) => {
    const key = dateKey(6 - i)
    return { key, amount: done.filter(order => order.date === key).reduce((sum, order) => sum + order.value, 0) }
  })
  const maxValue = Math.max(1, ...days.map(day => day.amount))
  const scale = Math.max(100, Math.ceil(maxValue / 100) * 100)
  const cardStats = [
    { label: 'Receita confirmada', value: currency.format(total), sub: 'Somente pedidos concluídos', icon: DollarSign, tone: 'money' },
    { label: 'Pedidos registrados', value: orders.length.toString(), sub: 'Todos os status', icon: ShoppingBag, tone: 'orders' },
    { label: 'Em atendimento', value: pending.toString(), sub: 'Novos + em andamento', icon: Clock3, tone: 'pending' },
    { label: 'Ticket médio', value: currency.format(done.length ? total / done.length : 0), sub: 'Por pedido concluído', icon: PackageCheck, tone: 'average' },
  ]

  function changeStatus(id: number, status: Status) {
    setOrders(current => current.map(order => order.id === id ? { ...order, status } : order))
    setNotice(`Pedido #${id} atualizado para ${status.toLowerCase()}. Indicadores recalculados.`)
  }
  function reset() {
    setOrders(makeOrders())
    setSearch('')
    setFilter('Todos')
    setShowAdd(false)
    setProduct(0)
    setQuantity(1)
    setCustomer(customers[0])
    setNotice('Demonstração restaurada aos dados iniciais.')
  }
  function addOrder(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const id = Math.max(...orders.map(order => order.id), 1015) + 1
    const newOrder = { id, customer, item: `${products[product].name} ×${quantity}`, date: dateKey(), value: products[product].price * quantity, status: 'Novo' as const }
    setOrders(current => [newOrder, ...current])
    setShowAdd(false)
    setFilter('Todos')
    setSearch('')
    setNotice(`Pedido #${id} adicionado à simulação.`)
  }

  return (
    <div className="dashboard-demo">
      <div className="dg-wrap">
        <header className="dg-header">
          <div className="dg-title-group">
            <div className="dg-business"><span className="dg-business-icon"><ShoppingBag size={17}/></span> HORIZONTE <span className="dg-business-caption">/ GESTÃO</span></div>
            <h1>Painel de vendas</h1>
            <p>Acompanhe pedidos, receita e atendimento em um só lugar.</p>
          </div>
          <div className="dg-actions">
            <button className="dg-button dg-reset" type="button" onClick={reset}><RotateCcw size={16}/> Restaurar</button>
            <button className="dg-button dg-primary" type="button" onClick={() => { setShowAdd(v => !v); setNotice('') }} aria-expanded={showAdd}>
              {showAdd ? <X size={18}/> : <Plus size={18}/>} {showAdd ? 'Fechar' : 'Novo pedido'}
            </button>
          </div>
        </header>
        <div className="dg-period"><span><CalendarDays size={16}/> Últimos 7 dias</span><span>{dateLabel(dateKey(6))} – {dateLabel(dateKey())}</span></div>

        {showAdd && (
          <form className="dg-add" onSubmit={addOrder}>
            <div className="dg-add-title"><h2>Novo pedido simulado</h2><p>Escolha um cliente fictício e um produto para testar o fluxo.</p></div>
            <div className="dg-add-fields">
              <label>Cliente<select value={customer} onChange={event => setCustomer(event.target.value)}>{customers.map(name => <option key={name}>{name}</option>)}</select></label>
              <label>Produto<select value={product} onChange={event => setProduct(Number(event.target.value))}>{products.map((item, index) => <option key={item.name} value={index}>{item.name}</option>)}</select></label>
              <label>Quantidade<select value={quantity} onChange={event => setQuantity(Number(event.target.value))}>{[1,2,3,4,5,6,7,8,9,10].map(count => <option key={count}>{count}</option>)}</select></label>
              <div className="dg-add-confirm"><span>Total <strong>{currency.format(products[product].price * quantity)}</strong></span><button className="dg-button dg-primary" type="submit"><Check size={17}/> Adicionar</button></div>
            </div>
          </form>
        )}
        <div className="dg-announcement" aria-live="polite">{notice && <div className="dg-notice"><Check size={18}/><span>{notice}</span><button type="button" className="dg-dismiss" aria-label="Dispensar aviso" onClick={() => setNotice('')}><X size={17}/></button></div>}</div>

        <section className="dg-kpis" aria-label="Indicadores de vendas">
          {cardStats.map(stat => <article className="dg-kpi" key={stat.label}>
            <div className="dg-kpi-top"><span>{stat.label}</span><span className={`dg-kpi-icon ${stat.tone}`}><stat.icon size={20} strokeWidth={1.9}/></span></div>
            <strong>{stat.value}</strong><p>{stat.sub}</p>
          </article>)}
        </section>

        <div className="dg-overview">
          <section className="dg-panel dg-chart">
            <div className="dg-panel-head"><div><h2>Receita por dia</h2><p>Valor dos pedidos concluídos</p></div><span className="dg-chart-key"><i/> Receita</span></div>
            <div className="dg-plot" role="group" aria-label="Gráfico de receita por dia">
              <div className="dg-axis" aria-hidden="true"><span>{currency.format(scale)}</span><span>{currency.format(scale / 2)}</span><span>R$ 0</span></div>
              <div className="dg-bars">
                <div className="dg-gridlines" aria-hidden="true"><i/><i/><i/></div>
                {days.map(day => <div className="dg-bar-slot" key={day.key} title={`${dateLabel(day.key)}: ${currency.format(day.amount)}`}>
                  <div className="dg-bar-rail"><div className="dg-bar" style={{ height: `${day.amount ? (day.amount / scale) * 100 : 0}%` }}/></div>
                  <span className="dg-bar-value">{day.amount ? currency.format(day.amount) : 'R$ 0'}</span>
                  <span className="dg-bar-date">{dateLabel(day.key)}</span>
                </div>)}
              </div>
            </div>
            <details className="dg-chart-details"><summary>Ver valores por dia</summary><dl>{days.map(day => <div key={day.key}><dt>{dateLabel(day.key)}</dt><dd>{currency.format(day.amount)}</dd></div>)}</dl></details>
          </section>
          <section className="dg-panel dg-status-panel">
            <div className="dg-panel-head"><div><h2>Distribuição de pedidos</h2><p>Situação atual da operação</p></div></div>
            <div className="dg-status-summary">
              {statuses.map(status => {
                const count = orders.filter(order => order.status === status).length
                return <div className="dg-status-summary-row" key={status}><div><span className={`dg-dot ${statusClass[status]}`}/><span>{status}</span><strong>{count}</strong></div><div className="dg-progress-rail"><div className={`dg-progress-fill ${statusClass[status]}`} style={{ width: `${orders.length ? count / orders.length * 100 : 0}%` }}/></div></div>
              })}
            </div>
            <p className="dg-hint"><ArrowUpRight size={16}/> Alterações de status atualizam os indicadores em tempo real.</p>
          </section>
        </div>

        <section className="dg-panel dg-orders">
          <div className="dg-panel-head dg-orders-head">
            <div><h2>Pedidos recentes</h2><p>{filtered.length} de {orders.length} pedidos</p></div>
            <div className="dg-table-controls">
              <label className="dg-search"><Search size={18}/><input aria-label="Buscar pedidos" placeholder="Buscar pedido, cliente ou produto" value={search} onChange={event => setSearch(event.target.value)}/>{search && <button type="button" aria-label="Limpar busca" onClick={() => setSearch('')}><X size={16}/></button>}</label>
              <label className="dg-select-filter"><span className="dg-visually-hidden">Filtrar por situação</span><select value={filter} onChange={event => setFilter(event.target.value as Status | 'Todos')}><option value="Todos">Todos os status</option>{statuses.map(status => <option key={status}>{status}</option>)}</select><ChevronDown size={16}/></label>
            </div>
          </div>
          <div className="dg-table-wrap">
            <table className="dg-table">
              <thead><tr><th>Pedido</th><th>Cliente / produto</th><th>Data <ArrowDownRight size={13}/></th><th>Valor</th><th>Status (editável)</th></tr></thead>
              <tbody>
              {filtered.map(order => <tr key={order.id}>
                <td data-label="Pedido"><strong>#{order.id}</strong></td>
                <td data-label="Cliente / produto"><strong>{order.customer}</strong><small>{order.item}</small></td>
                <td data-label="Data">{dateLabel(order.date)}</td>
                <td data-label="Valor" className="dg-order-value">{currency.format(order.value)}</td>
                <td data-label="Status">
                  <label className={`dg-status-select ${statusClass[order.status]}`}><span className="dg-visually-hidden">Alterar status do pedido {order.id}</span><span className={`dg-dot ${statusClass[order.status]}`}/><select value={order.status} onChange={event => changeStatus(order.id, event.target.value as Status)}>{statuses.map(status => <option key={status}>{status}</option>)}</select><ChevronDown size={14}/></label>
                </td>
              </tr>)}
              {filtered.length === 0 && <tr><td className="dg-empty" colSpan={5}><PackageCheck size={26}/><strong>Nenhum pedido encontrado</strong><span>Altere o filtro ou tente outro termo.</span><button type="button" onClick={() => { setSearch(''); setFilter('Todos') }}>Limpar filtros</button></td></tr>}
              </tbody>
            </table>
          </div>
        </section>
        <p className="dg-footnote">Simulação de gestão · Todos os pedidos e valores são fictícios. As alterações são locais, não são salvas nem enviadas.</p>
      </div>
    </div>
  )
}
