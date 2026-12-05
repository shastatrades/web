// web/src/lib/toUSD.ts

export function toUSD(value: number): string {
  const hasFraction = !Number.isInteger(value)

  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: hasFraction ? 2 : 0,
    maximumFractionDigits: hasFraction ? 2 : 0,
  }).format(value)
}
