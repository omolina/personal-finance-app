import { useEffect, useMemo, useState } from 'react'
import { useRouter } from 'next/router'

const currency = new Intl.NumberFormat('es-CL', { style: 'currency', currency: 'USD' })

export default function Dashboard(){
  const [data, setData] = useState(null)
  const [categories, setCategories] = useState([])
  const [error, setError] = useState('')
  const [transaction, setTransaction] = useState({ date: today(), description: '', amount: '', categoryId: '' })
  const [budget, setBudget] = useState({ categoryId: '', limit: '' })
  const [importText, setImportText] = useState('date,description,amount,category\n2026-05-01,Sueldo,2500,Ingresos\n2026-05-03,Supermercado,-84.90,Comida')
  const router = useRouter()

  const refresh = async () => {
    const [dashboardRes, categoriesRes] = await Promise.all([fetch('/api/dashboard'), fetch('/api/categories')])
    if (dashboardRes.status === 401) return router.push('/login')
    const dashboardData = await dashboardRes.json()
    const categoriesData = await categoriesRes.json()
    setData(dashboardData)
    setCategories(categoriesData.categories || [])
  }

  useEffect(()=>{
    refresh().catch(()=>router.push('/login'))
  },[])

  const categoryOptions = useMemo(() => categories.map(category => (
    <option value={category.id} key={category.id}>{category.name}</option>
  )), [categories])

  async function signout(){
    await fetch('/api/auth/logout', { method: 'POST' })
    router.push('/login')
  }

  async function saveTransaction(e) {
    e.preventDefault()
    await submitJson('/api/transactions', transaction)
    setTransaction({ date: today(), description: '', amount: '', categoryId: '' })
    refresh()
  }

  async function saveBudget(e) {
    e.preventDefault()
    await submitJson('/api/budgets', budget)
    setBudget({ categoryId: '', limit: '' })
    refresh()
  }

  async function importRows(e) {
    e.preventDefault()
    const rows = parseCsv(importText, categories)
    if (!rows.length) {
      setError('No pude leer transacciones desde el texto pegado.')
      return
    }
    await submitJson('/api/imports', { fileName: 'extracto-pegado.csv', fileType: 'text/csv', rows })
    setError('')
    refresh()
  }

  async function submitJson(url, body) {
    setError('')
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body)
    })
    const payload = await res.json()
    if (!res.ok) {
      setError(payload.error || 'No se pudo guardar')
      throw new Error(payload.error || 'No se pudo guardar')
    }
    return payload
  }

  if (!data) return <div style={{padding:24, fontFamily:'Inter, Arial, sans-serif'}}>Cargando...</div>

  return (
    <div style={{fontFamily:'Inter, Arial, sans-serif', minHeight: '100vh', background:'#f6f7fb', color: '#172033'}}>
      <main style={{maxWidth: 1180, margin: '0 auto', padding: 24}}>
        <header style={{display:'flex', justifyContent:'space-between', gap: 16, alignItems:'center', marginBottom: 24}}>
          <div>
            <p style={{margin: 0, color: '#667085'}}>Sesion activa</p>
            <h1 style={{margin: '4px 0 0', fontSize: 30}}>Hola, {data.user.name || data.user.email}</h1>
          </div>
          <button onClick={signout} style={dangerButton}>Cerrar sesion</button>
        </header>

        {error && <div style={{...panelStyle, borderColor: '#fecaca', color: '#991b1b', marginBottom: 16}}>{error}</div>}

        <section style={{display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(220px,1fr))', gap:16}}>
          <Metric title="Saldo total" value={currency.format(data.summary.totalBalance)} />
          <Metric title="Ingresos del mes" value={currency.format(data.summary.monthlyIncome)} />
          <Metric title="Gastos del mes" value={currency.format(data.summary.monthlyExpenses)} />
          <Metric title="Cuentas" value={String(data.accounts.length)} />
        </section>

        <section style={{display: 'grid', gridTemplateColumns: 'minmax(0, 1.2fr) minmax(320px, 0.8fr)', gap: 16, marginTop: 16}}>
          <div style={panelStyle}>
            <h2 style={headingStyle}>Actividad reciente</h2>
            <div style={{display: 'grid', gap: 10}}>
              {data.recentTransactions.length === 0 && <p style={emptyStyle}>Sin movimientos todavia.</p>}
              {data.recentTransactions.map(tx => (
                <div key={tx.id} style={{display: 'grid', gridTemplateColumns: '1fr auto', gap: 12, padding: '12px 0', borderBottom: '1px solid #edf0f5'}}>
                  <div>
                    <strong>{tx.description}</strong>
                    <p style={{margin: '4px 0 0', color: '#667085'}}>{new Date(tx.date).toLocaleDateString()} · {tx.category}</p>
                  </div>
                  <strong style={{color: tx.amount < 0 ? '#b42318' : '#047857'}}>{currency.format(tx.amount)}</strong>
                </div>
              ))}
            </div>
          </div>

          <form onSubmit={saveTransaction} style={panelStyle}>
            <h2 style={headingStyle}>Nuevo movimiento</h2>
            <input type="date" value={transaction.date} onChange={e=>setTransaction({...transaction, date:e.target.value})} required style={inputStyle} />
            <input placeholder="Descripcion" value={transaction.description} onChange={e=>setTransaction({...transaction, description:e.target.value})} required style={inputStyle} />
            <input type="number" step="0.01" placeholder="Monto positivo o negativo" value={transaction.amount} onChange={e=>setTransaction({...transaction, amount:e.target.value})} required style={inputStyle} />
            <select value={transaction.categoryId} onChange={e=>setTransaction({...transaction, categoryId:e.target.value})} style={inputStyle}>
              <option value="">Sin categoria</option>
              {categoryOptions}
            </select>
            <button style={primaryButton}>Guardar movimiento</button>
          </form>
        </section>

        <section style={{display: 'grid', gridTemplateColumns: 'minmax(320px, 0.8fr) minmax(0, 1.2fr)', gap: 16, marginTop: 16}}>
          <div style={panelStyle}>
            <h2 style={headingStyle}>Presupuestos</h2>
            {data.budgets.length === 0 && <p style={emptyStyle}>Crea un presupuesto mensual por categoria.</p>}
            {data.budgets.map(item => (
              <div key={item.id} style={{marginBottom: 14}}>
                <div style={{display: 'flex', justifyContent: 'space-between', gap: 12}}>
                  <strong>{item.category}</strong>
                  <span style={{color: item.alert ? '#b42318' : '#536174'}}>{item.percent}%</span>
                </div>
                <div style={{height: 8, background: '#edf0f5', borderRadius: 999, marginTop: 8, overflow: 'hidden'}}>
                  <div style={{height: '100%', width: `${Math.min(item.percent, 100)}%`, background: item.alert ? '#ef4444' : '#2563eb'}} />
                </div>
                <p style={{margin: '6px 0 0', color: '#667085'}}>{currency.format(item.spent)} de {currency.format(item.limit)}</p>
              </div>
            ))}
            <form onSubmit={saveBudget} style={{display: 'grid', gap: 10, marginTop: 16}}>
              <select value={budget.categoryId} onChange={e=>setBudget({...budget, categoryId:e.target.value})} required style={inputStyle}>
                <option value="">Categoria</option>
                {categoryOptions}
              </select>
              <input type="number" step="0.01" placeholder="Limite mensual" value={budget.limit} onChange={e=>setBudget({...budget, limit:e.target.value})} required style={inputStyle} />
              <button style={secondaryButton}>Crear presupuesto</button>
            </form>
          </div>

          <form onSubmit={importRows} style={panelStyle}>
            <h2 style={headingStyle}>Importar extracto</h2>
            <p style={{marginTop: 0, color: '#667085'}}>Pega CSV con columnas: date, description, amount, category. Usa montos negativos para gastos.</p>
            <textarea value={importText} onChange={e=>setImportText(e.target.value)} rows={8} style={{...inputStyle, fontFamily: 'monospace', resize: 'vertical'}} />
            <button style={primaryButton}>Importar movimientos</button>
          </form>
        </section>

        <section style={{...panelStyle, marginTop: 16}}>
          <h2 style={headingStyle}>Metas</h2>
          {data.goals.length === 0 && <p style={emptyStyle}>Sin metas configuradas. El modelo y el dashboard ya estan listos para mostrarlas cuando se creen.</p>}
          {data.goals.map(goal => {
            const percent = goal.targetAmount > 0 ? Math.round((goal.currentAmount / goal.targetAmount) * 100) : 0
            return <div key={goal.id}><strong>{goal.name}</strong><p>{percent}% · {currency.format(goal.currentAmount)} de {currency.format(goal.targetAmount)}</p></div>
          })}
        </section>
      </main>
    </div>
  )
}

