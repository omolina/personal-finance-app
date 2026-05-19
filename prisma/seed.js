const { PrismaClient } = require('../apps/web/node_modules/@prisma/client')
const bcrypt = require('../apps/web/node_modules/bcryptjs')
const prisma = new PrismaClient()

async function main() {
  const email = 'demo@example.com'
  let user = await prisma.user.findUnique({
    where: { email },
    include: { accounts: true, categories: true, goals: true }
  })

  if (!user) {
    const hashed = await bcrypt.hash('password123', 10)
    user = await prisma.user.create({
      data: {
        name: 'Usuario Demo',
        email,
        password: hashed,
        categories: {
          create: [
            { name: 'Ingresos' },
            { name: 'Comida' },
            { name: 'Vivienda' },
            { name: 'Transporte' },
            { name: 'Ahorro' }
          ]
        },
        accounts: {
          create: {
            name: 'Cuenta principal',
            bankName: 'Banco Demo',
            accountNumber: '**** 1234',
            currency: 'USD'
          }
        },
        goals: {
          create: {
            name: 'Fondo de emergencia',
            targetAmount: 5000,
            currentAmount: 1250,
            targetDate: new Date('2026-12-31')
          }
        }
      },
      include: { accounts: true, categories: true }
    })
    console.log('Dummy user created:', email)
  } else {
    user = await prisma.user.update({
      where: { id: user.id },
      data: {
        name: user.name || 'Usuario Demo'
      },
      include: { accounts: true, categories: true, goals: true }
    })
    console.log('Dummy user already exists')
  }

  const categoryNames = ['Ingresos', 'Comida', 'Vivienda', 'Transporte', 'Ahorro']
  for (const name of categoryNames) {
    await prisma.category.upsert({
      where: { userId_name: { userId: user.id, name } },
      update: {},
      create: { userId: user.id, name }
    })
  }

  let account = await prisma.account.findFirst({ where: { userId: user.id }, orderBy: { createdAt: 'asc' } })
  if (!account) {
    account = await prisma.account.create({
      data: {
        userId: user.id,
        name: 'Cuenta principal',
        bankName: 'Banco Demo',
        accountNumber: '**** 1234',
        currency: 'USD'
      }
    })
  }

  const categories = await prisma.category.findMany({ where: { userId: user.id } })
  const categoryByName = Object.fromEntries(categories.map((category) => [category.name, category]))
  const now = new Date()
  const periodStart = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), 1))
  const periodEnd = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth() + 1, 0, 23, 59, 59, 999))

  const existingBudgets = await prisma.budget.count({ where: { userId: user.id } })
  if (existingBudgets === 0) {
    await prisma.budget.createMany({
      data: [
        { userId: user.id, categoryId: categoryByName.Comida.id, periodStart, periodEnd, limit: 450 },
        { userId: user.id, categoryId: categoryByName.Transporte.id, periodStart, periodEnd, limit: 180 }
      ]
    })
  }

  const existingTransactions = await prisma.transaction.count({ where: { accountId: account.id } })
  if (existingTransactions === 0) {
    await prisma.transaction.createMany({
      data: [
        {
          accountId: account.id,
          categoryId: categoryByName.Ingresos.id,
          date: new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), 1)),
          description: 'Sueldo',
          amount: 2800,
          currency: 'USD',
          type: 'income'
        },
        {
          accountId: account.id,
          categoryId: categoryByName.Comida.id,
          date: new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), 3)),
          description: 'Supermercado',
          amount: -96.35,
          currency: 'USD',
          type: 'expense'
        },
        {
          accountId: account.id,
          categoryId: categoryByName.Transporte.id,
          date: new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), 5)),
          description: 'Metro y bus',
          amount: -38.2,
          currency: 'USD',
          type: 'expense'
        },
        {
          accountId: account.id,
          categoryId: categoryByName.Vivienda.id,
          date: new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), 7)),
          description: 'Arriendo',
          amount: -850,
          currency: 'USD',
          type: 'expense'
        }
      ]
    })
  }

  const existingGoals = await prisma.goal.count({ where: { userId: user.id } })
  if (existingGoals === 0) {
    await prisma.goal.create({
      data: {
        userId: user.id,
        name: 'Fondo de emergencia',
        targetAmount: 5000,
        currentAmount: 1250,
        targetDate: new Date('2026-12-31')
      }
    })
  }

  console.log('Demo data ready:', email)
}

main()
  .catch(e => { console.error(e); process.exit(1) })
  .finally(() => prisma.$disconnect())
