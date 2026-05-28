import { useState } from 'react'
import { assetPath } from '../utils/assets'

const WEB3FORMS_KEY = 'c350c18f-17ca-4d36-a57f-0bd209b1bed2'

const contactDetails = [
  {
    icon: 'location_on',
    title: 'Office Address',
    content: (
      <>
        5A Ionic Street, Rossmoyne, WA<br />
        6148
      </>
    ),
  },
  {
    icon: 'call',
    title: 'Phone',
    content: (
      <a href="tel:0400000000" className="hover:text-heritage-blue transition-colors focus:outline-none focus:ring-1 focus:ring-heritage-blue">
        04xx xxx xxx
      </a>
    ),
  },
  {
    icon: 'mail',
    title: 'Email',
    content: (
      <a href="mailto:projects@extensionflooring.com.au" className="hover:text-heritage-blue transition-colors focus:outline-none focus:ring-1 focus:ring-heritage-blue">
        projects@extensionflooring.com.au
      </a>
    ),
  },
  {
    icon: 'schedule',
    title: 'Business Hours',
    content: (
      <>
        Monday – Friday: 9:00 AM – 5:00 PM<br />
        Saturday & Sunday: Closed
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
            src={assetPath('/images/hero-contact.webp')}
            alt="Carpentry Workshop Background"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="relative z-20 text-center px-margin-mobile md:px-margin-desktop max-w-max-width mx-auto w-full">
          <h1 className="font-display-lg text-display-lg text-stucco-white mb-4 uppercase">Contact Us</h1>
          <p className="font-body-lg text-body-lg text-surface-container-low max-w-2xl mx-auto">
            Get in touch with our team of qualified specialists for your next premium flooring or carpentry project in Western Australia.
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
                      <option value="hardwood">Structural Flooring Systems</option>
                      <option value="staircases">Custom Timber Staircases</option>
                      <option value="carpentry">Fixing & Finishing Carpentry</option>
                      <option value="carpets">Premium Carpeting</option>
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
      <section className="w-full h-[400px] relative bg-surface-container-high overflow-hidden">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3382.4920677595304!2d115.8667165766299!3d-32.035582073977536!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2a32bcd8d7c38631%3A0xc12ecc43b6ce915a!2s5A%20Ionic%20St%2C%20Rossmoyne%20WA%206148%2C%20Australia!5e0!3m2!1sen!2sau!4v1716900000000!5m2!1sen!2sau"
          width="100%"
          height="520"
          style={{ border: 0, marginTop: '-120px' }}
          allowFullScreen=""
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="Google Map of 5A Ionic St, Rossmoyne WA 6148, Australia"
          className="absolute top-0 left-0 w-full opacity-80"
        />
        <div className="absolute inset-0 flex items-center justify-center md:justify-start md:px-margin-desktop pointer-events-none z-10">
          <div className="bg-stucco-white p-6 border border-surface-container-highest shadow-2xl rounded-lg max-w-sm pointer-events-auto flex items-start gap-4">
            <div className="flex-grow">
              <div className="flex items-center gap-3 mb-2">
                <span className="inline-block w-2 h-2 bg-heritage-blue rounded-full" />
                <h4 className="font-label-bold text-label-bold text-deep-charcoal uppercase">Headquarters</h4>
              </div>
              <p className="font-body-md text-body-md text-on-surface-variant">5A Ionic Street, Rossmoyne, WA 6148</p>
            </div>
            <a
              href="https://www.google.com/maps/place/5A+Ionic+St,+Rossmoyne+WA+6148,+Australia/@-32.0325606,115.8507391,14.02z/data=!4m6!3m5!1s0x2a32bcd8d7c38631:0xc12ecc43b6ce915a!8m2!3d-32.0355821!4d115.8692915!16s%2Fg%2F11c4d04qv4"
              target="_blank"
              rel="noopener noreferrer"
              className="text-deep-charcoal hover:text-heritage-blue transition-colors self-center p-2 rounded hover:bg-surface-container-high flex items-center justify-center focus:outline-none focus:ring-1 focus:ring-heritage-blue"
              title="Open in Google Maps"
            >
              <span className="material-symbols-outlined text-[24px]">open_in_new</span>
            </a>
          </div>
        </div>
      </section>
    </>
  )
}
