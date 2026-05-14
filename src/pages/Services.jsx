import { Link } from 'react-router-dom'

const services = [
  {
    title: 'Hardwood & Laminate',
    tag: 'Premium',
    tagColor: 'bg-warm-oak',
    desc: 'We source and install top-tier engineered hardwood and high-durability laminates. Our precision fitting ensures seamless transitions, acoustic dampening, and long-lasting structural integrity for both residential and commercial spaces.',
    features: ['European Oak & Walnut finishes', 'Commercial-grade laminate options', 'Moisture barrier & underlayment expertise'],
    img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAV1bWoSjr0EDvagyylXEzgblWyeaxkRe5UI8b3tWGS6wiL9_n8bBsKb0UkiXLuY9md4EvigEXJklCJGsU4nE0TaEL6rRP4VNo_yQHs_FR6Eofc9PqARosHvJQZXsaNFLKUZgr2QdS7HF40xDmKIQkjPbTwQUFmGfyZtolbKO81gjib9ILA-2ZXzgZxxBi3SSjuptMyjyIxUxNSaFc-KHFacRwnrurawL4pEdVQp2PyrisKJ-WYiZpDViyWIEeQWbbKnP3CNQStAQfJ',
  },
  {
    title: 'Premium Carpets',
    tag: null,
    tagColor: '',
    desc: 'Experience ultimate comfort and acoustic control with our curated selection of broadloom and carpet tiles. Ideal for executive offices, luxury residences, and specialized acoustic environments.',
    features: ['100% Wool & Nylon blends', 'Custom sizing & binding services', 'Heavy-traffic commercial solutions'],
    img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAXQq0emsMbAX88P3Us6qnxRctdJDynU9ZMInUH8YCQSjWeVaZJYkIkhZaiSCeqnRIHAvhnENxwz9z-V35BWijyOnfYqxQXNR1SoGT6hurNwXyxZy_8EqJXqkCHP0TuAE9BdHmRZl60eHwD13RoyojjHtM41d9Kq1xLnOa4CnzwfIT7f9oyWNSKQ9_OuFdcz_wjuAZqG0aE8zb4ysagkNtGKa64jqH9AIikH-Dt0NyrhDAAdtN4mHAyBCa86KbAfP_L2PQWLgCWzWmy',
  },
  {
    title: 'Bespoke Carpentry',
    tag: 'Custom',
    tagColor: 'bg-deep-charcoal',
    desc: 'Beyond flooring, we offer tailored carpentry services. From custom skirting boards and architectural trim to structural sub-floor leveling and bespoke staircase cladding, our master carpenters deliver flawless integration.',
    features: ['Architectural trim & molding', 'Staircase design & cladding', 'Structural sub-floor preparation'],
    img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD65wcYsHXbgnbCtKafrMmrn2o1JYEEFxpvzkVQMIv1TH0uMKkp9zbEoeVnQXq1RUROecXcT0_tMqCg8E0ACav_SS4wtCDhtIsbR1uST-jhynG8lJVVEScQwOAu_JtwEnfWyEYE_oNLMuCzvIIFM8urbMOdGbG8Rx-HDVaXfNhHNIQoky0BOog9TJZ1A1jYprZYrIqp0ERMgaziimGwViEFLc32J_RfPqwVFd07CJhOyZZ-6OzalbEFvCDfEExyakYMTe2HXYueKFOV',
  },
]

const processSteps = [
  { phase: '01', title: 'Consultation', desc: 'On-site assessment, material selection, and detailed moisture/level testing to inform our proposal.', done: true },
  { phase: '02', title: 'Preparation', desc: 'Sub-floor leveling, acoustic underlayment installation, and rigorous site protection measures.', done: true },
  { phase: '03', title: 'Installation', desc: 'Precision fitting by master tradesmen adhering to strict architectural tolerances and timelines.', done: false },
  { phase: '04', title: 'Handover', desc: 'Final inspection, site cleanup, and comprehensive care instruction delivery to the client.', done: false },
]

export default function Services() {
  return (
    <>
      {/* Hero */}
      <section className="w-full bg-surface-container-low py-20 px-margin-mobile md:px-margin-desktop">
        <div className="max-w-max-width mx-auto text-center">
          <h1 className="font-display-lg text-display-lg text-deep-charcoal mb-6">Our Services</h1>
          <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl mx-auto">
            Expert craftsmanship across hardwood, premium carpets, and bespoke carpentry. Delivering architectural precision and enduring quality to every project.
          </p>
        </div>
      </section>

      {/* Services grid */}
      <section className="py-20 px-margin-mobile md:px-margin-desktop max-w-max-width mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter">
          {services.map(({ title, tag, tagColor, desc, features, img }) => (
            <div key={title} className="bg-stucco-white border border-surface-variant rounded flex flex-col overflow-hidden group">
              <div className="h-64 bg-surface-container w-full relative overflow-hidden">
                <img
                  src={img}
                  alt={title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                {tag && (
                  <div className={`absolute top-4 left-4 ${tagColor} text-stucco-white px-3 py-1 rounded font-label-sm text-label-sm uppercase tracking-wider`}>
                    {tag}
                  </div>
                )}
              </div>
              <div className="p-6 flex-grow flex flex-col">
                <h3 className="font-headline-md text-headline-md text-deep-charcoal mb-3">{title}</h3>
                <p className="font-body-md text-body-md text-on-surface-variant mb-6 flex-grow">{desc}</p>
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
            <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl mx-auto">
              A systematic, transparent approach ensuring precision from the initial consultation to the final polish.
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
