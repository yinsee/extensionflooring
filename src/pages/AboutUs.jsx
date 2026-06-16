import { Link } from 'react-router-dom'
import { assetPath } from '../utils/assets'

const features = [
  {
    icon: 'verified',
    color: 'text-heritage-blue',
    title: 'Fully Licensed',
    desc: 'Fully accredited and licensed carpentry and flooring specialists, ensuring all structural work rigorously meets Australian building codes and compliance standards.',
  },
  {
    icon: 'carpenter',
    color: 'text-warm-oak',
    title: 'Industry Trusted',
    desc: (
      <>
        We are a trusted commercial partner for WA's leading custom builders and premier flooring providers, including <strong>Summit New Homes</strong>, <strong>101 Residential</strong>, <strong>Future First Homes</strong>, <strong>Trevors Carpets</strong>, <strong>Carpet Call</strong>, <strong>Carpet Court</strong>, and <strong>Carpets By Design</strong>.
      </>
    ),
  },
  {
    icon: 'handshake',
    color: 'text-industrial-teal',
    title: 'Premium Partnership',
    desc: 'We operate with complete transparency, delivering detailed consultations, reliable project timelines, and architectural-grade execution for every build.',
  },
]

export default function AboutUs() {
  return (
    <>
      {/* Hero */}
      <section className="relative w-full h-[500px] md:h-[614px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-deep-charcoal/60 z-10" />
          <img
            src={assetPath('/images/hero-craftsman.webp')}
            alt="High end carpentry"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="relative z-10 max-w-max-width mx-auto px-margin-mobile md:px-margin-desktop text-center">
          <h1 className="font-display-lg text-3xl sm:text-5xl lg:text-6xl text-stucco-white mb-6 uppercase tracking-tight leading-tight">
            MASTER CARPENTRY, STRUCTURAL<br />FLOORING & CUSTOM STAIRS
          </h1>
          <p className="font-body-lg text-body-lg text-surface-variant max-w-3xl mx-auto">
            Delivering exceptional Australian carpentry and structural flooring solutions, blending traditional craftsmanship with modern architectural precision across Western Australia.
          </p>
        </div>
      </section>

      {/* Our Story */}
      <section className="max-w-max-width mx-auto px-margin-mobile md:px-margin-desktop py-24">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter items-center">
          <div className="md:col-span-5 flex flex-col justify-center pr-0 md:pr-12 mb-12 md:mb-0">
            <span className="font-label-bold text-label-bold text-warm-oak uppercase tracking-widest mb-4 block">Our Story</span>
            <h2 className="font-headline-lg-mobile md:font-headline-lg text-headline-lg-mobile md:text-headline-lg text-deep-charcoal mb-6">
              A Legacy of Australian Craftsmanship
            </h2>
            <p className="font-body-md text-body-md text-on-surface-variant mb-6">
              Founded on the principles of integrity and meticulous attention to detail, Extension Flooring operates as a premier provider of high-end architectural coverings and structural carpentry across Western Australia.
            </p>
            <p className="font-body-md text-body-md text-on-surface-variant mb-8">
              We view every project—from bespoke custom residential builds to large-scale commercial fit-outs—as an opportunity to demonstrate our commitment to quality, structural durability, and aesthetic excellence.
            </p>
          </div>

          <div className="md:col-span-7 grid grid-cols-2 gap-4 h-[500px] md:h-[600px]">
            <div className="col-span-1 h-full rounded-lg overflow-hidden bg-surface-container-high relative group">
              <img
                src={assetPath('/images/about-wood-grain.webp')}
                alt="Detailed wood grain"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>
            <div className="col-span-1 grid grid-rows-2 gap-4 h-full">
              <div className="row-span-1 rounded-lg overflow-hidden bg-surface-container-high relative group">
                <img
                  src={assetPath('/images/premium-carpeting.webp')}
                  alt="Premium Carpeting"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="row-span-1 rounded-lg bg-deep-charcoal p-8 flex flex-col justify-end">
                <span className="material-symbols-outlined text-[48px] text-warm-oak mb-4">architecture</span>
                <h3 className="font-headline-md text-headline-md text-stucco-white mb-2">Precision Engineered</h3>
                <p className="font-label-sm text-label-sm text-surface-variant/80 uppercase tracking-wider">FOR LASTING DURABILITY</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="bg-surface-container-low py-24 w-full">
        <div className="max-w-max-width mx-auto px-margin-mobile md:px-margin-desktop">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="font-headline-lg-mobile md:font-headline-lg text-headline-lg-mobile md:text-headline-lg text-deep-charcoal mb-4">
              Why Choose Extension Flooring
            </h2>
            <p className="font-body-md text-body-md text-on-surface-variant">
              We partner with Western Australia’s premier project builders and leading flooring enterprises to deliver engineered structural precision that complies with rigorous industry standards.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter">
            {features.map(({ icon, color, title, desc }) => (
              <div key={title} className="bg-stucco-white p-8 rounded-lg border border-outline-variant/20 hover:border-heritage-blue/30 transition-colors duration-300">
                <div className="w-12 h-12 bg-surface flex items-center justify-center rounded mb-6">
                  <span className={`material-symbols-outlined text-[28px] ${color}`}>{icon}</span>
                </div>
                <h3 className="font-headline-md text-headline-md text-deep-charcoal mb-3">{title}</h3>
                <p className="font-body-md text-body-md text-on-surface-variant">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-max-width mx-auto px-margin-mobile md:px-margin-desktop py-24">
        <div className="bg-deep-charcoal rounded-xl p-12 md:p-20 text-center relative overflow-hidden">
          <div className="absolute -top-24 -right-24 w-96 h-96 bg-stucco-white/5 rounded-full blur-3xl" />
          <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-heritage-blue/10 rounded-full blur-3xl" />
          <div className="relative z-10 max-w-4xl mx-auto">
            <h2 className="font-headline-lg-mobile md:font-headline-lg text-headline-lg-mobile md:text-headline-lg text-stucco-white mb-6">
              Ready to Elevate Your Space?
            </h2>
            <p className="font-body-lg text-body-lg text-surface-variant mb-10 max-w-3xl mx-auto">
              Contact us today to discuss your project requirements. Our specialised team is ready to provide comprehensive technical consultations and tailored solutions for premier residential and commercial builds across Western Australia.
            </p>
            <Link
              to="/contact"
              className="bg-stucco-white text-deep-charcoal font-label-bold text-label-bold uppercase px-8 py-4 rounded hover:bg-surface-variant transition-colors duration-300 inline-flex items-center gap-2 group"
            >
              Request a Consultation
              <span className="material-symbols-outlined text-[20px] transition-transform group-hover:translate-x-1">arrow_forward</span>
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
