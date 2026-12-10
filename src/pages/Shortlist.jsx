import { Link } from 'react-router'
import PropertyCard from '../components/PropertyCard'
import { HeartIcon } from '../components/Icons'
import properties from '../data/properties.json'
import { useApp } from '../lib/AppContext'

export default function Shortlist() {
  const { shortlist } = useApp()
  const items = shortlist.map((id) => properties.find((p) => p.id === id)).filter(Boolean)

  if (!items.length) {
    return (
      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-16 sm:px-6">
        <div className="mx-auto max-w-md rounded-3xl border border-ink/10 bg-white p-8 text-center shadow-soft">
          <div className="mx-auto grid size-24 place-items-center rounded-full bg-red-50">
            <span className="grid size-16 place-items-center rounded-full bg-white text-red-400 shadow-soft">
              <HeartIcon className="size-8" />
            </span>
          </div>
          <h1 className="mt-6 text-2xl font-semibold">No saved properties yet</h1>
          <p className="mt-2 text-ink/70">
            Tap the heart on any listing to keep it here for later.
          </p>
          <Link
            to="/search"
            className="mt-6 inline-block rounded-full bg-accent px-6 py-2.5 text-sm font-semibold text-white shadow-soft transition hover:bg-ink"
          >
            Find a home
          </Link>
        </div>
      </main>
    )
  }

  return (
    <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-6 sm:px-6 sm:py-10">
      <h1 className="text-3xl font-semibold">Shortlist</h1>
      <p className="mt-1 text-sm text-ink/70">
        {items.length} saved {items.length === 1 ? 'property' : 'properties'}
      </p>
      <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((p) => (
          <PropertyCard key={p.id} property={p} />
        ))}
      </div>
    </main>
  )
}
