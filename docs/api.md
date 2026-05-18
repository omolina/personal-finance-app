# API Documentation

Base URL: / (server runs at http://localhost:4000)

## Auth

- POST /api/auth/register
  - Body: { name?, email, password }
  - Response: { user: { id, email, name }, token }

- POST /api/auth/login
  - Body: { email, password }
  - Response: { user: { id, email, name }, token }

## Transactions

- GET /api/transactions
  - Auth: Bearer <token>
  - Response: [Transaction]

- POST /api/transactions
  - Auth: Bearer <token>
  - Body: { accountId?, date, description, amount, currency, type, categoryId? }
  - Response: Transaction

- POST /api/transactions/import
  - Auth: Bearer <token>
  - Multipart form-data: file (XLSX or CSV)
  - Response: { imported: number, batchId }

## Budgets

- GET /api/budgets
  - Auth: Bearer <token>

- POST /api/budgets
  - Auth: Bearer <token>
  - Body: { categoryId, periodStart, periodEnd, limit }


## Notes

- The project uses Prisma with SQLite for local development (prisma/dev.db).
- Run locally:
  - npm --prefix apps/server install
  - npx prisma db push --schema=prisma/schema.prisma
  - npm --prefix apps/server start

