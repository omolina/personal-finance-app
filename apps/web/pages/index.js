export default function Home() {
  return (
    <div style={{fontFamily: 'Inter, Arial, sans-serif', minHeight: '100vh', background: '#f6f7fb', color: '#172033'}}>
      <main style={{maxWidth: 1040, margin: '0 auto', padding: '64px 24px'}}>
        <section style={{display: 'grid', gridTemplateColumns: 'minmax(0, 1.1fr) minmax(280px, 0.9fr)', gap: 32, alignItems: 'center'}}>
          <div>
            <p style={{margin: 0, color: '#1d4ed8', fontWeight: 700}}>MVP operativo</p>
            <h1 style={{fontSize: 48, lineHeight: 1, margin: '14px 0 18px', letterSpacing: 0}}>Personal Finance App</h1>
            <p style={{fontSize: 18, color: '#536174', lineHeight: 1.6, margin: 0}}>
              Gestiona cuentas, importa movimientos, clasifica gastos y revisa presupuestos mensuales desde un dashboard privado.
            </p>
            <div style={{display: 'flex', gap: 12, marginTop: 28, flexWrap: 'wrap'}}>
              <a href="/login" style={{padding: '12px 16px', background: '#172033', color: '#fff', borderRadius: 8, textDecoration: 'none', fontWeight: 700}}>Entrar</a>
              <a href="/dashboard" style={{padding: '12px 16px', background: '#fff', color: '#172033', borderRadius: 8, textDecoration: 'none', fontWeight: 700, border: '1px solid #d9deea'}}>Dashboard</a>
            </div>
          </div>
          <div style={{background: '#fff', border: '1px solid #e1e5ee', borderRadius: 8, padding: 24, boxShadow: '0 18px 50px rgba(23,32,51,0.08)'}}>
            <h2 style={{marginTop: 0}}>Datos demo</h2>
            <p style={{color: '#536174'}}>Luego de ejecutar el seed puedes usar:</p>
            <p><strong>Email:</strong> <code>demo@example.com</code></p>
            <p><strong>Contrasena:</strong> <code>password123</code></p>
            <p style={{marginBottom: 0}}>Estado API: <a href="/api/health">/api/health</a></p>
          </div>
        </section>
      </main>
    </div>
  )
}
