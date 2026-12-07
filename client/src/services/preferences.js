export const DEFAULT_PREFERENCES = {
  monthlyBudget: 1000,
  currency: 'USD',
  theme: 'light'
}

export function formatMoney(amount, currency = 'USD') {
  return new Intl.NumberFormat(undefined, {
    style: 'currency',
    currency,
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  }).format(Number(amount || 0))
}
