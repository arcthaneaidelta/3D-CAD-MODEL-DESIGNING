export function formatCurrency(amount: number, currency = 'GBP'): string {
  const symbol = currency === 'USD' ? '$' : currency === 'EUR' ? '€' : '£';
  const abs = Math.abs(Math.round(amount));
  const formatted = abs.toLocaleString('en-GB');
  return amount < 0 ? `-${symbol}${formatted}` : `${symbol}${formatted}`;
}

export function formatPercent(value: number, showSign = true): string {
  const sign = showSign && value > 0 ? '+' : '';
  return `${sign}${value.toFixed(1)}%`;
}

export function calcVariance(current: number, previous: number): {
  diff: number;
  pct: number;
} {
  const diff = current - previous;
  const pct = previous === 0 ? 0 : (diff / Math.abs(previous)) * 100;
  return { diff, pct };
}

export function formatRatio(value: number, suffix = ''): string {
  return `${value.toFixed(2)}${suffix}`;
}
