const kzt = new Intl.NumberFormat('ru-KZ', {
  style: 'currency',
  currency: 'KZT',
  maximumFractionDigits: 0,
})

export const formatPrice = (value: number) => kzt.format(value)
