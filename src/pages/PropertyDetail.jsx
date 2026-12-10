import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router'
import ContactModal from '../components/ContactModal'
import { AreaIcon, BedIcon, CheckIcon, CompareIcon, HeartIcon, PinIcon, SofaIcon } from '../components/Icons'
import Lightbox from '../components/Lightbox'
import PropertyCard from '../components/PropertyCard'
import properties from '../data/properties.json'
import { useApp } from '../lib/AppContext'
import { filterProperties } from '../lib/filters'
import { formatPrice, pricePerSqft } from '../lib/format'

// image with shimmer while loading and a gray fallback if it fails
function Photo({ src, alt, className = '' }) {
  const [status, setStatus] = useState(src ? 'loading' : 'failed')
  return (
    <div className={`relative overflow-hidden bg-gray-200 ${className}`}>
      {status === 'loading' && <span className="shimmer absolute inset-0" />}
      {status !== 'failed' && (
        <img
          src={src}
          alt={alt}
          onLoad={() => setStatus('loaded')}
          onError={() => setStatus('failed')}
          className={`absolute inset-0 h-full w-full object-cover transition duration-500 ${
            status === 'loaded' ? 'opacity-100' : 'opacity-0'
          }`}
        />
      )}
    </div>
  )
}

function Detail({ property }) {
  const { shortlist, compare, toggleShortlist, toggleCompare } = useApp()
  const [photo, setPhoto] = useState(0)
  const [lightbox, setLightbox] = useState(false)
  const [contactOpen, setContactOpen] = useState(false)
  const [pop, setPop] = useState(false)
  const [error, setError] = useState(null)

  const { id, title, type, city, locality, deposit, bhk, area, furnishing, propertyType, amenities, images, description, ownerName, postedOn } = property
  const saved = shortlist.includes(id)
  const comparing = compare.includes(id)
  const total = images.length

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  const similar = filterProperties(properties, { type, city })
    .filter((p) => p.id !== id)
    .slice(0, 3)

  function handleSave() {
    setPop(!saved)
    toggleShortlist(id)
  }

  function handleCompare() {
    const message = toggleCompare(id)
    setError(message && { message, compare })
  }

  const highlights = [
    [BedIcon, 'Bedrooms', `${bhk} BHK`],
    [AreaIcon, 'Area', `${area} sqft`],
    [SofaIcon, 'Furnishing', furnishing],
    [PinIcon, 'Locality', locality],
  ]

  const details = [
    ['Property type', propertyType],
    ['Listed for', type === 'rent' ? 'Rent' : 'Sale'],
    type === 'buy' ? ['Price per sqft', pricePerSqft(property)] : ['Deposit', `₹${deposit.toLocaleString('en-IN')}`],
    ['Posted on', new Date(`${postedOn}T00:00:00`).toLocaleDateString('en-IN', { dateStyle: 'medium' })],
    ['Owner', ownerName],
  ]

  const action =
    'inline-flex items-center justify-center gap-1.5 rounded-full border px-4 py-2.5 text-sm font-semibold transition'
  const badge = 'rounded-full px-2.5 py-1 text-xs font-semibold shadow-sm'

  return (
    <main className="mx-auto w-full max-w-6xl flex-1 p-4 sm:p-6">
      <nav aria-label="Breadcrumb" className="mb-3 text-sm text-ink/60">
        <Link to={`/search?type=${type}&city=${city}`} className="hover:text-accent">
          ← {type === 'rent' ? 'Rentals' : 'Homes for sale'} in {city}
        </Link>
      </nav>

      <div className="lg:grid lg:grid-cols-[minmax(0,1fr)_22rem] lg:gap-x-8">
        {/* gallery and heading */}
        <section className="lg:col-start-1">
          <button
            type="button"
            aria-label={`Open photo viewer, ${total} ${total === 1 ? 'photo' : 'photos'}`}
            onClick={() => setLightbox(true)}
            className="group relative block w-full cursor-zoom-in overflow-hidden rounded-3xl shadow-soft"
          >
            <Photo
              key={images[photo]}
              src={images[photo]}
              alt={`${title}, photo ${photo + 1} of ${total}`}
              className="h-64 w-full sm:h-104"
            />
            <span className="pointer-events-none absolute inset-0 bg-linear-to-t from-ink/40 via-transparent to-transparent" />
            <span className={`${badge} pointer-events-none absolute top-4 left-4 bg-white/90 text-ink`}>
              {type === 'rent' ? 'For Rent' : 'For Sale'}
            </span>
            <span className="pointer-events-none absolute right-4 bottom-4 rounded-full bg-white/85 px-3 py-1.5 text-sm font-semibold text-ink backdrop-blur">
              {total > 1 ? `View all ${total} photos` : 'View photo'}
            </span>
          </button>

          {total > 1 && (
            <div className="mt-3 grid grid-cols-4 gap-2 sm:grid-cols-5">
              {images.map((src, i) => (
                <button
                  key={src}
                  type="button"
                  aria-label={`Show photo ${i + 1}`}
                  aria-pressed={i === photo}
                  onClick={() => setPhoto(i)}
                  className={`overflow-hidden rounded-xl border-2 transition ${
                    i === photo ? 'border-accent' : 'border-transparent opacity-80 hover:opacity-100'
                  }`}
                >
                  <Photo src={src} alt="" className="h-16 w-full sm:h-20" />
                </button>
              ))}
            </div>
          )}

          <h1 className="mt-6 font-display text-3xl leading-tight font-semibold">{title}</h1>
          <p className="mt-1 flex items-center gap-1.5 text-ink/60">
            <PinIcon className="size-4 text-accent" />
            {locality}, {city}
          </p>
        </section>

        {/* sticky price and contact card (sits under the gallery on mobile) */}
        <aside className="mt-6 lg:sticky lg:top-20 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:mt-0 lg:self-start">
          <div className="rounded-3xl border border-ink/10 bg-white p-5 shadow-lift">
            <p className="text-sm text-ink/60">{type === 'rent' ? 'Monthly rent' : 'Asking price'}</p>
            <p className="font-display text-4xl font-semibold text-accent">{formatPrice(property)}</p>
            <p className="mt-1 text-sm text-ink/60">
              {type === 'rent' ? `Deposit ₹${deposit.toLocaleString('en-IN')}` : `${pricePerSqft(property)}`}
            </p>

            <button
              type="button"
              onClick={() => setContactOpen(true)}
              className="mt-5 w-full rounded-full bg-accent px-6 py-3 font-semibold text-white transition hover:brightness-110"
            >
              Contact Owner
            </button>

            <div className="mt-3 grid grid-cols-2 gap-2">
              <button
                type="button"
                aria-pressed={saved}
                onClick={handleSave}
                className={`${action} ${
                  saved ? 'border-red-200 bg-red-50 text-red-500' : 'border-ink/15 hover:border-accent hover:text-accent'
                }`}
              >
                <HeartIcon filled={saved} className={`size-4 ${pop && saved ? 'heart-pop' : ''}`} />
                {saved ? 'Saved' : 'Save'}
              </button>
              <button
                type="button"
                aria-pressed={comparing}
                onClick={handleCompare}
                className={`${action} ${
                  comparing ? 'border-accent bg-accent text-white' : 'border-ink/15 hover:border-accent hover:text-accent'
                }`}
              >
                {comparing ? <CheckIcon /> : <CompareIcon />}
                {comparing ? 'Comparing' : 'Compare'}
              </button>
            </div>
            {error && error.compare === compare && (
              <p role="alert" className="mt-2 text-sm text-red-600">{error.message}</p>
            )}

            <p className="mt-4 border-t border-ink/10 pt-3 text-sm text-ink/60">Listed by {ownerName}</p>
          </div>
        </aside>

        {/* specs, amenities, description */}
        <section className="mt-6 lg:col-start-1">
          <dl className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {highlights.map(([SpecIcon, label, value]) => (
              <div key={label} className="rounded-2xl border border-ink/10 bg-white p-4 shadow-soft">
                <span className="grid size-9 place-items-center rounded-full bg-accent/10 text-accent">
                  <SpecIcon className="size-5" />
                </span>
                <dt className="mt-3 text-sm text-ink/60">{label}</dt>
                <dd className="font-semibold">{value}</dd>
              </div>
            ))}
          </dl>

          <dl className="mt-3 grid grid-cols-2 gap-x-4 gap-y-3 rounded-2xl border border-ink/10 bg-white p-4 sm:grid-cols-3">
            {details.map(([label, value]) => (
              <div key={label}>
                <dt className="text-sm text-ink/60">{label}</dt>
                <dd className="font-semibold">{value}</dd>
              </div>
            ))}
          </dl>

          <h2 className="mt-8 font-display text-2xl font-semibold">Amenities</h2>
          <ul className="mt-3 flex flex-wrap gap-2">
            {amenities.map((a) => (
              <li key={a} className="inline-flex items-center gap-1.5 rounded-full border border-accent/20 bg-accent/10 px-3 py-1.5 text-sm font-semibold text-accent">
                <CheckIcon className="size-4" />
                {a}
              </li>
            ))}
          </ul>

          <h2 className="mt-8 font-display text-2xl font-semibold">About this property</h2>
          <p className="mt-3 leading-relaxed text-ink/70">{description}</p>
        </section>
      </div>

      {similar.length > 0 && (
        <section className="mt-12" aria-labelledby="similar-title">
          <h2 id="similar-title" className="font-display text-2xl font-semibold">
            Similar {type === 'rent' ? 'rentals' : 'homes'} in {city}
          </h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {similar.map((p) => (
              <PropertyCard key={p.id} property={p} />
            ))}
          </div>
        </section>
      )}

      {lightbox && (
        <Lightbox
          images={images}
          index={photo}
          title={title}
          onIndexChange={setPhoto}
          onClose={() => setLightbox(false)}
        />
      )}
      <ContactModal property={property} open={contactOpen} onClose={() => setContactOpen(false)} />
    </main>
  )
}

export default function PropertyDetail() {
  const { id } = useParams()
  const property = properties.find((p) => String(p.id) === id)

  if (!property) {
    return (
      <main className="mx-auto w-full max-w-4xl flex-1 p-6 text-center">
        <h1 className="font-display text-2xl font-semibold">Property not found</h1>
        <p className="mt-2 text-ink/60">This listing may have been removed.</p>
        <Link to="/search" className="mt-4 inline-block rounded-full bg-accent px-6 py-2.5 font-semibold text-white transition hover:brightness-110">
          Browse properties
        </Link>
      </main>
    )
  }

  // key resets photo, modal and messages when the property changes
  return <Detail key={property.id} property={property} />
}
