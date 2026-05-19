import { useState } from 'react'
import { useRouter } from 'next/router'

export default function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [name, setName] = useState('')
  const [mode, setMode] = useState('login')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const router = useRouter()

  async function submit(e) {
    e.preventDefault()
    setLoading(true)
    setError('')
    try {
      const res = await fetch(`/api/auth/${mode === 'login' ? 'login' : 'register'}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, password })
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error || 'No se pudo iniciar sesion')
      router.push('/dashboard')
    } catch (err) {
      setError(err.message || 'Error')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div style={{fontFamily: 'Inter, Arial, sans-serif', minHeight: '100vh', display: 'grid', placeItems: 'center', background: '#f6f7fb', padding: 24}}>
      <section style={{width: '100%', maxWidth: 460, padding: 28, background: '#fff', boxShadow: '0 18px 50px rgba(23,32,51,0.08)', borderRadius: 8, border: '1px solid #e1e5ee'}}>
      <h1 style={{marginTop:0, fontSize: 28}}>{mode === 'login' ? 'Iniciar sesion' : 'Crear cuenta'}</h1>
      <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, marginBottom: 18}}>
        <button type="button" onClick={() => setMode('login')} style={tabStyle(mode === 'login')}>Entrar</button>
        <button type="button" onClick={() => setMode('register')} style={tabStyle(mode === 'register')}>Registro</button>
      </div>
      <form onSubmit={submit}>
        {mode === 'register' && (
          <>
            <label style={labelStyle}>Nombre</label>
            <input value={name} onChange={e=>setName(e.target.value)} style={inputStyle} />
          </>
        )}
        <label style={labelStyle}>Email</label>
        <input type="email" value={email} onChange={e=>setEmail(e.target.value)} required style={inputStyle} />
        <label style={labelStyle}>Contrasena</label>
        <input type="password" value={password} onChange={e=>setPassword(e.target.value)} required minLength={8} style={inputStyle} />
        {error && <div style={{color:'crimson', marginBottom:12}}>{error}</div>}
        <button type="submit" disabled={loading} style={{width:'100%', padding:12, borderRadius:8, background:'#172033', color:'#fff', border:'none', fontWeight: 700}}>
          {loading ? 'Procesando...' : mode === 'login' ? 'Entrar' : 'Crear cuenta'}
        </button>
      </form>
      <p style={{marginTop:16, color:'#667085'}}>Demo: demo@example.com / password123</p>
      </section>
    </div>
  )
}

const labelStyle = { display:'block', marginBottom:8, fontWeight: 700, color: '#344054' }
const inputStyle = { width:'100%', boxSizing: 'border-box', padding:10, marginBottom:14, borderRadius:8, border:'1px solid #d0d5dd' }
function tabStyle(active) {
  return {
    padding: 10,
    borderRadius: 8,
    border: active ? '1px solid #172033' : '1px solid #d0d5dd',
    background: active ? '#172033' : '#fff',
    color: active ? '#fff' : '#172033',
    fontWeight: 700,
    cursor: 'pointer'
  }
}
