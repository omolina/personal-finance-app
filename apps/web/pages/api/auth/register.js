import bcrypt from 'bcryptjs'
import { prisma } from '../../../lib/prisma'
import { setSessionCookie } from '../../../lib/auth'

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Metodo no permitido' })

  const { name, email, password } = req.body || {}
  const normalizedEmail = String(email || '').toLowerCase().trim()

  if (!normalizedEmail || !password) return res.status(400).json({ error: 'Email y contrasena son obligatorios' })
  if (String(password).length < 8) return res.status(400).json({ error: 'La contrasena debe tener al menos 8 caracteres' })

  const passwordHash = await bcrypt.hash(password, 10)

  try {
    const user = await prisma.user.create({
      data: {
        name: name ? String(name).trim() : null,
        email: normalizedEmail,
        password: passwordHash,
        categories: {
          create: [
            { name: 'Vivienda' },
            { name: 'Comida' },
            { name: 'Transporte' },
            { name: 'Ingresos' },
            { name: 'Ahorro' }
          ]
        },
        accounts: {
          create: { name: 'Cuenta principal', bankName: 'Manual', currency: 'USD' }
        }
      }
    })

    setSessionCookie(res, user.id)
    res.status(201).json({ user: { id: user.id, email: user.email, name: user.name } })
  } catch (error) {
    if (error.code === 'P2002') return res.status(409).json({ error: 'Ese email ya esta registrado' })
    throw error
  }
}
