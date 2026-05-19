import bcrypt from 'bcryptjs'
import { prisma } from '../../../lib/prisma'
import { setSessionCookie } from '../../../lib/auth'

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Metodo no permitido' })

  const { email, password } = req.body || {}
  if (!email || !password) return res.status(400).json({ error: 'Email y contrasena son obligatorios' })

  const user = await prisma.user.findUnique({ where: { email: String(email).toLowerCase().trim() } })
  if (!user) return res.status(401).json({ error: 'Credenciales invalidas' })

  const passwordMatches = await bcrypt.compare(password, user.password)
  if (!passwordMatches) return res.status(401).json({ error: 'Credenciales invalidas' })

  setSessionCookie(res, user.id)
  res.status(200).json({ user: { id: user.id, email: user.email, name: user.name } })
}