function Metric({ title, value }) {
  return (
    <div style={panelStyle}>
      <p style={{margin: 0, color: '#667085'}}>{title}</p>
      <strong style={{display: 'block', fontSize: 26, marginTop: 8}}>{value}</strong>
    </div>
  )
}

function parseCsv(text, categories) {
  const lines = text.split(/\r?\n/).map(line => line.trim()).filter(Boolean)
  const body = lines[0]?.toLowerCase().includes('date') ? lines.slice(1) : lines
  return body.map(line => {
    const [date, description, amount, categoryName] = line.split(',').map(value => value?.trim())
    const category = categories.find(item => item.name.toLowerCase() === String(categoryName || '').toLowerCase())
    if (!date || !description || Number.isNaN(Number(amount))) return null
    return { date, description, amount: Number(amount), categoryId: category?.id || null }
  }).filter(Boolean)
}

function today() {
  return new Date().toISOString().slice(0, 10)
}

const panelStyle = { background:'#fff', border:'1px solid #e1e5ee', borderRadius:8, padding:18, boxShadow:'0 10px 30px rgba(23,32,51,0.05)' }
const headingStyle = { marginTop: 0, fontSize: 20 }
const emptyStyle = { color: '#667085', marginBottom: 0 }
const inputStyle = { width:'100%', boxSizing:'border-box', padding:10, borderRadius:8, border:'1px solid #d0d5dd', marginBottom:10, background: '#fff' }
const primaryButton = { width:'100%', padding:12, borderRadius:8, border:'none', background:'#172033', color:'#fff', fontWeight:700, cursor:'pointer' }
const secondaryButton = { width:'100%', padding:12, borderRadius:8, border:'1px solid #172033', background:'#fff', color:'#172033', fontWeight:700, cursor:'pointer' }
const dangerButton = { padding:'10px 12px', borderRadius:8, background:'#ef4444', color:'#fff', border:'none', fontWeight:700, cursor:'pointer' }
