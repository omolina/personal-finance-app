import { requireUser } from '../../lib/auth'
import { inferTransactionType, normalizeAmount } from '../../lib/finance'
import { prisma } from '../../lib/prisma'

export default async function handler(req, res) {
  const user = await requireUser(req, res)
  if (!user) return

  if (req.method !== 'POST') return res.status(405).json({ error: 'Metodo no permitido' })

  const { fileName = 'importacion-manual.csv', fileType = 'text/csv', rows = [] } = req.body || {}
  if (!Array.isArray(rows) || rows.length === 0) return res.status(400).json({ error: 'No hay transacciones para importar' })

  const account = await prisma.account.findFirst({ where: { userId: user.id }, orderBy: { createdAt: 'asc' } })
  if (!account) return res.status(404).json({ error: 'Cuenta no encontrada' })

  const batch = await prisma.importBatch.create({
    data: {
      userId: user.id,
      fileName,
      fileType,
      importedAt: new Date(),
      status: 'completed'
    }
  })

  const created = await prisma.$transaction(
    rows.map((row) => {
      const amount = Number(row.amount)
      const type = inferTransactionType(amount)
      return prisma.transaction.create({
        data: {
          accountId: account.id,
          importBatchId: batch.id,
          categoryId: row.categoryId ? Number(row.categoryId) : null,
          date: new Date(row.date),
          description: String(row.description || '').trim(),
          amount: normalizeAmount(amount, type),
          currency: account.currency,
          type
        }
      })
    })
  )

  res.status(201).json({ batch, imported: created.length })
}
