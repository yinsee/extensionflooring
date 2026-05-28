import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { assetPath } from '../utils/assets'

const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'Services', to: '/services' },
  { label: 'About Us', to: '/about' },
  { label: 'Contact Us', to: '/contact' },
]

export default function TopNav() {
  const [menuOpen, setMenuOpen] = useState(false)
  const { pathname } = useLocation()

  const isActive = (to) => {
    if (to === '/') return pathname === '/'
    return pathname.startsWith(to)
  }

  return (
    <nav className="bg-stucco-white border-b border-outline-variant/10 sticky top-0 z-50 w-full">
      <div className="flex justify-between items-center w-full px-margin-mobile md:px-margin-desktop h-[80px] max-w-max-width mx-auto">

        {/* Logo */}
        <Link
          to="/"
          className="flex items-center focus:outline-none focus:ring-1 focus:ring-heritage-blue"
        >
          <img
            src={assetPath('/images/logo.webp')}
            alt="Extension Flooring Logo"
            className="h-10 md:h-12 w-auto object-contain"
          />
        </Link>

        {/* Desktop nav links */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map(({ label, to }) => (
            <Link
              key={to}
              to={to}
              className={
                isActive(to)
                  ? 'font-label-bold text-label-bold text-heritage-blue border-b-2 border-heritage-blue pb-1 opacity-90 transition-opacity focus:outline-none focus:ring-1 focus:ring-heritage-blue'
                  : 'font-label-bold text-label-bold text-on-surface-variant hover:text-heritage-blue transition-all duration-300 focus:outline-none focus:ring-1 focus:ring-heritage-blue'
              }
            >
              {label}
            </Link>
          ))}
        </div>

        {/* Desktop CTA */}
        <div className="hidden md:block">
          <Link
            to="/contact"
            className="inline-flex items-center justify-center px-6 py-3 bg-deep-charcoal text-on-primary font-label-bold text-label-bold uppercase rounded hover:bg-heritage-blue transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-heritage-blue focus:ring-offset-2"
          >
            Get a Quote
          </Link>
        </div>

        {/* Mobile hamburger */}
        <button
          aria-label={menuOpen ? 'Close Menu' : 'Open Menu'}
          className="md:hidden text-deep-charcoal p-2 focus:outline-none focus:ring-1 focus:ring-heritage-blue"
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          <span className="material-symbols-outlined">
            {menuOpen ? 'close' : 'menu'}
          </span>
        </button>
      </div>

      {/* Mobile dropdown */}
      {menuOpen && (
        <div className="md:hidden bg-stucco-white border-t border-outline-variant/10 px-margin-mobile py-4 flex flex-col gap-4">
          {navLinks.map(({ label, to }) => (
            <Link
              key={to}
              to={to}
              onClick={() => setMenuOpen(false)}
              className={
                isActive(to)
                  ? 'font-label-bold text-label-bold text-heritage-blue'
                  : 'font-label-bold text-label-bold text-on-surface-variant hover:text-heritage-blue transition-colors duration-300'
              }
            >
              {label}
            </Link>
          ))}
          <Link
            to="/contact"
            onClick={() => setMenuOpen(false)}
            className="inline-flex items-center justify-center px-6 py-3 bg-deep-charcoal text-on-primary font-label-bold text-label-bold uppercase rounded hover:bg-heritage-blue transition-colors duration-300 mt-2"
          >
            Get a Quote
          </Link>
        </div>
      )}
    </nav>
  )
}
