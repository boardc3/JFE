import { useState } from 'react'
import { motion } from 'framer-motion'
import ScrollReveal from './ScrollReveal'
import { Send, Mail, Phone, MapPin, ArrowRight, CheckCircle2 } from 'lucide-react'

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '', email: '', phone: '', business: '', location: '', referral: '', message: '',
  })
  const [submitted, setSubmitted] = useState(false)
  const [focused, setFocused] = useState(null)

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
  }

  const inputClasses = (name) =>
    `w-full bg-surface border-2 rounded-xl px-5 py-3.5 text-navy placeholder:text-navy/25 focus:outline-none transition-all duration-300 ${
      focused === name ? 'border-electric shadow-glow-blue bg-white' : 'border-gray-100 hover:border-gray-200'
    }`

  return (
    <section id="contact" className="relative section-padding overflow-hidden bg-white">
      <div className="max-w-7xl mx-auto">
        <ScrollReveal>
          <div className="text-center mb-16 md:mb-20">
            <span className="inline-block text-xs font-bold tracking-[0.3em] uppercase text-electric mb-6">
              Start a Conversation
            </span>
            <h2 className="font-display font-extrabold text-4xl md:text-5xl lg:text-6xl mb-6">
              Ready to tell{' '}
              <span className="text-gradient">your story?</span>
            </h2>
            <p className="max-w-xl mx-auto text-navy/40 text-lg font-medium">
              Let&apos;s discuss how we can elevate your brand. Reach out today
              and we&apos;ll connect within 24 hours.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid lg:grid-cols-5 gap-10 lg:gap-14">
          <ScrollReveal className="lg:col-span-3" delay={0.1}>
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="card-interactive rounded-3xl p-12 md:p-16 text-center"
              >
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring', stiffness: 200, delay: 0.2 }}
                  className="w-20 h-20 mx-auto mb-6 rounded-full bg-gradient-to-r from-electric to-violet flex items-center justify-center"
                >
                  <CheckCircle2 size={36} className="text-white" />
                </motion.div>
                <h3 className="font-display font-extrabold text-3xl text-navy mb-4">
                  Message Sent!
                </h3>
                <p className="text-navy/50 text-lg">
                  Thank you for reaching out. We&apos;ll be in touch within 24 hours.
                </p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="card-interactive rounded-3xl p-8 md:p-12 space-y-5">
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="name" className="block text-xs font-bold tracking-widest uppercase text-navy/40 mb-2.5">
                      Name <span className="text-coral">*</span>
                    </label>
                    <input id="name" name="name" type="text" required value={formData.name} onChange={handleChange}
                      onFocus={() => setFocused('name')} onBlur={() => setFocused(null)}
                      className={inputClasses('name')} placeholder="Your name" />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-xs font-bold tracking-widest uppercase text-navy/40 mb-2.5">
                      Email <span className="text-coral">*</span>
                    </label>
                    <input id="email" name="email" type="email" required value={formData.email} onChange={handleChange}
                      onFocus={() => setFocused('email')} onBlur={() => setFocused(null)}
                      className={inputClasses('email')} placeholder="you@company.com" />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="phone" className="block text-xs font-bold tracking-widest uppercase text-navy/40 mb-2.5">Phone</label>
                    <input id="phone" name="phone" type="tel" value={formData.phone} onChange={handleChange}
                      onFocus={() => setFocused('phone')} onBlur={() => setFocused(null)}
                      className={inputClasses('phone')} placeholder="(501) 555-0000" />
                  </div>
                  <div>
                    <label htmlFor="business" className="block text-xs font-bold tracking-widest uppercase text-navy/40 mb-2.5">
                      Business <span className="text-coral">*</span>
                    </label>
                    <input id="business" name="business" type="text" required value={formData.business} onChange={handleChange}
                      onFocus={() => setFocused('business')} onBlur={() => setFocused(null)}
                      className={inputClasses('business')} placeholder="Your company" />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="location" className="block text-xs font-bold tracking-widest uppercase text-navy/40 mb-2.5">
                      Location <span className="text-coral">*</span>
                    </label>
                    <input id="location" name="location" type="text" required value={formData.location} onChange={handleChange}
                      onFocus={() => setFocused('location')} onBlur={() => setFocused(null)}
                      className={inputClasses('location')} placeholder="City, State" />
                  </div>
                  <div>
                    <label htmlFor="referral" className="block text-xs font-bold tracking-widest uppercase text-navy/40 mb-2.5">How did you hear about us?</label>
                    <select id="referral" name="referral" value={formData.referral} onChange={handleChange}
                      onFocus={() => setFocused('referral')} onBlur={() => setFocused(null)}
                      className={`${inputClasses('referral')} appearance-none`}
                    >
                      <option value="">Select...</option>
                      <option value="referral">Referral</option>
                      <option value="social">Social Media</option>
                      <option value="search">Search Engine</option>
                      <option value="press">Press / Media</option>
                      <option value="other">Other</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="message" className="block text-xs font-bold tracking-widest uppercase text-navy/40 mb-2.5">Tell us about your project</label>
                  <textarea id="message" name="message" rows={4} value={formData.message} onChange={handleChange}
                    onFocus={() => setFocused('message')} onBlur={() => setFocused(null)}
                    className={`${inputClasses('message')} resize-none`} placeholder="What can we help you with?" />
                </div>

                <motion.button type="submit" whileHover={{ scale: 1.02, y: -2 }} whileTap={{ scale: 0.98 }}
                  className="w-full sm:w-auto btn-primary text-sm px-10 py-4 group"
                >
                  <span>Send Message</span>
                  <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                </motion.button>
              </form>
            )}
          </ScrollReveal>

          <ScrollReveal className="lg:col-span-2" delay={0.2}>
            <div className="space-y-5">
              <div className="card-interactive rounded-2xl p-8">
                <h3 className="font-display font-bold text-xl text-navy mb-6">Get in Touch</h3>
                <div className="space-y-5">
                  <a href="mailto:info@flyoveragency.com" className="flex items-center gap-4 group">
                    <div className="w-12 h-12 rounded-xl bg-electric/10 flex items-center justify-center text-electric group-hover:bg-electric group-hover:text-white transition-all duration-300">
                      <Mail size={18} />
                    </div>
                    <div>
                      <p className="text-xs font-bold tracking-widest uppercase text-navy/30 mb-0.5">Email</p>
                      <p className="text-navy/70 font-medium group-hover:text-electric transition-colors">info@flyoveragency.com</p>
                    </div>
                  </a>
                  <a href="tel:5014131174" className="flex items-center gap-4 group">
                    <div className="w-12 h-12 rounded-xl bg-violet/10 flex items-center justify-center text-violet group-hover:bg-violet group-hover:text-white transition-all duration-300">
                      <Phone size={18} />
                    </div>
                    <div>
                      <p className="text-xs font-bold tracking-widest uppercase text-navy/30 mb-0.5">Phone</p>
                      <p className="text-navy/70 font-medium group-hover:text-violet transition-colors">(501) 413-1174</p>
                    </div>
                  </a>
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-coral/10 flex items-center justify-center text-coral">
                      <MapPin size={18} />
                    </div>
                    <div>
                      <p className="text-xs font-bold tracking-widest uppercase text-navy/30 mb-0.5">Location</p>
                      <p className="text-navy/70 font-medium">Arkansas, USA</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="card-interactive rounded-2xl p-8">
                <h3 className="font-display font-bold text-lg text-navy mb-3">Quick Response</h3>
                <p className="text-navy/40 text-sm leading-relaxed mb-4">
                  We respond to every inquiry within 24 hours. For urgent matters, call us directly.
                </p>
                <div className="flex items-center gap-3">
                  <div className="relative">
                    <div className="w-3 h-3 rounded-full bg-emerald-400" />
                    <div className="absolute inset-0 w-3 h-3 rounded-full bg-emerald-400 animate-ping opacity-50" />
                  </div>
                  <span className="text-emerald-600 text-sm font-bold">Accepting new clients</span>
                </div>
              </div>

              <div className="card-interactive rounded-2xl p-8 bg-gradient-to-br from-electric/[0.04] to-violet/[0.04]">
                <p className="text-navy/60 text-sm leading-relaxed italic font-medium">
                  &ldquo;Every business has a need for superior marketing.
                  We&apos;re here to deliver it at every scale.&rdquo;
                </p>
                <p className="text-electric text-xs font-bold tracking-widest uppercase mt-4">
                  — The Flyover Team
                </p>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  )
}
