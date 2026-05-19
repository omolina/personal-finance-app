import { requireUser } from '../../lib/auth'
import { prisma } from '../../lib/prisma'

export default async function handler(req, res) {
  const user = await requireUser(req, res)
  if (!user) return

  if (req.method === 'GET') {
    const categories = await prisma.category.findMany({ where: { userId: user.id }, orderBy: { name: 'asc' } })
    return res.status(200).json({ categories })
  }

  if (req.method === 'POST') {
    const { name } = req.body || {}
    if (!name) return res.status(400).json({ error: 'El nombre es obligatorio' })
    const category = await prisma.category.create({ data: { userId: user.id, name: String(name).trim() } })
    return res.status(201).json({ category })
  }

  res.status(405).json({ error: 'Metodo no permitido' })
}
