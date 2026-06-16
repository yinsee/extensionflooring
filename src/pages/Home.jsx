import { Link } from 'react-router-dom'

import { assetPath } from '../utils/assets'

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative h-[600px] md:h-[720px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-deep-charcoal/60 z-10" />
          <img
            src={assetPath('/images/hero-craftsman.webp')}
            alt="Premium hardwood flooring installation"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="relative z-20 text-center px-margin-mobile md:px-margin-desktop max-w-max-width mx-auto w-full">
          <h1 className="font-display-lg text-3xl sm:text-5xl lg:text-6xl text-stucco-white mb-6 uppercase tracking-tight leading-tight">
            MASTER CARPENTRY, STRUCTURAL<br className="hidden md:inline" /> FLOORING & CUSTOM STAIRS
          </h1>
          <p className="font-body-lg text-body-lg text-surface-container-low max-w-3xl mx-auto mb-10 leading-relaxed">
            Qualified carpenters delivering precise flooring, complex timber staircase construction, and high-end fixing carpentry across Western Australia.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/contact"
              className="inline-flex items-center justify-center px-8 py-4 bg-deep-charcoal text-on-primary font-label-bold text-label-bold uppercase rounded hover:bg-heritage-blue transition-colors duration-300"
            >
              Get a Quote
            </Link>
            <Link
              to="/services"
              className="inline-flex items-center justify-center px-8 py-4 border border-stucco-white text-stucco-white font-label-bold text-label-bold uppercase rounded hover:bg-stucco-white hover:text-deep-charcoal transition-colors duration-300"
            >
              Our Services
            </Link>
          </div>
        </div>
      </section>
      {/* Value Propositions inside Dark Section */}
      <section className="bg-deep-charcoal py-8 md:py-12 px-margin-mobile md:px-margin-desktop relative z-10 border-t border-b border-outline-variant/10">
        <div className="max-w-max-width mx-auto grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-0">
          {[
            {
              title: 'Major Project Solutions',
              icon: 'architecture',
              desc: 'Reliable carpentry services for complex residential and large-scale commercial developments across Western Australia.',
            },
            {
              title: 'Structurally Precise Carpentry',
              icon: 'square_foot',
              desc: 'We build precise sub-floors, custom timber stairs, and deliver high-end fixing carpentry to Australian standards.',
            },
            {
              title: 'Workplace Safety First',
              icon: 'health_and_safety',
              desc: 'Committed to the highest OHS standards. Our team maintains Working at Heights certification and adheres to all rigorous trade safety protocols.',
            },
            {
              title: 'Enduring Timber Quality',
              icon: 'workspace_premium',
              desc: 'We provide expert, guaranteed workmanship. Our professionals excel at reading and interpreting complex architectural plans with absolute accuracy.',
            },
          ].map(({ title, icon, desc }, index) => {
            let borderClasses = '';
            if (index === 0) {
              borderClasses = 'border-b border-outline-variant/10 md:border-r md:border-b xl:border-r xl:border-b-0 border-outline-variant/10';
            } else if (index === 1) {
              borderClasses = 'border-b border-outline-variant/10 md:border-b md:border-r-0 xl:border-r xl:border-b-0 border-outline-variant/10';
            } else if (index === 2) {
              borderClasses = 'border-b border-outline-variant/10 md:border-r md:border-b-0 xl:border-r xl:border-b-0 border-outline-variant/10';
            } else {
              borderClasses = 'border-b-0 md:border-0 xl:border-0 border-outline-variant/10';
            }

            return (
              <div
                key={title}
                className={`flex flex-col items-center text-center justify-start space-y-4 p-8 md:p-10 xl:p-12 ${borderClasses}`}
              >
                <div className="flex flex-col items-center gap-3">
                  <span className="material-symbols-outlined text-warm-oak text-5xl flex-shrink-0">
                    {icon}
                  </span>
                  <h3 className="font-headline-md text-lg sm:text-xl text-warm-oak uppercase tracking-wide font-bold">
                    {title}
                  </h3>
                </div>
                <p className="font-body-md text-sm text-surface-container-low leading-relaxed max-w-[280px] mx-auto">
                  {desc}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Services overview */}
      <section className="py-20 px-margin-mobile md:px-margin-desktop max-w-max-width mx-auto">
        <div className="text-center mb-16">
          <h2 className="font-headline-lg text-headline-lg text-deep-charcoal mb-4">Our Expertise</h2>
          <p className="font-body-lg text-body-lg text-on-surface-variant max-w-4xl mx-auto">
            From structural sub-flooring and custom staircases to high-end fixing carpentry and premium finishes, our qualified carpenters deliver architectural precision at every stage.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-gutter">
          {[
            {
              title: 'Structural Flooring Systems',
              desc: 'Precision installation of solid hardwood, engineered timber, and laminates. Guided by qualified carpenters from structural sub-floor alignment to flawless final finish.',
              img: assetPath('/images/structural-flooring.webp'),
            },
            {
              title: 'Custom Timber Staircases',
              desc: 'Structural construction and architectural cladding of bespoke timber staircases. Expertly cutting wood joints, installing treads, balustrades, and handrails.',
              img: assetPath('/images/custom-timber-staircases.webp'),
            },
            {
              title: 'Fixing & Finishing Carpentry',
              desc: 'High-end architectural fixing carpentry. Specialising in custom skirting boards, door and window frames, wall linings, and sub-floor leveling.',
              img: assetPath('/images/fixing-finishing-carpentry.webp'),
            },
            {
              title: 'Premium Carpeting',
              desc: 'High-performance acoustic tiles and luxury broadloom carpeting. Expertly tailored for executive commercial spaces and premium residential interiors, complementing our precise sub-floor preparation.',
              img: assetPath('/images/premium-carpeting.webp'),
            },
          ].map(({ title, desc, img }) => (
            <div key={title} className="bg-stucco-white border border-surface-variant rounded flex flex-col overflow-hidden group">
              <div className="h-64 w-full relative overflow-hidden bg-surface-container">
                <img
                  src={img}
                  alt={title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-6 flex flex-col flex-grow">
                <h3 className="font-headline-md text-headline-md text-deep-charcoal mb-3">{title}</h3>
                <p className="font-body-md text-body-md text-on-surface-variant flex-grow leading-relaxed">{desc}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="text-center mt-12">
          <Link
            to="/services"
            className="inline-flex items-center justify-center px-8 py-4 bg-deep-charcoal text-on-primary font-label-bold text-label-bold uppercase rounded hover:bg-heritage-blue transition-colors duration-300"
          >
            View All Services
            <span className="material-symbols-outlined ml-2 text-[18px]">arrow_forward</span>
          </Link>
        </div>
      </section>

      {/* CTA banner */}
      <section className="bg-surface-container-low py-20 px-margin-mobile md:px-margin-desktop">
        <div className="max-w-4xl mx-auto text-center border border-surface-variant p-12 rounded-xl bg-stucco-white shadow-[0_10px_30px_rgba(0,0,0,0.02)]">
          <h2 className="font-headline-lg text-headline-lg text-deep-charcoal mb-4">Ready to elevate your space?</h2>
          <p className="font-body-lg text-body-lg text-on-surface-variant mb-8">
            Contact our team for a professional consultation and a detailed project estimate.
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center justify-center px-8 py-4 bg-deep-charcoal text-on-primary font-label-bold text-label-bold uppercase rounded hover:bg-heritage-blue transition-colors duration-300"
          >
            Get a Quote
          </Link>
        </div>
      </section>
    </>
  )
}
