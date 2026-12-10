import { useEffect, useRef, useState } from 'react'
import { useSearchParams } from 'react-router'
import FilterPanel, { FilterChips } from '../components/FilterPanel'
import { CloseIcon } from '../components/Icons'
import PropertyCard from '../components/PropertyCard'
import SearchBar from '../components/SearchBar'
import properties from '../data/properties.json'
import { filterProperties } from '../lib/filters'

const keys = ['type', 'city', 'locality', 'minPrice', 'maxPrice', 'bhk', 'propertyType', 'furnishing', 'sort']
const panelKeys = ['minPrice', 'maxPrice', 'bhk', 'propertyType', 'furnishing']
const chipKeys = ['city', 'locality', ...panelKeys]
const empty = (list) => Object.fromEntries(list.map((k) => [k, '']))

function EmptyArt() {
  return (
    <svg viewBox="0 0 160 120" aria-hidden="true" className="mx-auto w-40">
      <ellipse cx="80" cy="106" rx="68" ry="7" className="fill-ink/5" />
      <path d="M30 56 70 24l40 32v48H30Z" className="fill-accent/10 stroke-accent" strokeWidth="3" strokeLinejoin="round" />
      <path d="M60 104V80h20v24" className="fill-white stroke-accent" strokeWidth="3" strokeLinejoin="round" />
      <circle cx="108" cy="66" r="20" className="fill-white stroke-highlight" strokeWidth="5" />
      <path d="m123 81 17 17" className="stroke-highlight" strokeWidth="7" strokeLinecap="round" />
    </svg>
  )
}

