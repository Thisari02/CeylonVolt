export function formatCurrency(value: number): string {
  return new Intl.NumberFormat('en-LK', {
    style: 'currency',
    currency: 'LKR',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value);
}

export function formatNumber(value: number, maximumFractionDigits = 2): string {
  return new Intl.NumberFormat('en-LK', {
    minimumFractionDigits: 0,
    maximumFractionDigits,
  }).format(value);
}

export function formatRegimeLabel(regime: string): string {
  if (regime === 'low-consumption') {
    return 'Low Consumption';
  }

  if (regime === 'standard-consumption') {
    return 'Standard Consumption';
  }

  return 'High Consumption';
}
