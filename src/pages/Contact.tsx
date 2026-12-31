import { useState, FormEvent } from 'react'
import {
  Phone,
  Mail,
  MapPin,
  MessageCircle,
  Instagram,
  Send,
  CheckCircle,
  AlertCircle,
} from 'lucide-react'
import { Button } from '@/components/ui'
import { site } from '@/content/site'
import { social } from '@/content/social'

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    message: '',
  })
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
  const [errorMessage, setErrorMessage] = useState('')

  const endpoint = import.meta.env.VITE_FORM_ENDPOINT

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    if (!formData.name.trim() || !formData.message.trim()) {
      setStatus('error')
      setErrorMessage('Please fill in your name and message.')
      return
    }
    setStatus('loading')
    setErrorMessage('')

    if (endpoint) {
      try {
        const res = await fetch(endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(formData),
        })
        if (res.ok) {
          setStatus('success')
          setFormData({ name: '', phone: '', email: '', message: '' })
        } else {
          throw new Error('Server responded with an error')
        }
      } catch (err) {
        setStatus('error')
        setErrorMessage('Unable to send message via form endpoint. Please email us directly.')
      }
    } else {
      // Mailto fallback
      const subject = encodeURIComponent(`Taal Chakra Website Inquiry from ${formData.name}`)
      const body = encodeURIComponent(
        `Name: ${formData.name}\nPhone: ${formData.phone}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
      )
      window.location.href = `mailto:${site.contact.email}?subject=${subject}&body=${body}`
      setStatus('success')
    }
  }

  return (
    <div className="bg-cream">
      {/* Page Header */}
      <section className="bg-navy-dark text-cream pt-28 sm:pt-32 pb-16 sm:pb-20 md:pt-40 md:pb-28 relative overflow-hidden">
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-5">
          <img
            src="/images/logo/logo-transparent.png"
            alt=""
            className="w-[500px] h-[500px] object-contain animate-spin-slow"
          />
        </div>
        <div className="container-narrow relative z-10">
          <div className="heading-line mb-4 bg-peach" />
          <h1 className="text-display font-heading font-medium tracking-tight mb-4">
            Get in Touch
          </h1>
          <p className="mt-4 text-cream/70 text-lg max-w-2xl font-body">
            Whether inquiring about admissions, baithaks, workshops, or NAADPARVA 2027, we would love to hear from you.
          </p>
        </div>
      </section>

      {/* Contact Content Grid */}
      <section className="section-padding">
        <div className="container-narrow">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Form Column */}
            <div className="lg:col-span-7 bg-white p-5 sm:p-8 md:p-10 border border-navy/10 rounded-sm shadow-sm">
              <h2 className="text-h2 font-heading font-semibold text-navy mb-2">
                Send a Message
              </h2>
              <p className="text-ink/65 font-body text-sm mb-8">
                Fill in the details below and we will get back to you promptly.
              </p>

              {status === 'success' ? (
                <div className="p-6 bg-green-50 border border-green-200 rounded-sm text-center space-y-3">
                  <CheckCircle size={36} className="text-green-600 mx-auto" />
                  <h3 className="font-heading font-semibold text-xl text-green-900">
                    {endpoint ? 'Message Sent Successfully' : 'Opening Your Email App'}
                  </h3>
                  <p className="text-sm text-green-800 font-body">
                    {endpoint
                      ? 'Thank you for reaching out. We will connect with you soon.'
                      : 'Your message is ready in your email app. Please press Send there to deliver it.'}
                  </p>
                  {!endpoint && (
                    <p className="text-sm text-green-800 font-body">
                      Nothing opened?{' '}
                      <a href={social.whatsapp} target="_blank" rel="noopener noreferrer" className="font-semibold underline">
                        Message us on WhatsApp
                      </a>{' '}
                      or write to {site.contact.email}.
                    </p>
                  )}
                  <Button
                    onClick={() => setStatus('idle')}
                    variant="secondary"
                    size="sm"
                    className="mt-4"
                  >
                    Send Another Message
                  </Button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  {status === 'error' && (
                    <div className="p-4 bg-red-50 border border-red-200 rounded-sm flex items-start gap-3 text-red-700 text-sm">
                      <AlertCircle size={18} className="flex-shrink-0 mt-0.5" />
                      <span>{errorMessage}</span>
                    </div>
                  )}

                  <div>
                    <label
                      htmlFor="name"
                      className="block text-xs font-semibold uppercase tracking-wider text-navy mb-2"
                    >
                      Your Name *
                    </label>
                    <input
                      type="text"
                      id="name"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. Ramesh Prabhu"
                      className="w-full px-4 py-3 bg-cream/40 border border-navy/15 rounded-sm text-ink focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold font-body"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label
                        htmlFor="phone"
                        className="block text-xs font-semibold uppercase tracking-wider text-navy mb-2"
                      >
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        pattern="[0-9+\- ]{10,16}"
                        title="Please enter a valid phone number, digits only"
                        required
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="e.g. 98XXXXXXXX"
                        className="w-full px-4 py-3 bg-cream/40 border border-navy/15 rounded-sm text-ink focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold font-body"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="email"
                        className="block text-xs font-semibold uppercase tracking-wider text-navy mb-2"
                      >
                        Email Address *
                      </label>
                      <input
                        type="email"
                        id="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="e.g. name@example.com"
                        className="w-full px-4 py-3 bg-cream/40 border border-navy/15 rounded-sm text-ink focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold font-body"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="message"
                      className="block text-xs font-semibold uppercase tracking-wider text-navy mb-2"
                    >
                      Your Message *
                    </label>
                    <textarea
                      id="message"
                      required
                      rows={5}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Tell us what you'd like to ask or discuss..."
                      className="w-full px-4 py-3 bg-cream/40 border border-navy/15 rounded-sm text-ink focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold font-body"
                    />
                  </div>

                  <Button
                    type="submit"
                    variant="secondary"
                    size="md"
                    disabled={status === 'loading'}
                    className="w-full flex items-center justify-center gap-2"
                  >
                    <Send size={16} />
                    {status === 'loading' ? 'Sending...' : 'Send Message'}
                  </Button>
                </form>
              )}
            </div>

            {/* Direct Details & WhatsApp & Social Column */}
            <div className="lg:col-span-5 space-y-8">
              {/* Quick Contact Card */}
              <div className="bg-blue-grey/60 border border-navy/10 p-8 rounded-sm space-y-6">
                <h3 className="font-heading font-semibold text-2xl text-navy">
                  Contact Information
                </h3>

                <div className="space-y-4 text-ink/80 text-sm font-body">
                  <div className="flex items-start gap-3">
                    <MapPin size={18} className="text-gold flex-shrink-0 mt-0.5" />
                    <div>
                      <strong className="block text-navy">Location:</strong>
                      <span>{site.contact.address}</span>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Phone size={18} className="text-gold flex-shrink-0 mt-0.5" />
                    <div>
                      <strong className="block text-navy">Phone:</strong>
                      <a
                        href={`tel:+91${site.contact.phone}`}
                        className="hover:text-gold transition-colors"
                      >
                        +91 {site.contact.phone}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Mail size={18} className="text-gold flex-shrink-0 mt-0.5" />
                    <div>
                      <strong className="block text-navy">Email:</strong>
                      <a
                        href={`mailto:${site.contact.email}`}
                        className="hover:text-gold transition-colors"
                      >
                        {site.contact.email}
                      </a>
                    </div>
                  </div>
                </div>

                {/* WhatsApp Chat Button */}
                <div className="pt-2">
                  <Button
                    href={`https://wa.me/${site.contact.whatsapp}?text=Hello%20Taal%20Chakra%20Sangeet%20Saunstha`}
                    variant="primary"
                    size="md"
                    className="w-full !bg-emerald-700 hover:!bg-emerald-800 !text-white flex items-center justify-center gap-2"
                  >
                    <MessageCircle size={18} /> Chat on WhatsApp
                  </Button>
                </div>
              </div>

              {/* Social Channels */}
              <div className="p-6 bg-white border border-navy/10 rounded-sm">
                <h4 className="font-heading font-semibold text-lg text-navy mb-3">
                  Follow Our Journey
                </h4>
                <div className="flex gap-4">
                  <a
                    href={social.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 rounded-full bg-navy/5 hover:bg-peach flex items-center justify-center text-navy transition-colors"
                    aria-label="Instagram"
                  >
                    <Instagram size={18} />
                  </a>
                  <a
                    href={social.whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 rounded-full bg-navy/5 hover:bg-peach flex items-center justify-center text-navy transition-colors"
                    aria-label="WhatsApp"
                  >
                    <MessageCircle size={18} />
                  </a>
                </div>
                <a
                  href={social.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex items-center gap-1.5 text-xs text-navy/70 hover:text-gold transition-colors font-medium"
                >
                  <Instagram size={13} className="text-gold" />
                  <span>@taalchakragoa on Instagram</span>
                </a>
              </div>

              {/* Map embed */}
              <div className="rounded-sm overflow-hidden border border-navy/10 aspect-[4/3]">
                <iframe
                  src={site.contact.mapEmbedUrl}
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Taal Chakra Location Map"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
