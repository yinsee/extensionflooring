import { useState } from 'react'
import { assetPath } from '../utils/assets'

const WEB3FORMS_KEY = 'c350c18f-17ca-4d36-a57f-0bd209b1bed2'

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

const inputClass = 'w-full bg-surface-container-lowest border border-deep-charcoal/20 focus:border-heritage-blue focus:ring-0 focus:outline-none rounded px-4 py-3 font-body-md text-body-md text-on-surface transition-colors duration-200'

export default function ContactUs() {
  const [status, setStatus] = useState('idle') // idle | submitting | success | error
  const [errorMsg, setErrorMsg] = useState('')

  async function handleSubmit(e) {
    e.preventDefault()
    setStatus('submitting')
    setErrorMsg('')

    const data = new FormData(e.target)
    data.append('access_key', WEB3FORMS_KEY)

    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: data,
      })
      const json = await res.json()
      if (json.success) {
        setStatus('success')
        e.target.reset()
      } else {
        setStatus('error')
        setErrorMsg(json.message || 'Submission failed. Please try again.')
      }
    } catch {
      setStatus('error')
      setErrorMsg('Network error. Please check your connection and try again.')
    }
  }

  return (
    <>
      {/* Hero */}
      <section className="relative h-[400px] md:h-[500px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-deep-charcoal/60 z-10" />
          <img
            src={assetPath('/images/hero-contact.jpg')}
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

              {/* Success state */}
              {status === 'success' ? (
                <div className="flex flex-col items-center justify-center py-16 text-center gap-4">
                  <div className="w-16 h-16 rounded-full bg-industrial-teal/10 flex items-center justify-center">
                    <span className="material-symbols-outlined text-[40px] text-industrial-teal">check_circle</span>
                  </div>
                  <h3 className="font-headline-md text-headline-md text-deep-charcoal">Inquiry Sent!</h3>
                  <p className="font-body-md text-body-md text-on-surface-variant max-w-sm">
                    Thank you for getting in touch. Our team will respond within one business day.
                  </p>
                  <button
                    onClick={() => setStatus('idle')}
                    className="mt-4 font-label-bold text-label-bold text-heritage-blue uppercase hover:underline"
                  >
                    Send another inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Honeypot anti-spam */}
                  <input type="checkbox" name="botcheck" className="hidden" />
                  <input type="hidden" name="subject" value="New inquiry from Extension Flooring" />
                  <input type="hidden" name="from_name" value="Extension Flooring Website" />

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="block font-label-bold text-label-bold text-deep-charcoal uppercase" htmlFor="first-name">First Name</label>
                      <input id="first-name" name="first_name" type="text" required className={inputClass} />
                    </div>
                    <div className="space-y-2">
                      <label className="block font-label-bold text-label-bold text-deep-charcoal uppercase" htmlFor="last-name">Last Name</label>
                      <input id="last-name" name="last_name" type="text" required className={inputClass} />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="block font-label-bold text-label-bold text-deep-charcoal uppercase" htmlFor="email">Email Address</label>
                      <input id="email" name="email" type="email" required className={inputClass} />
                    </div>
                    <div className="space-y-2">
                      <label className="block font-label-bold text-label-bold text-deep-charcoal uppercase" htmlFor="phone">Phone Number</label>
                      <input id="phone" name="phone" type="tel" className={inputClass} />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="block font-label-bold text-label-bold text-deep-charcoal uppercase" htmlFor="service-type">Service Required</label>
                    <select id="service-type" name="service_type" className={inputClass}>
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
                      className={`${inputClass} resize-none`}
                    />
                  </div>

                  {status === 'error' && (
                    <div className="flex items-center gap-3 p-4 rounded bg-error-container text-on-error-container font-body-md text-body-md">
                      <span className="material-symbols-outlined text-[20px]">error</span>
                      {errorMsg}
                    </div>
                  )}

                  <div className="pt-4">
                    <button
                      type="submit"
                      disabled={status === 'submitting'}
                      className="w-full md:w-auto inline-flex items-center justify-center px-8 py-4 bg-deep-charcoal text-on-primary font-label-bold text-label-bold uppercase rounded hover:bg-heritage-blue transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-heritage-blue focus:ring-offset-2 disabled:opacity-60 disabled:cursor-not-allowed"
                    >
                      {status === 'submitting' ? (
                        <>
                          <span className="material-symbols-outlined mr-2 text-sm animate-spin">progress_activity</span>
                          Sending…
                        </>
                      ) : (
                        <>
                          Submit Inquiry
                          <span className="material-symbols-outlined ml-2 text-sm">arrow_forward</span>
                        </>
                      )}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Map section */}
      <section className="w-full h-[400px] bg-surface-container-high relative">
        <img
          src={assetPath('/images/contact-map.jpg')}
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
