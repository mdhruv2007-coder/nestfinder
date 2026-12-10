import { Link } from 'react-router'

function LostHouse() {
  return (
    <svg viewBox="0 0 160 120" className="mx-auto h-28 w-auto" aria-hidden="true">
      <ellipse cx="80" cy="108" rx="56" ry="7" fill="#0b1f1d" opacity="0.08" />
      <path d="M26 58 80 14l54 44v46H26Z" fill="#ffffff" stroke="#0b1f1d" strokeWidth="3" strokeLinejoin="round" />
      <path d="M18 62 80 10l62 52" fill="none" stroke="#0f766e" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="64" y="64" width="32" height="40" rx="4" fill="#faf7f2" stroke="#0b1f1d" strokeWidth="3" />
      <circle cx="90" cy="86" r="2.5" fill="#f59e0b" />
      <circle cx="80" cy="42" r="9" fill="#f59e0b" />
      <path d="M76 39.5a4 4 0 1 1 5 3.8c-1 .4-1.5 1-1.5 2M80 48.5v.1" stroke="#0b1f1d" strokeWidth="2" strokeLinecap="round" fill="none" />
    </svg>
  )
}

export default function NotFound() {
  return (
    <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-16 sm:px-6">
      <div className="mx-auto max-w-md rounded-3xl border border-ink/10 bg-white p-8 text-center shadow-soft">
        <LostHouse />
        <p className="mt-4 font-display text-5xl font-semibold text-accent">404</p>
        <h1 className="mt-2 text-2xl font-semibold">This page has moved out</h1>
        <p className="mt-2 text-ink/70">
          The address does not match any page. Head home or search for a property.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link
            to="/"
            className="rounded-full bg-accent px-6 py-2.5 text-sm font-semibold text-white shadow-soft transition hover:bg-ink"
          >
            Go to home
          </Link>
          <Link
            to="/search"
            className="rounded-full border border-ink/15 px-6 py-2.5 text-sm font-semibold transition hover:border-accent hover:text-accent"
          >
            Search properties
          </Link>
        </div>
      </div>
    </main>
  )
}
