import { Link } from 'react-router'
import properties from '../data/properties.json'
import { useApp } from '../lib/AppContext'
import { CloseIcon } from './Icons'

export default function CompareBar() {
  const { compare, clearCompare } = useApp()
  if (!compare.length) return null

  const selected = compare.map((id) => properties.find((p) => p.id === id)).filter(Boolean)

  return (
    <>
      {/* spacer so the floating pill never hides the footer */}
      <div className="h-24" />
      <div className="pointer-events-none fixed inset-x-0 bottom-4 z-30 flex justify-center px-3">
        <div className="slide-up pointer-events-auto flex items-center gap-3 rounded-full border border-white/10 bg-ink/90 py-2 pr-2 pl-3 text-white shadow-lift backdrop-blur sm:gap-4">
          <div className="flex -space-x-3">
            {selected.map((p) => (
              <span key={p.id} title={p.title} className="size-9 overflow-hidden rounded-full border-2 border-ink bg-gray-300">
                <img
                  src={p.images?.[0]}
                  alt=""
                  onError={(e) => e.currentTarget.classList.add('invisible')}
                  className="h-full w-full object-cover"
                />
              </span>
            ))}
          </div>
          <span aria-live="polite" className="text-sm whitespace-nowrap">{compare.length} of 3 selected</span>
          <Link to="/compare" className="rounded-full bg-highlight px-4 py-2 text-sm font-bold text-ink focus-visible:outline-highlight hover:brightness-110">
            Compare
          </Link>
          <button
            type="button"
            onClick={clearCompare}
            aria-label="Clear compare selection"
            title="Clear"
            className="flex items-center gap-1 rounded-full p-2 text-sm text-white/80 focus-visible:outline-highlight hover:bg-white/10 hover:text-white"
          >
            <CloseIcon />
            <span className="hidden sm:inline">Clear</span>
          </button>
        </div>
      </div>
    </>
  )
}
