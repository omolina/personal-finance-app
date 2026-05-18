import React, { useEffect, useState } from 'react'

export default function App() {
  const [status, setStatus] = useState('loading')

  useEffect(() => {
    fetch('/api/health')
      .then(r => r.json())
      .then(d => setStatus(d.status))
      .catch(() => setStatus('offline'))
  }, [])

  return (
    <div style={{fontFamily: 'system-ui, sans-serif', padding: 24}}>
      <h1>Personal Finance App (Demo)</h1>
      <p>Server status: <strong>{status}</strong></p>
      <p>This is a minimal Vite + React frontend that queries the Express API.</p>
    </div>
  )
}