export default function Search() {
  const [params, setParams] = useSearchParams()
  const [open, setOpen] = useState(false)
  const sheet = useRef(null)

  const filters = Object.fromEntries(keys.map((k) => [k, params.get(k) || '']))
  filters.type = filters.type === 'rent' ? 'rent' : 'buy'
  const { type, city, locality } = filters

  const results = filterProperties(properties, filters)
  const count = `${results.length} ${results.length === 1 ? 'result' : 'results'}`
  const active = panelKeys.filter((k) => filters[k]).length
  const filtered = chipKeys.some((k) => filters[k])

  function update(changes) {
    const next = new URLSearchParams(params)
    for (const [key, value] of Object.entries(changes)) {
      if (value) next.set(key, value)
      else next.delete(key)
    }
    setParams(next, { replace: true })
  }

  const handleChange = (key, value) => update({ [key]: value })
  const clearFilters = () => update(empty(panelKeys))
  const clearAll = () => update(empty(chipKeys))

  // mobile bottom sheet: open as a modal, lock page scroll, close on wider screens
  useEffect(() => {
    if (!open) return
    const dialog = sheet.current
    const root = document.documentElement
    const desktop = window.matchMedia('(min-width: 48rem)')
    const closeOnDesktop = (e) => e.matches && setOpen(false)

    dialog.showModal()
    root.style.overflow = 'hidden'
    desktop.addEventListener('change', closeOnDesktop)
    return () => {
      desktop.removeEventListener('change', closeOnDesktop)
      root.style.overflow = ''
      dialog.close()
    }
  }, [open])

  return (
    <main className="mx-auto w-full max-w-6xl flex-1 p-4 sm:p-6">
      <div className="rounded-2xl border border-ink/10 bg-white/70 p-3 shadow-soft lg:[&>form]:flex-row lg:[&>form>div:first-child]:self-center lg:[&>form>div:last-child]:flex-1">
        <SearchBar key={`${type}|${city}|${locality}`} initial={{ type, city, locality }} />
      </div>

      <div className="mt-4 flex flex-col md:mt-6 md:flex-row md:items-start md:gap-6">
        <aside className="hidden w-72 shrink-0 rounded-2xl border border-ink/10 bg-white p-5 shadow-soft md:sticky md:top-20 md:block md:max-h-[calc(100dvh-6rem)] md:overflow-y-auto">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-xl font-semibold">Filters</h2>
            {active > 0 && (
              <button type="button" onClick={clearFilters} className="text-sm font-semibold text-accent underline">
                Reset
              </button>
            )}
          </div>
          <FilterPanel filters={filters} onChange={handleChange} />
        </aside>

        <section className="min-w-0 flex-1">
          {/* top-16 = height of the sticky navbar */}
          <div className="sticky top-16 z-10 -mx-1 mb-3 flex flex-wrap items-center justify-between gap-2 bg-cream/95 px-1 py-2 backdrop-blur">
            <div>
              <h1 className="text-xl font-semibold" aria-live="polite">{count}</h1>
              <p className="text-sm text-ink/60">
                For {type === 'rent' ? 'rent' : 'sale'}{city && ` in ${city}`}
              </p>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                aria-haspopup="dialog"
                onClick={() => setOpen(true)}
                className="rounded-full border border-ink/15 bg-white px-4 py-2 text-sm font-semibold md:hidden"
              >
                Filters{active > 0 && ` (${active})`}
              </button>
              <select
                aria-label="Sort"
                value={filters.sort || 'newest'}
                onChange={(e) => handleChange('sort', e.target.value === 'newest' ? '' : e.target.value)}
                className="rounded-full border border-ink/15 bg-white px-3 py-2 text-sm font-semibold"
              >
                <option value="newest">Newest</option>
                <option value="price_asc">Price: low to high</option>
                <option value="price_desc">Price: high to low</option>
              </select>
            </div>
          </div>

          <FilterChips filters={filters} onChange={handleChange} onClearAll={clearAll} />

          {results.length === 0 ? (
            <div className="rounded-3xl border border-ink/10 bg-white px-6 py-10 text-center shadow-soft">
              <EmptyArt />
              <h2 className="mt-4 text-2xl font-semibold">No homes match yet</h2>
              <p className="mt-2 text-ink/60">Try removing a filter or searching another locality.</p>
              {filtered && (
                <button type="button" onClick={clearAll} className="mt-5 rounded-full bg-accent px-6 py-2.5 font-semibold text-white transition hover:brightness-110">
                  Clear all filters
                </button>
              )}
            </div>
          ) : (
            <div className="grid gap-4">
              {results.map((p) => (
                <PropertyCard key={p.id} property={p} />
              ))}
            </div>
          )}
        </section>
      </div>

      <dialog
        ref={sheet}
        aria-label="Filters"
        onClose={() => setOpen(false)}
        onClick={(e) => e.target === e.currentTarget && setOpen(false)}
        className="slide-up fixed inset-x-0 top-auto bottom-0 m-0 max-h-[85dvh] w-full max-w-none flex-col rounded-t-3xl bg-cream p-0 text-ink backdrop:bg-ink/50 open:flex"
      >
        <div className="flex items-center justify-between border-b border-ink/10 px-5 py-3">
          <h2 className="text-xl font-semibold">Filters</h2>
          <button type="button" aria-label="Close filters" onClick={() => setOpen(false)} className="grid size-10 place-items-center rounded-full hover:bg-ink/5">
            <CloseIcon className="size-5" />
          </button>
        </div>
        <div className="min-h-0 overflow-y-auto overscroll-contain p-5">
          <FilterPanel filters={filters} onChange={handleChange} />
        </div>
        <div className="flex gap-3 border-t border-ink/10 bg-white px-5 py-3">
          <button
            type="button"
            disabled={active === 0}
            onClick={clearFilters}
            className="rounded-full border border-ink/15 px-5 py-2.5 font-semibold disabled:opacity-40"
          >
            Reset
          </button>
          <button type="button" onClick={() => setOpen(false)} className="flex-1 rounded-full bg-accent py-2.5 font-semibold text-white">
            Show {count}
          </button>
        </div>
      </dialog>
    </main>
  )
}
