


import { Link } from 'react-router'
import { CompareIcon, HeartIcon, PinIcon } from '../components/Icons'
import PropertyCard from '../components/PropertyCard'
import SearchBar from '../components/SearchBar'
import properties from '../data/properties.json'

const newest = [...properties].sort((a, b) => b.postedOn.localeCompare(a.postedOn))

// 3 newest to buy and 3 newest to rent
const featured = ['buy', 'rent'].flatMap((type) => newest.filter((p) => p.type === type).slice(0, 3))

const localities = [
  ...new Map(properties.map((p) => [`${p.locality}, ${p.city}`, p])).entries(),
]

const tilePhotos = ['/img/home2.jpeg', '/img/home3.jpeg', '/img/home4.jpeg']

const cities = [...new Set(properties.map((p) => p.city))].map((name, i) => {
  const inCity = properties.filter((p) => p.city === name)
  return {
    name,
    photo: tilePhotos[i % tilePhotos.length],
    buy: inCity.filter((p) => p.type === 'buy').length,
    rent: inCity.filter((p) => p.type === 'rent').length,
  }
})

const stats = [
  [properties.length, 'Listings'],
  [cities.length, 'Cities'],
  [localities.length, 'Localities'],
]

const steps = [
  [PinIcon, 'Search', 'Pick Buy or Rent, choose a city and add a locality if you have one in mind.'],
  [HeartIcon, 'Shortlist', 'Tap the heart on any home to save it and come back to it later.'],
  [CompareIcon, 'Compare and contact', 'Put up to 3 homes side by side, then contact the owner.'],
]

const searchUrl = (params) => `/search?${new URLSearchParams(params)}`

const container = 'mx-auto w-full max-w-6xl px-4 sm:px-6'
const heading = 'text-2xl font-semibold sm:text-3xl'

export default function Home() {
  return (
    <main className="w-full flex-1 pb-12">
      <section className="relative isolate bg-ink text-white">
        <img src="/img/home1.jpeg" alt="" className="absolute inset-0 -z-10 h-full w-full object-cover" />
        <div className="absolute inset-0 -z-10 bg-linear-to-t from-ink/95 via-ink/70 to-ink/40" />
        <div className={`${container} pt-20 pb-10 sm:pt-32 sm:pb-16`}>
          <h1 className="max-w-2xl text-4xl leading-tight font-semibold sm:text-6xl">Find your next home</h1>
          <p className="mt-3 max-w-xl text-white/85 sm:text-lg">
            Search, shortlist and compare homes to buy or rent.
          </p>
          <div className="mt-8 max-w-3xl rounded-3xl border border-white/25 bg-white/15 p-4 shadow-lift backdrop-blur-md sm:p-6">
            <SearchBar />
          </div>
        </div>
      </section>

      <section aria-label="NestFinder in numbers" className="border-b border-ink/10 bg-white">
        <dl className={`${container} grid grid-cols-3 py-5 text-center`}>
          {stats.map(([value, label]) => (
            <div key={label} className="flex flex-col-reverse">
              <dt className="text-sm text-ink/60">{label}</dt>
              <dd className="font-display text-3xl font-semibold text-accent sm:text-4xl">{value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className={`${container} mt-12`}>
        <h2 className={heading}>Explore by city</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-3">
          {cities.map((city) => (
            <div key={city.name} className="group relative isolate flex h-56 flex-col justify-end overflow-hidden rounded-2xl bg-ink p-4 text-white shadow-soft transition duration-300 hover:shadow-lift motion-safe:hover:-translate-y-1">
              <img
                src={city.photo}
                alt=""
                loading="lazy"
                className="absolute inset-0 -z-10 h-full w-full object-cover transition duration-500 motion-safe:group-hover:scale-105"
              />
              <div className="absolute inset-0 -z-10 bg-linear-to-t from-ink/90 via-ink/30 to-transparent" />
              <h3 className="text-2xl font-semibold">{city.name}</h3>
              <div className="mt-2 flex flex-wrap gap-2">
                {[['buy', 'Buy'], ['rent', 'Rent']].map(([type, label]) => (
                  <Link
                    key={type}
                    to={searchUrl({ type, city: city.name })}
                    aria-label={`${label} in ${city.name}, ${city[type]} listings`}
                    className="rounded-full bg-white/90 px-4 py-1.5 text-sm font-semibold text-ink transition hover:bg-highlight"
                  >
                    {label} ({city[type]})
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className={`${container} mt-12`}>
        <h2 className={heading}>Popular localities to buy in</h2>
        <div className="mt-4 flex flex-wrap gap-2">
          {localities.map(([label, p]) => (
            <Link
              key={label}
              to={searchUrl({ type: 'buy', city: p.city, locality: p.locality })}
              className="inline-flex items-center gap-1.5 rounded-full border border-ink/15 bg-white px-4 py-1.5 text-sm transition hover:border-accent hover:text-accent"
            >
              <PinIcon className="size-3.5 text-accent" />
              {label}
            </Link>
          ))}
        </div>
      </section>

      <section className={`${container} mt-12`}>
        <h2 className={heading}>Featured properties</h2>
        <div className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((p) => (
            <PropertyCard key={p.id} property={p} />
          ))}
        </div>
      </section>

      <section className={`${container} mt-14`}>
        <h2 className={heading}>How it works</h2>
        <ol className="mt-4 grid gap-4 sm:grid-cols-3">
          {steps.map(([StepIcon, title, text], i) => (
            <li key={title} className="rounded-2xl border border-ink/10 bg-white p-6 shadow-soft">
              <span className="grid size-12 place-items-center rounded-full bg-accent/10 text-accent">
                <StepIcon className="size-6" />
              </span>
              <h3 className="mt-4 text-lg font-semibold">{i + 1}. {title}</h3>
              <p className="mt-1 text-sm text-ink/70">{text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className={`${container} mt-14`}>
        <div className="rounded-3xl bg-ink px-6 py-10 text-center text-white sm:py-14">
          <h2 className={heading}>Ready to find your place?</h2>
          <p className="mt-2 text-white/75">Browse all homes for sale and rent.</p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link to={searchUrl({ type: 'buy' })} className="rounded-full bg-highlight px-6 py-2.5 font-semibold text-ink transition hover:brightness-110">
              Homes to buy
            </Link>
            <Link to={searchUrl({ type: 'rent' })} className="rounded-full border border-white/40 px-6 py-2.5 font-semibold transition hover:bg-white/10">
              Homes to rent
            </Link>
          </div>
        </div>
      </section>
    </main>
  )
}
