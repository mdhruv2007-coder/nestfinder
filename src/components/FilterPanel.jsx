import { CloseIcon } from './Icons'

const budgets = {
  rent: [15000, 25000, 40000, 60000, 100000],
  buy: [5000000, 7500000, 10000000, 15000000, 20000000, 30000000],
}

function budgetLabel(n) {
  if (n >= 10000000) return `₹${n / 10000000} Cr`
  if (n >= 100000) return `₹${n / 100000} Lakh`
  return `₹${n.toLocaleString('en-IN')}`
}

const chipLabels = {
  city: (v) => v,
  locality: (v) => `Locality: ${v}`,
  minPrice: (v) => `Min ${budgetLabel(Number(v))}`,
  maxPrice: (v) => `Max ${budgetLabel(Number(v))}`,
  bhk: (v) => (v === '4' ? '4+ BHK' : `${v} BHK`),
  propertyType: (v) => v,
  furnishing: (v) => (v === 'Unfurnished' ? v : `${v} furnished`),
}

// removable chips for every active filter
export function FilterChips({ filters, onChange, onClearAll }) {
  const chips = Object.keys(chipLabels).filter((k) => filters[k])
  if (chips.length === 0) return null

  return (
    <div className="mb-4 flex flex-wrap items-center gap-2">
      {chips.map((key) => {
        const label = chipLabels[key](filters[key])
        return (
          <button
            key={key}
            type="button"
            aria-label={`Remove filter ${label}`}
            onClick={() => onChange(key, '')}
            className="inline-flex items-center gap-1.5 rounded-full border border-accent/20 bg-accent/10 py-1 pr-2 pl-3 text-sm font-semibold text-accent transition hover:bg-accent/20"
          >
            {label}
            <CloseIcon className="size-3.5" />
          </button>
        )
      })}
      <button type="button" onClick={onClearAll} className="px-1 text-sm font-semibold text-ink/60 underline hover:text-accent">
        Clear all
      </button>
    </div>
  )
}

function Select({ label, name, value, any, options, onChange }) {
  return (
    <label className="flex min-w-0 flex-col gap-1 text-xs text-ink/60">
      {label}
      <select
        value={value || ''}
        onChange={(e) => onChange(name, e.target.value)}
        className="w-full rounded-full border border-ink/15 bg-white px-3 py-2 text-sm text-ink"
      >
        <option value="">{any}</option>
        {options.map(([v, text]) => (
          <option key={v} value={v}>{text}</option>
        ))}
      </select>
    </label>
  )
}

// click a selected pill again to clear it
function Pills({ label, name, value, options, onChange }) {
  return (
    <fieldset className="min-w-0">
      <legend className="mb-2 text-sm font-bold">{label}</legend>
      <div className="flex flex-wrap gap-2">
        {options.map(([v, text]) => (
          <button
            key={v}
            type="button"
            aria-pressed={value === v}
            onClick={() => onChange(name, value === v ? '' : v)}
            className={`rounded-full border px-3 py-1.5 text-sm font-semibold transition ${
              value === v ? 'border-accent bg-accent text-white' : 'border-ink/15 bg-white hover:border-accent hover:text-accent'
            }`}
          >
            {text}
          </button>
        ))}
      </div>
    </fieldset>
  )
}

export default function FilterPanel({ filters, onChange }) {
  const amounts = budgets[filters.type] || budgets.buy
  const min = Number(filters.minPrice) || 0
  const max = Number(filters.maxPrice) || Infinity
  const toOptions = (list) => list.map((n) => [String(n), budgetLabel(n)])
  const same = (list) => list.map((v) => [v, v])

  return (
    <div className="flex flex-col gap-5">
      <fieldset className="min-w-0">
        <legend className="mb-2 text-sm font-bold">Budget</legend>
        <div className="grid grid-cols-2 gap-2">
          <Select label="Min" name="minPrice" value={filters.minPrice} any="No min"
            options={toOptions(amounts.filter((n) => n < max))} onChange={onChange} />
          <Select label="Max" name="maxPrice" value={filters.maxPrice} any="No max"
            options={toOptions(amounts.filter((n) => n > min))} onChange={onChange} />
        </div>
      </fieldset>
      <Pills label="BHK" name="bhk" value={filters.bhk}
        options={[['1', '1 BHK'], ['2', '2 BHK'], ['3', '3 BHK'], ['4', '4+ BHK']]} onChange={onChange} />
      <Pills label="Property type" name="propertyType" value={filters.propertyType}
        options={same(['Apartment', 'Villa', 'Independent House'])} onChange={onChange} />
      <Pills label="Furnishing" name="furnishing" value={filters.furnishing}
        options={same(['Unfurnished', 'Semi', 'Full'])} onChange={onChange} />
    </div>
  )
}
