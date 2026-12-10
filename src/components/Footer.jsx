import { Link } from 'react-router'

const links = [
  { to: '/search?type=buy', label: 'Buy a home' },
  { to: '/search?type=rent', label: 'Rent a home' },
  { to: '/shortlist', label: 'Shortlist' },
  { to: '/compare', label: 'Compare' },
]

export default function Footer() {
  return (
    <footer className="mt-12 bg-ink text-white/70">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 sm:grid-cols-3">
        <div>
          <p className="font-display text-xl font-bold text-white">NestFinder</p>
          <p className="mt-2 text-sm">Search, shortlist and compare homes in Pune, Bengaluru and Hyderabad.</p>
        </div>
        <nav aria-label="Quick links">
          <p className="text-sm font-bold tracking-wide text-highlight uppercase">Quick links</p>
          <ul className="mt-3 space-y-2 text-sm">
            {links.map((link) => (
              <li key={link.to}>
                <Link to={link.to} className="hover:text-white">{link.label}</Link>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <p className="text-sm font-bold tracking-wide text-highlight uppercase">Demo disclaimer</p>
          <p className="mt-3 text-sm">
            All listings are sample data. Contact requests are not sent to anyone.
          </p>
        </div>
      </div>
    </footer>
  )
}
