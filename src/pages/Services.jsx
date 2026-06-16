import { Link } from 'react-router-dom'

import { assetPath } from '../utils/assets'

const services = [
  {
    title: 'Structural Flooring Systems',
    desc: 'We execute premium solid hardwood, engineered timber, and laminate installations. Our qualified carpenters handle the entire structural layout, ensuring precise timber framing, complete moisture barriers, and sub-floor preparation that guarantee long-lasting structural integrity.',
    features: [
      'Solid Hardwood & Engineered Timber',
      'Structural Timber Framing & Sub-flooring'
    ],
    img: assetPath('/images/structural-flooring.webp'),
  },
  {
    title: 'Custom Timber Staircases',
    desc: 'Specialised carpentry in the structural construction and architectural cladding of bespoke timber staircases. Our team expertly reads plans, calculates layout alignment, cuts complex wood joints, and installs structural treads, risers, balustrades, and handrails to ensure maximum safety and structural trueness.',
    features: [
      'Structural Staircase Design & Construction',
      'Precise Layout Alignment & Wood Joints',
      'Treads, Balustrades & Timber Handrails'
    ],
    img: assetPath('/images/custom-timber-staircases.webp'),
  },
  {
    title: 'Fixing & Finishing Carpentry',
    desc: 'Beyond surface floor coverings, we deliver high-end architectural fixing carpentry. We specialise in the precision installation of custom skirting boards, architraves, door/window frame adjustments, wall linings, and precision structural sub-floor leveling.',
    features: [
      'Custom Skirting Boards & Architraves',
      'Door & Window Frame Integration',
      'Wall Linings & Precision Sub-floor Leveling'
    ],
    img: assetPath('/images/fixing-finishing-carpentry.webp'),
  },
  {
    title: 'Premium Carpeting',
    desc: 'High-performance acoustic carpet tiles and luxury broadloom installations. Our coverings are tailored for commercial environments, executive offices, and premium residential spaces requiring strict compliance with architectural and acoustic specifications.',
    features: [
      '100% Wool & High-Performance Nylon Blends',
      'Custom Stitching & Architectural Binding',
      'Heavy-Traffic Commercial Acoustic Solutions'
    ],
    img: assetPath('/images/premium-carpeting.webp'),
  },
]

const processSteps = [
  { phase: '01', title: 'Consultation', desc: 'On-site assessment, material selection, and detailed moisture/level testing to inform our proposal.', done: true },
  { phase: '02', title: 'Preparation', desc: 'Blueprints Review & Sub-floor Engineering: Reading architectural plans, calculating material layouts, executing precise sub-floor leveling, and installing acoustic underlayment.', done: true },
  { phase: '03', title: 'Installation', desc: 'Structural Execution: Precision fitting and framing by qualified carpenters, cutting exact joints, and verifying the trueness and alignment of all timber structures.', done: false },
  { phase: '04', title: 'Handover', desc: 'Final inspection, site cleanup, and comprehensive care instruction delivery to the client.', done: false },
]

export default function Services() {
  return (
    <>
      {/* Hero */}
      <section className="w-full bg-surface-container-low py-20 px-margin-mobile md:px-margin-desktop">
        <div className="max-w-max-width mx-auto text-center">
          <h1 className="font-display-lg text-display-lg text-deep-charcoal mb-6">Our Services</h1>
          <p className="font-body-lg text-body-lg text-on-surface-variant max-w-3xl mx-auto">
            Master carpentry and precision structural flooring solutions engineered to the highest Australian standards. Delivering architectural integrity across Western Australia.
          </p>
        </div>
      </section>

      {/* Services grid */}
      <section className="py-20 px-margin-mobile md:px-margin-desktop max-w-max-width mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-gutter">
          {services.map(({ title, desc, features, img }) => (
            <div key={title} className="bg-stucco-white border border-surface-variant rounded flex flex-col overflow-hidden group">
              <div className="h-64 bg-surface-container w-full relative overflow-hidden">
                <img
                  src={img}
                  alt={title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-6 flex-grow flex flex-col">
                <h3 className="font-headline-md text-headline-md text-deep-charcoal mb-3">{title}</h3>
                <p className="font-body-md text-body-md text-on-surface-variant mb-6 flex-grow leading-relaxed">{desc}</p>
                <ul className="space-y-2">
                  {features.map((f) => (
                    <li key={f} className="flex items-start text-on-surface font-body-md text-body-md">
                      <span className="material-symbols-outlined text-heritage-blue mr-2 text-[20px]">chevron_right</span>
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Process */}
      <section className="py-20 px-margin-mobile md:px-margin-desktop bg-surface-container-low border-y border-surface-variant">
        <div className="max-w-max-width mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-headline-lg text-headline-lg text-deep-charcoal mb-4">The Extension Process</h2>
            <p className="font-body-lg text-body-lg text-on-surface-variant max-w-3xl mx-auto">
              A systematic, transparent approach ensuring technical precision from the initial consultation to the final structural handover.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {processSteps.map(({ phase, title, desc, done }) => (
              <div
                key={phase}
                className={`relative pl-6 md:pl-0 border-l-2 md:border-l-0 md:border-t-2 ${done ? 'border-industrial-teal' : 'border-surface-variant'} pt-6 md:pt-8 md:mt-8`}
              >
                <div className={`absolute -left-[9px] top-0 md:-top-[9px] md:left-0 w-4 h-4 ${done ? 'bg-industrial-teal' : 'bg-surface-variant'} rounded-full shadow-[0_0_0_4px_#f3f3f3]`} />
                <h4 className={`font-label-bold text-label-bold ${done ? 'text-industrial-teal' : 'text-outline-variant'} uppercase mb-2`}>
                  Phase {phase}
                </h4>
                <h3 className="font-headline-md text-headline-md text-deep-charcoal mb-3">{title}</h3>
                <p className="font-body-md text-body-md text-on-surface-variant">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-margin-mobile md:px-margin-desktop bg-stucco-white">
        <div className="max-w-4xl mx-auto text-center border border-surface-variant p-12 rounded bg-surface-bright shadow-[0_10px_30px_rgba(0,0,0,0.02)]">
          <h2 className="font-headline-lg text-headline-lg font-bold text-deep-charcoal mb-4">Ready to elevate your space?</h2>
          <p className="font-body-lg text-body-lg text-on-surface-variant mb-8">
            Contact our team for a professional consultation and a detailed project estimate.
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center justify-center px-8 py-4 bg-deep-charcoal text-on-primary font-label-bold text-label-bold uppercase rounded hover:bg-heritage-blue transition-colors duration-300 shadow-[0_10px_30px_rgba(0,0,0,0.05)]"
          >
            Get a Quote
          </Link>
        </div>
      </section>
    </>
  )
}
