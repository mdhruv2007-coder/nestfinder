import { useState } from 'react'
import { Link } from 'react-router'
import properties from '../data/properties.json'
import { useApp } from '../lib/AppContext'
import { formatPrice } from '../lib/format'
import { AreaIcon, BedIcon, CheckIcon, CompareIcon, HeartIcon, PinIcon, SofaIcon } from './Icons'

// "New" = posted within 14 days of the newest listing
const NEW_WINDOW = 14 * 24 * 60 * 60 * 1000
const newSince = Math.max(...properties.map((p) => Date.parse(p.postedOn))) - NEW_WINDOW

export default function PropertyCard({ property }) {
  const { shortlist, compare, toggleShortlist, toggleCompare } = useApp()
  const [imageStatus, setImageStatus] = useState('loading')
  const [pop, setPop] = useState(false)
  const [error, setError] = useState(null)

  const { id, type, title, locality, city, bhk, area, furnishing, images, postedOn } = property
  const saved = shortlist.includes(id)
  const comparing = compare.includes(id)
  const url = `/property/${id}`
  const status = images?.[0] ? imageStatus : 'failed'

  function handleSave() {
    setPop(!saved)
    toggleShortlist(id)
  }

  function handleCompare() {
    const message = toggleCompare(id)
    // remember the selection it was refused for, so the message hides once that changes
    setError(message && { message, compare })
  }

  const specs = [
    [BedIcon, `${bhk} BHK`],
    [AreaIcon, `${area} sqft`],
    [SofaIcon, furnishing === 'Unfurnished' ? furnishing : `${furnishing} furnished`],
  ]
  const badge = 'rounded-full px-2.5 py-1 text-xs font-semibold shadow-sm'

  return (
    <article className="group @container overflow-hidden rounded-2xl border border-ink/10 bg-white shadow-soft transition duration-300 hover:shadow-lift motion-safe:hover:-translate-y-1">
      <div className="flex h-full flex-col @lg:flex-row">
        <div className="relative h-52 shrink-0 overflow-hidden bg-gray-200 @lg:h-auto @lg:min-h-52 @lg:w-64">
          {/* the title below is the keyboard and screen reader link */}
          <Link to={url} tabIndex={-1} aria-hidden="true" className="absolute inset-0">
            {status === 'loading' && <span className="shimmer absolute inset-0" />}
            {status !== 'failed' && (
              <img
                src={images[0]}
                alt=""
                onLoad={() => setImageStatus('loaded')}
                onError={() => setImageStatus('failed')}
                className={`absolute inset-0 h-full w-full object-cover transition duration-500 motion-safe:group-hover:scale-105 ${
                  status === 'loaded' ? 'opacity-100' : 'opacity-0'
                }`}
              />
            )}
            <span className="absolute inset-0 bg-linear-to-t from-ink/60 via-transparent to-transparent" />
            <span className="absolute bottom-3 left-3 rounded-xl bg-highlight px-3 py-1 font-display text-lg font-semibold text-ink shadow-soft">
              {formatPrice(property)}
            </span>
          </Link>
          <div className="pointer-events-none absolute top-3 left-3 flex gap-1.5">
            <span className={`${badge} bg-white/90 text-ink`}>{type === 'rent' ? 'For Rent' : 'For Sale'}</span>
            {Date.parse(postedOn) >= newSince && <span className={`${badge} bg-accent text-white`}>New</span>}
          </div>
          <button
            type="button"
            aria-label={`Save ${title}`}
            aria-pressed={saved}
            title={saved ? 'Remove from shortlist' : 'Save to shortlist'}
            onClick={handleSave}
            className={`absolute top-2.5 right-2.5 grid size-10 place-items-center rounded-full bg-white/85 shadow-soft backdrop-blur transition hover:bg-white ${
              saved ? 'text-red-500' : 'text-ink'
            }`}
          >
            <HeartIcon filled={saved} className={`size-5 ${pop && saved ? 'heart-pop' : ''}`} />
          </button>
        </div>

        <div className="flex min-w-0 flex-1 flex-col gap-3 p-4">
          <div>
            <h3 className="text-lg leading-snug font-semibold">
              <Link to={url} className="hover:text-accent">{title}</Link>
            </h3>
            <p className="mt-1 flex items-center gap-1 text-sm text-ink/60">
              <PinIcon />
              {locality}, {city}
            </p>
          </div>
          <ul className="flex flex-wrap gap-x-4 gap-y-1.5 text-sm text-ink/80">
            {specs.map(([SpecIcon, label]) => (
              <li key={label} className="flex items-center gap-1.5">
                <SpecIcon className="size-4 text-accent" />
                {label}
              </li>
            ))}
          </ul>
          <div className="mt-auto border-t border-ink/10 pt-3">
            <button
              type="button"
              aria-pressed={comparing}
              onClick={handleCompare}
              className={`inline-flex items-center gap-1.5 rounded-full border px-4 py-1.5 text-sm font-semibold transition ${
                comparing ? 'border-accent bg-accent text-white' : 'border-ink/15 hover:border-accent hover:text-accent'
              }`}
            >
              {comparing ? <CheckIcon /> : <CompareIcon />}
              {comparing ? 'Comparing' : 'Compare'}
            </button>
            {error && error.compare === compare && (
              <p role="alert" className="mt-2 text-sm text-red-600">{error.message}</p>
            )}
          </div>
        </div>
      </div>
    </article>
  )
}
