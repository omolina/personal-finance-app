import { requireUser } from '../../lib/auth'
import { inferTransactionType, normalizeAmount } from '../../lib/finance'
import { prisma } from '../../lib/prisma'

export default async function handler(req, res) {
  const user = await requireUser(req, res)
  if (!user) return

  if (req.method === 'POST') {
    const { accountId, categoryId, date, description, amount } = req.body || {}
    if (!date || !description || amount == null) {
      return res.status(400).json({ error: 'Fecha, descripcion y monto son obligatorios' })
    }

    const account = accountId
      ? await prisma.account.findFirst({ where: { id: Number(accountId), userId: user.id } })
      : await prisma.account.findFirst({ where: { userId: user.id }, orderBy: { createdAt: 'asc' } })

    if (!account) return res.status(404).json({ error: 'Cuenta no encontrada' })

    const numericAmount = Number(amount)
    const type = inferTransactionType(numericAmount)

    const transaction = await prisma.transaction.create({
      data: {
        accountId: account.id,
        categoryId: categoryId ? Number(categoryId) : null,
        date: new Date(date),
        description: String(description).trim(),
        amount: normalizeAmount(numericAmount, type),
        currency: account.currency,
        type
      }
    })

    return res.status(201).json({ transaction })
  }

  res.status(405).json({ error: 'Metodo no permitido' })
}
