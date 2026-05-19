export function toNumber(value) {
  if (value == null) return 0
  return Number(value)
}

export function monthRange(date = new Date()) {
  const start = new Date(Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), 1))
  const end = new Date(Date.UTC(date.getUTCFullYear(), date.getUTCMonth() + 1, 0, 23, 59, 59, 999))
  return { start, end }
}

export function normalizeAmount(amount, type) {
  const numericAmount = Math.abs(Number(amount || 0))
  return type === 'expense' ? -numericAmount : numericAmount
}

export function inferTransactionType(amount) {
  return Number(amount) < 0 ? 'expense' : 'income'
}
