export function formatMoney(value, currency = 'USD') {
  try { return new Intl.NumberFormat(undefined, { style: 'currency', currency, minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(Number(value || 0)) }
  catch { return `${currency} ${Number(value || 0).toFixed(2)}` }
}
