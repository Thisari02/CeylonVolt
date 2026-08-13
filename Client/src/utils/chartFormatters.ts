export function formatChartDateLabel(isoDate: string): string {
  const date = new Date(isoDate);
  if (Number.isNaN(date.getTime())) {
    return 'Unknown';
  }

  return new Intl.DateTimeFormat('en-LK', {
    month: 'short',
    day: '2-digit',
  }).format(date);
}

export function formatChartCurrency(value: number): string {
  return `LKR ${new Intl.NumberFormat('en-LK', {
    maximumFractionDigits: 0,
  }).format(value)}`;
}
