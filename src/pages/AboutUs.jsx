import { Link } from 'react-router-dom'

const features = [
  {
    icon: 'verified',
    color: 'text-heritage-blue',
    title: 'Fully Licensed',
    desc: 'Fully accredited and licensed builders, ensuring all work meets rigorous Australian building codes and standards.',
  },
  {
    icon: 'carpenter',
    color: 'text-warm-oak',
    title: 'Master Craftsmen',
    desc: 'Our team consists of highly skilled specialists dedicated to the art of flawless installation and structural carpentry.',
  },
  {
    icon: 'handshake',
    color: 'text-industrial-teal',
    title: 'Client Partnership',
    desc: 'We operate with complete transparency, providing detailed consultations and reliable timelines for every project.',
  },
]

export default function AboutUs() {
  return (
    <>
      {/* Hero */}
      <section className="relative w-full h-[500px] md:h-[614px] flex items-center justify-center bg-deep-charcoal overflow-hidden">
        <img
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuD-dNIirP2_7SiJY4MG5UoP531VHR5fjgVv_H7PrrmoyO4qP6ZJGDBIyozlOHkADdkrWO61x4ws6kn7D_-8zNxDE3BwCa1SuNHUt77u75JV8qVx-_1E5C4utYFbiczlMZuBX-PWUWuyV3VsWxFbDHxEt6mvKZzBcs6vhD24CLjtuvVw3_vfC2qkAWURzvA2pcJXCJc_vj6YEcLgv3Tk56DmF6aD-J5CgPtSfy_sIBf4JB6DMe_QhRuzqnAHNO8pGgeqFy6yKpR4PUYG"
          alt="High end carpentry"
          className="absolute inset-0 w-full h-full object-cover opacity-60"
        />
        <div className="relative z-10 max-w-max-width mx-auto px-margin-mobile md:px-margin-desktop text-center">
          <h1 className="font-display-lg text-display-lg text-stucco-white mb-6 uppercase">
            Crafting Foundations<br />Building Trust
          </h1>
          <p className="font-body-lg text-body-lg text-surface-variant max-w-2xl mx-auto">
            Over 15 years of exceptional Australian carpentry and flooring solutions, blending traditional craftsmanship with modern architectural precision.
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
              Founded on the principles of integrity and meticulous attention to detail, Extension Flooring has grown from a specialised local outfit into a premier provider of high-end flooring and structural carpentry across Australia.
            </p>
            <p className="font-body-md text-body-md text-on-surface-variant mb-8">
              We view every project—whether a bespoke residential renovation or a large-scale commercial fit-out—as an opportunity to demonstrate our commitment to quality, durability, and aesthetic excellence.
            </p>
            <div className="flex items-center gap-4">
              <div className="h-16 w-1 bg-heritage-blue" />
              <div>
                <span className="block font-headline-md text-headline-md text-deep-charcoal">15+ Years</span>
                <span className="font-label-sm text-label-sm text-outline uppercase tracking-wider">Industry Experience</span>
              </div>
            </div>
          </div>

          <div className="md:col-span-7 grid grid-cols-2 gap-4 h-[500px] md:h-[600px]">
            <div className="col-span-1 h-full rounded-lg overflow-hidden bg-surface-container-high relative group">
              <img
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBjL4GIrS08DvtYtDDoEl8UwUea41s41lWkU59lW-3AaIRUi9qf2lcp8TVjLms5uEgayoITx1RHUz6R5U52B0g-ycnp22NsZZWViw8HPZHud_Uhn34GInflDzTBOSJdIpbyKLKFe9Dy6maOyRLajZCwS-6ZKU2xfGmbrFnIQJDKN9-VbcDX78Q9nLPrBtDmMqqXwk9vqyGBZ6h1W37CA_KIoBcTVI_7IpFZXWzFWVL210zT2VXcUH86GuFT8O7I6vZZxrw2FWCRhNbI"
                alt="Detailed wood grain"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>
            <div className="col-span-1 grid grid-rows-2 gap-4 h-full">
              <div className="row-span-1 rounded-lg overflow-hidden bg-surface-container-high relative group">
                <img
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuCasUVbMncIiC9wUF_0Sel55uGQHTD7aEXzZRVB4dpMXGDNQkbtmn6zwCABSoBHicAF1X9IXU5N_TEa00rMqjhQCuDZXEm4kTNVNAY81yN-Nfm5SerHSU5B-UJjAbWIW9-Q4mbeiQdGQKP_V77romixL3bMySE0Pd81HPTGS1k9Ksa5LI5T1GFKe_yXGZovmWBeq4zUxWEPrrVDZt5iV-V4JfjQnn6nX987oRyLfzOaRVnvJr4VCNg-dIf5ze2QbKLw67SNpUMJMdNF"
                  alt="Construction site"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="row-span-1 rounded-lg bg-deep-charcoal p-8 flex flex-col justify-end">
                <span className="material-symbols-outlined text-[48px] text-warm-oak mb-4">architecture</span>
                <h3 className="font-headline-md text-headline-md text-stucco-white mb-2">Precision Engineered</h3>
                <p className="font-label-sm text-label-sm text-surface-variant/80 uppercase tracking-wider">For lasting durability</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="bg-surface-container-low py-24 w-full">
        <div className="max-w-max-width mx-auto px-margin-mobile md:px-margin-desktop">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="font-headline-lg-mobile md:font-headline-lg text-headline-lg-mobile md:text-headline-lg text-deep-charcoal mb-4">
              Why Choose Extension Flooring
            </h2>
            <p className="font-body-md text-body-md text-on-surface-variant">
              We combine technical expertise with premium materials to deliver outcomes that stand the test of time.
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
          <div className="relative z-10 max-w-2xl mx-auto">
            <h2 className="font-headline-lg-mobile md:font-headline-lg text-headline-lg-mobile md:text-headline-lg text-stucco-white mb-6">
              Ready to Elevate Your Space?
            </h2>
            <p className="font-body-lg text-body-lg text-surface-variant mb-10">
              Contact us today to discuss your vision. Our team is ready to provide a detailed consultation and comprehensive quote.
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
