import { requireUser } from '../../lib/auth'
import { monthRange } from '../../lib/finance'
import { prisma } from '../../lib/prisma'

export default async function handler(req, res) {
  const user = await requireUser(req, res)
  if (!user) return

  if (req.method === 'POST') {
    const { categoryId, limit } = req.body || {}
    if (!categoryId || !limit) return res.status(400).json({ error: 'Categoria y limite son obligatorios' })

    const category = await prisma.category.findFirst({ where: { id: Number(categoryId), userId: user.id } })
    if (!category) return res.status(404).json({ error: 'Categoria no encontrada' })

    const { start, end } = monthRange()
    const budget = await prisma.budget.create({
      data: {
        userId: user.id,
        categoryId: category.id,
        periodStart: start,
        periodEnd: end,
        limit: Number(limit)
      }
    })

    return res.status(201).json({ budget })
  }

  res.status(405).json({ error: 'Metodo no permitido' })
}
