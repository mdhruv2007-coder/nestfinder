import { useState } from 'react'
import { useNavigate } from 'react-router'
import properties from '../data/properties.json'
import { PinIcon } from './Icons'

const cities = [...new Set(properties.map((p) => p.city))]

export default function SearchBar({ initial }) {
  const navigate = useNavigate()
  const [type, setType] = useState(initial?.type || 'buy')
  const [city, setCity] = useState(initial?.city || '')
  const [locality, setLocality] = useState(initial?.locality || '')

  const localities = [
    ...new Set(properties.filter((p) => !city || p.city === city).map((p) => p.locality)),
  ]

  function handleSubmit(e) {
    e.preventDefault()
    const params = new URLSearchParams({ type })
    if (city) params.set('city', city)
    if (locality.trim()) params.set('locality', locality.trim())
    navigate(`/search?${params}`)
  }

  const field = 'h-12 rounded-xl border border-ink/15 bg-white text-ink'

  return (
    <form onSubmit={handleSubmit} className="flex w-full flex-col gap-3 text-ink">
      <div className="flex gap-1 self-start rounded-full border border-ink/10 bg-white p-1">
        {['buy', 'rent'].map((t) => (
          <button
            key={t}
            type="button"
            aria-pressed={type === t}
            onClick={() => setType(t)}
            className={`rounded-full px-6 py-1.5 text-sm font-semibold transition ${
              type === t ? 'bg-accent text-white' : 'hover:bg-accent/10'
            }`}
          >
            {t === 'buy' ? 'Buy' : 'Rent'}
          </button>
        ))}
      </div>
      <div className="flex flex-col gap-2 sm:flex-row">
        <select
          aria-label="City"
          value={city}
          onChange={(e) => {
            setCity(e.target.value)
            setLocality('')
          }}
          className={`${field} px-3`}
        >
          <option value="">All cities</option>
          {cities.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
        <div className="relative min-w-0 sm:flex-1">
          <PinIcon className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-accent" />
          <input
            aria-label="Locality"
            placeholder="Locality (optional)"
            list="locality-options"
            value={locality}
            onChange={(e) => setLocality(e.target.value)}
            className={`${field} w-full pr-3 pl-9`}
          />
        </div>
        <datalist id="locality-options">
          {localities.map((l) => (
            <option key={l} value={l} />
          ))}
        </datalist>
        <button type="submit" className="h-12 rounded-xl bg-accent px-8 font-semibold text-white transition hover:brightness-110">
          Search
        </button>
      </div>
    </form>
  )
}
