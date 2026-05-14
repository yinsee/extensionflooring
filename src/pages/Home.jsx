import { Link } from 'react-router-dom'

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative h-[600px] md:h-[720px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-deep-charcoal/60 z-10" />
          <img
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuD-dNIirP2_7SiJY4MG5UoP531VHR5fjgVv_H7PrrmoyO4qP6ZJGDBIyozlOHkADdkrWO61x4ws6kn7D_-8zNxDE3BwCa1SuNHUt77u75JV8qVx-_1E5C4utYFbiczlMZuBX-PWUWuyV3VsWxFbDHxEt6mvKZzBcs6vhD24CLjtuvVw3_vfC2qkAWURzvA2pcJXCJc_vj6YEcLgv3Tk56DmF6aD-J5CgPtSfy_sIBf4JB6DMe_QhRuzqnAHNO8pGgeqFy6yKpR4PUYG"
            alt="Premium hardwood flooring installation"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="relative z-20 text-center px-margin-mobile md:px-margin-desktop max-w-max-width mx-auto w-full">
          <h1 className="font-display-lg text-display-lg text-stucco-white mb-6 uppercase">
            Crafting Foundations<br />Building Trust
          </h1>
          <p className="font-body-lg text-body-lg text-surface-container-low max-w-2xl mx-auto mb-10">
            Premium carpentry and flooring specialists serving Greater Sydney. Over 15 years of architectural precision and enduring quality.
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

      {/* Stats bar */}
      <section className="bg-deep-charcoal py-12 px-margin-mobile md:px-margin-desktop">
        <div className="max-w-max-width mx-auto grid grid-cols-2 md:grid-cols-4 gap-gutter text-center">
          {[
            { value: '15+', label: 'Years Experience' },
            { value: '500+', label: 'Projects Completed' },
            { value: '100%', label: 'Licensed & Insured' },
            { value: '5★', label: 'Client Rating' },
          ].map(({ value, label }) => (
            <div key={label}>
              <p className="font-headline-md text-headline-md text-warm-oak">{value}</p>
              <p className="font-label-sm text-label-sm text-outline-variant uppercase tracking-widest mt-1">{label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Services overview */}
      <section className="py-20 px-margin-mobile md:px-margin-desktop max-w-max-width mx-auto">
        <div className="text-center mb-16">
          <h2 className="font-headline-lg text-headline-lg text-deep-charcoal mb-4">Our Expertise</h2>
          <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl mx-auto">
            From premium hardwood to bespoke carpentry, we deliver architectural precision at every stage.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter">
          {[
            {
              title: 'Hardwood & Laminate',
              tag: 'Premium',
              tagColor: 'bg-warm-oak',
              desc: 'European oak, walnut, and high-durability laminates installed with precision fitting and acoustic dampening.',
              img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAV1bWoSjr0EDvagyylXEzgblWyeaxkRe5UI8b3tWGS6wiL9_n8bBsKb0UkiXLuY9md4EvigEXJklCJGsU4nE0TaEL6rRP4VNo_yQHs_FR6Eofc9PqARosHvJQZXsaNFLKUZgr2QdS7HF40xDmKIQkjPbTwQUFmGfyZtolbKO81gjib9ILA-2ZXzgZxxBi3SSjuptMyjyIxUxNSaFc-KHFacRwnrurawL4pEdVQp2PyrisKJ-WYiZpDViyWIEeQWbbKnP3CNQStAQfJ',
            },
            {
              title: 'Premium Carpets',
              tag: null,
              tagColor: '',
              desc: 'Luxurious broadloom and carpet tiles for executive offices, luxury residences, and acoustic environments.',
              img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAXQq0emsMbAX88P3Us6qnxRctdJDynU9ZMInUH8YCQSjWeVaZJYkIkhZaiSCeqnRIHAvhnENxwz9z-V35BWijyOnfYqxQXNR1SoGT6hurNwXyxZy_8EqJXqkCHP0TuAE9BdHmRZl60eHwD13RoyojjHtM41d9Kq1xLnOa4CnzwfIT7f9oyWNSKQ9_OuFdcz_wjuAZqG0aE8zb4ysagkNtGKa64jqH9AIikH-Dt0NyrhDAAdtN4mHAyBCa86KbAfP_L2PQWLgCWzWmy',
            },
            {
              title: 'Bespoke Carpentry',
              tag: 'Custom',
              tagColor: 'bg-deep-charcoal',
              desc: 'Custom skirting boards, architectural trim, staircase cladding, and structural sub-floor leveling.',
              img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD65wcYsHXbgnbCtKafrMmrn2o1JYEEFxpvzkVQMIv1TH0uMKkp9zbEoeVnQXq1RUROecXcT0_tMqCg8E0ACav_SS4wtCDhtIsbR1uST-jhynG8lJVVEScQwOAu_JtwEnfWyEYE_oNLMuCzvIIFM8urbMOdGbG8Rx-HDVaXfNhHNIQoky0BOog9TJZ1A1jYprZYrIqp0ERMgaziimGwViEFLc32J_RfPqwVFd07CJhOyZZ-6OzalbEFvCDfEExyakYMTe2HXYueKFOV',
            },
          ].map(({ title, tag, tagColor, desc, img }) => (
            <div key={title} className="bg-stucco-white border border-surface-variant rounded flex flex-col overflow-hidden group">
              <div className="h-64 w-full relative overflow-hidden">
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
              <div className="p-6 flex flex-col flex-grow">
                <h3 className="font-headline-md text-headline-md text-deep-charcoal mb-3">{title}</h3>
                <p className="font-body-md text-body-md text-on-surface-variant flex-grow">{desc}</p>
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
