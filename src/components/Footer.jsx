import { Link } from 'react-router-dom'
import { assetPath } from '../utils/assets'

const serviceLinks = [
  'Structural Flooring Systems',
  'Custom Timber Staircases',
  'Fixing & Finishing Carpentry',
  'Premium Carpeting'
]
const legalLinks = [
  { label: 'Privacy Policy', to: '/privacy' },
  { label: 'Terms', to: '/terms' },
]

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-deep-charcoal w-full py-16 px-margin-mobile md:px-margin-desktop mt-auto">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-gutter max-w-max-width mx-auto">

        {/* Brand column */}
        <div className="col-span-1 md:col-span-2 space-y-6">
          <Link
            to="/"
            className="inline-block bg-white px-4 py-2.5 rounded-lg shadow-md hover:bg-white/95 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-heritage-blue"
          >
            <img
              src={assetPath('/images/logo.webp')}
              alt="Extension Flooring Logo"
              className="h-8 md:h-10 w-auto object-contain"
            />
          </Link>
          <p className="font-body-md text-body-md text-outline-variant max-w-sm leading-relaxed">
            Qualified carpenters providing precision flooring, structural staircases, and high-end fixing carpentry solutions across Western Australia.
          </p>
        </div>

        {/* Services column */}
        <div className="col-span-1 space-y-4">
          <h3 className="font-label-bold text-label-bold text-industrial-teal uppercase">Services</h3>
          <ul className="space-y-3">
            {serviceLinks.map((s) => (
              <li key={s}>
                <Link
                  to="/services"
                  className="font-body-md text-body-md text-outline-variant hover:text-warm-oak transition-colors duration-200 focus:outline-none focus:ring-1 focus:ring-heritage-blue block"
                >
                  {s}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Legal column */}
        <div className="col-span-1 space-y-4">
          <h3 className="font-label-bold text-label-bold text-industrial-teal uppercase">Legal</h3>
          <ul className="space-y-3">
            {legalLinks.map(({ label, to }) => (
              <li key={label}>
                <Link
                  to={to}
                  className="font-body-md text-body-md text-outline-variant hover:text-warm-oak transition-colors duration-200 focus:outline-none focus:ring-1 focus:ring-heritage-blue block"
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Copyright bar */}
      <div className="max-w-max-width mx-auto mt-16 pt-8 border-t border-outline-variant/20 flex flex-col md:flex-row justify-between gap-4">
        <p className="font-label-sm text-label-sm text-outline-variant uppercase tracking-widest">
          © {currentYear} EXTENSION FLOORING.
        </p>
        <p className="font-label-sm text-label-sm text-outline-variant uppercase tracking-widest">
          LICENSED CARPENTRY &amp; STRUCTURAL FLOORING SOLUTIONS.
        </p>
      </div>
    </footer>
  )
}
