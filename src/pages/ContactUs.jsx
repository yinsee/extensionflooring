const contactDetails = [
  {
    icon: 'location_on',
    title: 'Office Address',
    content: (
      <>
        Level 4, 120 Spencer Street<br />
        Sydney NSW 2000<br />
        Australia
      </>
    ),
  },
  {
    icon: 'call',
    title: 'Phone',
    content: (
      <a href="tel:+61290000000" className="hover:text-heritage-blue transition-colors focus:outline-none focus:ring-1 focus:ring-heritage-blue">
        +61 2 9000 0000
      </a>
    ),
  },
  {
    icon: 'mail',
    title: 'Email',
    content: (
      <a href="mailto:info@extensionflooring.com.au" className="hover:text-heritage-blue transition-colors focus:outline-none focus:ring-1 focus:ring-heritage-blue">
        info@extensionflooring.com.au
      </a>
    ),
  },
  {
    icon: 'schedule',
    title: 'Business Hours',
    content: (
      <>
        Monday – Friday: 7:00 AM – 5:00 PM<br />
        Saturday: 8:00 AM – 1:00 PM<br />
        Sunday: Closed
      </>
    ),
  },
]

export default function ContactUs() {
  return (
    <>
      {/* Hero */}
      <section className="relative h-[400px] md:h-[500px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-deep-charcoal/60 z-10" />
          <img
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuAq8-Ebpsne4EWsnvF8PbCRq4WgGuIsvJpozTLZLzzfWFuqWX7h7piKCs4viO72jcRA8LPhC2EyKYS78CZo_7U9w2kip9QWsf4YpS2ZtWvlO3T-vi2j3qxS1NLR_Rj8ZMghVDPCO7x0mqXf1MfQd6W1V5HCxcMhlR5ZQVJErUfqcuG6Py5NBV2LEfb6VC2JuG70QCL7MEnSNCjpLPE-LwDXQj5zdZpqJUd-z7dCw1Zl1D0JLIkq-vY74p5fzuEuT8TPnvrHlMpOF_Wi"
            alt="Carpentry Workshop Background"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="relative z-20 text-center px-margin-mobile md:px-margin-desktop max-w-max-width mx-auto w-full">
          <h1 className="font-display-lg text-display-lg text-stucco-white mb-4 uppercase">Contact Us</h1>
          <p className="font-body-lg text-body-lg text-surface-container-low max-w-2xl mx-auto">
            Get in touch with our team of specialists for your next premium flooring or carpentry project in Sydney.
          </p>
        </div>
      </section>

      {/* Contact content */}
      <section className="py-16 md:py-24 px-margin-mobile md:px-margin-desktop w-full max-w-max-width mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter lg:gap-16">

          {/* Contact info */}
          <div className="lg:col-span-4 space-y-12">
            <div>
              <h2 className="font-headline-md text-headline-md text-deep-charcoal mb-8 border-b border-outline-variant/30 pb-4">Our Details</h2>
              <div className="space-y-8">
                {contactDetails.map(({ icon, title, content }) => (
                  <div key={title} className="flex items-start gap-4 group">
                    <div className="w-12 h-12 rounded-lg bg-surface-container-high flex items-center justify-center flex-shrink-0 group-hover:bg-heritage-blue transition-colors duration-300">
                      <span className="material-symbols-outlined text-deep-charcoal group-hover:text-stucco-white transition-colors duration-300">{icon}</span>
                    </div>
                    <div>
                      <h3 className="font-label-bold text-label-bold text-deep-charcoal uppercase mb-2">{title}</h3>
                      <p className="font-body-md text-body-md text-on-surface-variant">{content}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Inquiry form */}
          <div className="lg:col-span-8">
            <div className="bg-stucco-white border border-surface-container-highest p-8 md:p-12 rounded-lg">
              <h2 className="font-headline-md text-headline-md text-deep-charcoal mb-8">Send an Inquiry</h2>
              <form className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="block font-label-bold text-label-bold text-deep-charcoal uppercase" htmlFor="first-name">First Name</label>
                    <input
                      id="first-name"
                      name="first-name"
                      type="text"
                      required
                      className="w-full bg-surface-container-lowest border border-deep-charcoal/20 focus:border-heritage-blue focus:ring-0 focus:outline-none rounded px-4 py-3 font-body-md text-body-md text-on-surface transition-colors duration-200"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="block font-label-bold text-label-bold text-deep-charcoal uppercase" htmlFor="last-name">Last Name</label>
                    <input
                      id="last-name"
                      name="last-name"
                      type="text"
                      required
                      className="w-full bg-surface-container-lowest border border-deep-charcoal/20 focus:border-heritage-blue focus:ring-0 focus:outline-none rounded px-4 py-3 font-body-md text-body-md text-on-surface transition-colors duration-200"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="block font-label-bold text-label-bold text-deep-charcoal uppercase" htmlFor="email">Email Address</label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      className="w-full bg-surface-container-lowest border border-deep-charcoal/20 focus:border-heritage-blue focus:ring-0 focus:outline-none rounded px-4 py-3 font-body-md text-body-md text-on-surface transition-colors duration-200"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="block font-label-bold text-label-bold text-deep-charcoal uppercase" htmlFor="phone">Phone Number</label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      className="w-full bg-surface-container-lowest border border-deep-charcoal/20 focus:border-heritage-blue focus:ring-0 focus:outline-none rounded px-4 py-3 font-body-md text-body-md text-on-surface transition-colors duration-200"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="block font-label-bold text-label-bold text-deep-charcoal uppercase" htmlFor="service-type">Service Required</label>
                  <select
                    id="service-type"
                    name="service-type"
                    className="w-full bg-surface-container-lowest border border-deep-charcoal/20 focus:border-heritage-blue focus:ring-0 focus:outline-none rounded px-4 py-3 font-body-md text-body-md text-on-surface transition-colors duration-200"
                  >
                    <option value="" disabled defaultValue="">Select a service...</option>
                    <option value="hardwood">Hardwood Flooring</option>
                    <option value="vinyl">Vinyl Flooring</option>
                    <option value="carpets">Carpets</option>
                    <option value="carpentry">General Carpentry</option>
                    <option value="other">Other Inquiry</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="block font-label-bold text-label-bold text-deep-charcoal uppercase" htmlFor="message">Project Details</label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    required
                    className="w-full bg-surface-container-lowest border border-deep-charcoal/20 focus:border-heritage-blue focus:ring-0 focus:outline-none rounded px-4 py-3 font-body-md text-body-md text-on-surface transition-colors duration-200 resize-none"
                  />
                </div>
                <div className="pt-4">
                  <button
                    type="submit"
                    className="w-full md:w-auto inline-flex items-center justify-center px-8 py-4 bg-deep-charcoal text-on-primary font-label-bold text-label-bold uppercase rounded hover:bg-heritage-blue transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-heritage-blue focus:ring-offset-2"
                  >
                    Submit Inquiry
                    <span className="material-symbols-outlined ml-2 text-sm">arrow_forward</span>
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Map section */}
      <section className="w-full h-[400px] bg-surface-container-high relative">
        <img
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuBg7hCHa68j6Sty1pLsUwXyBrLrHQAxc9UqaoS1jXu9z77N6MqYx1Uk38JbNUk5Du7BBsRs3WVk-jmkSg3YOOoieFP4qSWdEuD7FxQiNgLnvzmUZEKW38Xf8r2ezRSV_KBFfPMisYAxmpHtGUtAX52am9MarIwzTE8UrzP2uNwZn_wAN5l7AUIGOj7pySKaBFkltgYL8j953o9nbhEqX_8kBG9l7ycCFgYoEjqGLi28aVdjBkm0LXrb7uvIMp4his3BuzumeUmCOuof"
          alt="Map of Sydney Office Location"
          className="w-full h-full object-cover opacity-60"
        />
        <div className="absolute inset-0 flex items-center justify-center md:justify-start md:px-margin-desktop pointer-events-none">
          <div className="bg-stucco-white p-6 border border-surface-container-highest shadow-2xl rounded-lg max-w-sm pointer-events-auto">
            <div className="flex items-center gap-3 mb-2">
              <span className="inline-block w-2 h-2 bg-heritage-blue rounded-full" />
              <h4 className="font-label-bold text-label-bold text-deep-charcoal uppercase">Headquarters</h4>
            </div>
            <p className="font-body-md text-body-md text-on-surface-variant">Sydney Central Business District</p>
          </div>
        </div>
      </section>
    </>
  )
}
