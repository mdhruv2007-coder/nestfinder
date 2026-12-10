const inr = (n) => '₹' + Math.round(n).toLocaleString('en-IN')
const short = (n) => Number(n.toFixed(2)).toString()

export function formatPrice(property) {
  const { price, type } = property
  if (type === 'rent') return `${inr(price)}/month`
  if (price >= 10000000) return `₹${short(price / 10000000)} Cr`
  if (price >= 100000) return `₹${short(price / 100000)} Lakh`
  return inr(price)
}

export function pricePerSqft(property) {
  const { price, area, type } = property
  if (type !== 'buy' || !area) return '-'
  return `${inr(price / area)}/sqft`
}
