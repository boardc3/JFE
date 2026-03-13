import { ArrowUpRight } from 'lucide-react'

const footerLinks = [
  {
    title: 'Navigate',
    links: [
      { label: 'About', href: '#about' },
      { label: 'Services', href: '#services' },
      { label: 'Leadership', href: '#leadership' },
      { label: 'Results', href: '#results' },
      { label: 'Contact', href: '#contact' },
    ],
  },
  {
    title: 'Services',
    links: [
      { label: 'Marketing Strategy', href: '#services' },
      { label: 'Social Media', href: '#services' },
      { label: 'Public Relations', href: '#services' },
      { label: 'Crisis Management', href: '#services' },
      { label: 'Media Coaching', href: '#services' },
    ],
  },
  {
    title: 'Connect',
    links: [
      { label: 'Email Us', href: 'mailto:info@flyoveragency.com', external: true },
      { label: 'Call Us', href: 'tel:5014131174', external: true },
      { label: 'Facebook', href: 'https://www.facebook.com/103859598217156', external: true },
      { label: 'Instagram', href: 'https://www.instagram.com/jfmediaandmarketing/', external: true },
    ],
  },
]

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="relative bg-navy" role="contentinfo">
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-vibrant" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20 py-16 md:py-20">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 mb-16">
          <div className="lg:col-span-1">
            <a href="#" className="inline-block mb-6" aria-label="Flyover Agency Home">
              <span className="font-display text-2xl font-extrabold text-white">
                Flyover
              </span>
              <span className="block text-white/30 font-display text-xs tracking-[0.4em] uppercase mt-1 font-bold">
                Agency
              </span>
            </a>
            <p className="text-white/40 text-sm leading-relaxed max-w-xs">
              Bold strategy, fearless storytelling, and world-class marketing
              that drives measurable growth.
            </p>
          </div>

          {footerLinks.map((group) => (
            <div key={group.title}>
              <h4 className="text-xs font-bold tracking-[0.3em] uppercase text-white/50 mb-6">
                {group.title}
              </h4>
              <ul className="space-y-3">
                {group.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-sm text-white/40 hover:text-white transition-colors duration-300 inline-flex items-center gap-1 font-medium"
                      {...(link.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                    >
                      {link.label}
                      {link.external && <ArrowUpRight size={12} className="opacity-50" />}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-white/30 text-xs font-medium tracking-wider">
            &copy; {currentYear} Flyover Agency. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <a href="#" className="text-white/30 text-xs font-medium hover:text-white/60 transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="text-white/30 text-xs font-medium hover:text-white/60 transition-colors">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
