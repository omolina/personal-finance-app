import { requireUser } from '../../lib/auth'
import { monthRange, toNumber } from '../../lib/finance'
import { prisma } from '../../lib/prisma'

export default async function handler(req, res) {
  const user = await requireUser(req, res)
  if (!user) return

  const { start, end } = monthRange()
  const accounts = await prisma.account.findMany({
    where: { userId: user.id },
    include: {
      transactions: {
        orderBy: { date: 'desc' },
        take: 8,
        include: { category: true }
      }
    },
    orderBy: { createdAt: 'asc' }
  })

  const accountIds = accounts.map((account) => account.id)
  const monthTransactions = accountIds.length
    ? await prisma.transaction.findMany({
        where: { accountId: { in: accountIds }, date: { gte: start, lte: end } },
        include: { category: true }
      })
    : []

  const budgets = await prisma.budget.findMany({
    where: { userId: user.id, periodStart: { lte: end }, periodEnd: { gte: start } },
    include: { category: true },
    orderBy: { createdAt: 'asc' }
  })

  const goals = await prisma.goal.findMany({
    where: { userId: user.id },
    orderBy: { createdAt: 'asc' }
  })

  const allTransactions = accounts.flatMap((account) => account.transactions)
  const totalBalance = accounts.reduce((sum, account) => {
    return sum + account.transactions.reduce((accountSum, tx) => accountSum + toNumber(tx.amount), 0)
  }, 0)

  const monthlyIncome = monthTransactions
    .filter((tx) => tx.type === 'income')
    .reduce((sum, tx) => sum + toNumber(tx.amount), 0)
  const monthlyExpenses = Math.abs(
    monthTransactions.filter((tx) => tx.type === 'expense').reduce((sum, tx) => sum + toNumber(tx.amount), 0)
  )

  const budgetProgress = budgets.map((budget) => {
    const spent = Math.abs(
      monthTransactions
        .filter((tx) => tx.categoryId === budget.categoryId && tx.type === 'expense')
        .reduce((sum, tx) => sum + toNumber(tx.amount), 0)
    )
    const limit = toNumber(budget.limit)
    const percent = limit > 0 ? Math.round((spent / limit) * 100) : 0

    return {
      id: budget.id,
      category: budget.category.name,
      spent,
      limit,
      percent,
      alert: percent >= 80
    }
  })

  res.status(200).json({
    user,
    summary: { totalBalance, monthlyIncome, monthlyExpenses },
    accounts: accounts.map((account) => ({
      id: account.id,
      name: account.name,
      bankName: account.bankName,
      currency: account.currency
    })),
    recentTransactions: allTransactions
      .sort((a, b) => new Date(b.date) - new Date(a.date))
      .slice(0, 8)
      .map((tx) => ({
        id: tx.id,
        date: tx.date,
        description: tx.description,
        amount: toNumber(tx.amount),
        type: tx.type,
        category: tx.category?.name || 'Sin categoria'
      })),
    budgets: budgetProgress,
    goals: goals.map((goal) => ({
      id: goal.id,
      name: goal.name,
      targetAmount: toNumber(goal.targetAmount),
      currentAmount: toNumber(goal.currentAmount),
      targetDate: goal.targetDate
    }))
  })
}
