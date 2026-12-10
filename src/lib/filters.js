const newest = (a, b) => b.postedOn.localeCompare(a.postedOn) || b.id - a.id

const sorters = {
  newest,
  price_asc: (a, b) => a.price - b.price || newest(a, b),
  price_desc: (a, b) => b.price - a.price || newest(a, b),
}

export function filterProperties(list, f = {}) {
  const locality = (f.locality || '').trim().toLowerCase()

  const result = list.filter(
    (p) =>
      (!f.type || p.type === f.type) &&
      (!f.city || p.city === f.city) &&
      (!locality || p.locality.toLowerCase().includes(locality)) &&
      (!f.minPrice || p.price >= Number(f.minPrice)) &&
      (!f.maxPrice || p.price <= Number(f.maxPrice)) &&
      (!f.bhk || (f.bhk === '4' ? p.bhk >= 4 : p.bhk === Number(f.bhk))) &&
      (!f.propertyType || p.propertyType === f.propertyType) &&
      (!f.furnishing || p.furnishing === f.furnishing),
  )

  return result.sort(sorters[f.sort] || newest)
}
