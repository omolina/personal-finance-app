import { clearSessionCookie } from '../../../lib/auth'

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Metodo no permitido' })
  clearSessionCookie(res)
  res.status(200).json({ ok: true })
}
