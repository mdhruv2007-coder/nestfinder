import { useEffect, useState } from 'react'
import { Link, useLocation, useNavigationType } from 'react-router'
import { useApp } from '../lib/AppContext'

export default function Navbar() {
  const { shortlist } = useApp()
  const { key, pathname, search } = useLocation()
  const action = useNavigationType()
  const [scrolled, setScrolled] = useState(() => window.scrollY > 8)
  // the menu is open only on the page where it was opened, so navigation closes it
  const [menuKey, setMenuKey] = useState(null)
  const menuOpen = menuKey === key

  // open new pages at the top; filter changes (replace) and Back (pop) are left alone
  useEffect(() => {
    if (action === 'PUSH') window.scrollTo(0, 0)
  }, [key, action])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const type = pathname === '/search' ? new URLSearchParams(search).get('type') : null
  const closeMenu = () => setMenuKey(null)

  const pill = (value) =>
    `rounded-full border px-5 py-1.5 text-sm font-semibold transition-colors ${
      type === value
        ? 'border-accent bg-accent text-white'
        : 'border-gray-300 bg-white/70 hover:border-accent hover:text-accent'
    }`

  const links = (
    <>
      <Link to="/search?type=buy" onClick={closeMenu} className={pill('buy')} aria-current={type === 'buy' ? 'page' : undefined}>
        Buy
      </Link>
      <Link to="/search?type=rent" onClick={closeMenu} className={pill('rent')} aria-current={type === 'rent' ? 'page' : undefined}>
        Rent
      </Link>
    </>
  )

  return (
    <header
      className={`sticky top-0 z-30 border-b transition-all ${
        scrolled || menuOpen
          ? 'border-gray-200/70 bg-cream/80 shadow-soft backdrop-blur-md'
          : 'border-transparent bg-cream'
      }`}
      onKeyDown={(e) => e.key === 'Escape' && closeMenu()}
    >
      <nav className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3">
        <Link to="/" className="flex items-center gap-2 font-display text-xl font-bold text-accent">
          <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <path d="M3 11l9-8 9 8M5 10v10h14V10M9 20v-6h6v6" />
          </svg>
          NestFinder
        </Link>

        <div className="flex items-center gap-2">
          <div className="hidden gap-2 sm:flex">{links}</div>

          <Link
            to="/shortlist"
            onClick={closeMenu}
            className={`relative rounded-full p-2 hover:text-accent ${pathname === '/shortlist' ? 'text-accent' : ''}`}
            aria-label={`Shortlist, ${shortlist.length} saved`}
          >
            <svg
              viewBox="0 0 24 24"
              className="h-6 w-6"
              fill={pathname === '/shortlist' ? 'currentColor' : 'none'}
              stroke="currentColor"
              strokeWidth="2"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M12 20s-8-4.9-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 9c0 6.1-8 11-8 11z" />
            </svg>
            {shortlist.length > 0 && (
              <span className="absolute -top-0.5 -right-0.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-highlight px-1 text-xs font-bold text-ink">
                {shortlist.length}
              </span>
            )}
          </Link>

          <button
            type="button"
            className="rounded-full p-2 hover:text-accent sm:hidden"
            onClick={() => setMenuKey(menuOpen ? null : key)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          >
            <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              <path d={menuOpen ? 'M6 6l12 12M18 6L6 18' : 'M4 7h16M4 12h16M4 17h16'} />
            </svg>
          </button>
        </div>
      </nav>

      {menuOpen && (
        <div className="flex flex-col gap-2 border-t border-gray-200/70 px-4 py-3 text-center sm:hidden">
          {links}
        </div>
      )}
    </header>
  )
}
