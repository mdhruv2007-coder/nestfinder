import { Link } from 'react-router'
import properties from '../data/properties.json'
import { useApp } from '../lib/AppContext'
import { formatPrice, pricePerSqft } from '../lib/format'
import { CheckIcon, CloseIcon, CompareIcon } from '../components/Icons'

// ids holding the lowest / highest value; none when fewer than 2 items or all tied
function bestIds(items, getValue, pick) {
  if (items.length < 2) return []
  const values = items.map(getValue)
  const finite = values.filter(Number.isFinite)
  if (!finite.length) return []
  const target = pick(...finite)
  if (finite.length === items.length && values.every((v) => v === target)) return []
  return items.filter((_, i) => values[i] === target).map((p) => p.id)
}

const perSqft = (p) => (p.type === 'buy' && p.area ? p.price / p.area : NaN)

const rows = [
  ['Price', (p) => formatPrice(p), (items) => bestIds(items, (p) => p.price, Math.min)],
  ['Price/sqft', (p) => pricePerSqft(p), (items) => bestIds(items, perSqft, Math.min)],
  ['Deposit', (p) => (p.deposit ? `₹${p.deposit.toLocaleString('en-IN')}` : '-')],
  ['Locality', (p) => `${p.locality}, ${p.city}`],
  ['BHK', (p) => p.bhk],
  ['Area', (p) => `${p.area} sqft`, (items) => bestIds(items, (p) => p.area, Math.max)],
  ['Furnishing', (p) => p.furnishing],
  ['Type', (p) => p.propertyType],
  ['Amenities', (p) => p.amenities?.join(', ') || '-'],
]

const labelCell = 'sticky left-0 z-10 w-28 border-r border-ink/10 bg-white p-3 text-left font-medium text-ink/60'

export default function Compare() {
  const { compare, toggleCompare, clearCompare } = useApp()
  const items = compare.map((id) => properties.find((p) => p.id === id)).filter(Boolean)

  if (!items.length) {
    return (
      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-16 sm:px-6">
        <div className="mx-auto max-w-md rounded-3xl border border-ink/10 bg-white p-8 text-center shadow-soft">
          <div className="mx-auto grid size-24 place-items-center rounded-full bg-accent/10">
            <span className="grid size-16 place-items-center rounded-full bg-white text-accent shadow-soft">
              <CompareIcon className="size-8" />
            </span>
          </div>
          <h1 className="mt-6 text-2xl font-semibold">Nothing to compare yet</h1>
          <p className="mt-2 text-ink/70">
            Tap Compare on up to 3 properties and see price, area and amenities side by side.
          </p>
          <Link
            to="/search"
            className="mt-6 inline-block rounded-full bg-accent px-6 py-2.5 text-sm font-semibold text-white shadow-soft transition hover:bg-ink"
          >
            Browse properties
          </Link>
        </div>
      </main>
    )
  }

  return (
    <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-6 sm:px-6 sm:py-10">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-3xl font-semibold">Compare properties</h1>
          <p className="mt-1 text-sm text-ink/70">
            {items.length} of 3 selected
            {items.length < 3 && (
              <>
                {' '}
                <Link to="/search" className="font-semibold text-accent underline">Add more</Link>
              </>
            )}
          </p>
        </div>
        <div className="flex items-center gap-3 text-sm">
          {items.length > 1 && (
            <span className="inline-flex items-center gap-1.5 rounded-full bg-highlight/20 px-3 py-1 font-semibold">
              <CheckIcon className="size-4 text-accent" />
              Best value
            </span>
          )}
          <button
            type="button"
            onClick={clearCompare}
            className="rounded-full border border-ink/15 px-4 py-1.5 font-semibold transition hover:border-red-500 hover:text-red-600"
          >
            Clear all
          </button>
        </div>
      </div>

      <div className="mt-6 overflow-x-auto rounded-2xl border border-ink/10 bg-white shadow-soft">
        <table
          className="w-full table-fixed border-separate border-spacing-0 text-sm"
          style={{ minWidth: `${7 + items.length * 14}rem` }}
        >
          <thead>
            <tr className="align-top">
              <th className={labelCell}><span className="sr-only">Property</span></th>
              {items.map((p) => (
                <th key={p.id} className="p-3 text-left font-normal">
                  <div className="relative h-36 overflow-hidden rounded-xl bg-gray-200">
                    {p.images?.[0] && (
                      <img
                        src={p.images[0]}
                        alt=""
                        onError={(e) => (e.currentTarget.style.display = 'none')}
                        className="h-full w-full object-cover"
                      />
                    )}
                    <span className="absolute inset-0 bg-linear-to-t from-ink/60 via-transparent to-transparent" />
                    <span className="absolute bottom-2 left-2 rounded-lg bg-highlight px-2.5 py-0.5 font-display text-base font-semibold text-ink">
                      {formatPrice(p)}
                    </span>
                    <button
                      type="button"
                      aria-label={`Remove ${p.title} from compare`}
                      title="Remove"
                      onClick={() => toggleCompare(p.id)}
                      className="absolute top-2 right-2 grid size-8 place-items-center rounded-full bg-white/90 text-ink shadow-soft transition hover:bg-white hover:text-red-600"
                    >
                      <CloseIcon className="size-4" />
                    </button>
                  </div>
                  <Link
                    to={`/property/${p.id}`}
                    className="mt-2 block text-base leading-snug font-semibold hover:text-accent"
                  >
                    {p.title}
                  </Link>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map(([label, value, best]) => {
              const winners = best ? best(items) : []
              return (
                <tr key={label} className="align-top">
                  <th scope="row" className={`${labelCell} border-t border-ink/10`}>{label}</th>
                  {items.map((p) => {
                    const win = winners.includes(p.id)
                    return (
                      <td
                        key={p.id}
                        className={`border-t border-ink/10 p-3 ${win ? 'bg-highlight/15 font-semibold' : ''}`}
                      >
                        <span className="inline-flex items-start gap-1.5">
                          {value(p)}
                          {win && (
                            <span title="Best value" className="mt-0.5 text-accent">
                              <CheckIcon className="size-4" />
                              <span className="sr-only">Best value</span>
                            </span>
                          )}
                        </span>
                      </td>
                    )
                  })}
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </main>
  )
}
