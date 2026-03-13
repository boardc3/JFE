import { motion } from 'framer-motion'
import ScrollReveal from './ScrollReveal'
import { Star, Quote } from 'lucide-react'

const testimonials = [
  {
    quote: 'I went from receiving almost no calls while using the previous company to having to turn away calls with Flyover Agency. They have been more responsive, more affordable, and the results have been better.',
    author: 'Brad D.',
    company: 'GreenUp',
    rating: 5,
  },
  {
    quote: 'Their marketing strategy completely transformed our customer acquisition. Within three months, we saw a 240% increase in qualified leads and a significant boost in brand recognition across the region.',
    author: 'Sarah M.',
    company: 'Regional Healthcare Group',
    rating: 5,
  },
  {
    quote: 'The communications team handled our crisis situation with extraordinary professionalism. Their media coaching and crisis management saved our reputation and strengthened our brand.',
    author: 'Michael R.',
    company: 'Tech Startup',
    rating: 5,
  },
]

const clientLogos = [
  { src: '/logos/lrtdc-logo.jpg', alt: 'LR Touchdown Club' },
  { src: '/logos/broyles-logo.jpg', alt: 'Broyles Award' },
  { src: '/logos/cliff-harris-logo.jpg', alt: 'Cliff Harris Award' },
  { src: '/logos/eagle-bank-logo.png', alt: 'Eagle Bank' },
  { src: '/logos/marcos-logo.png', alt: "Marco's Pizza" },
  { src: '/logos/allied-therapy-logo.png', alt: 'Allied Therapy' },
  { src: '/logos/gwl-logo.jpg', alt: 'GWL' },
  { src: '/logos/vinos-logo.png', alt: "Vino's Brewpub" },
  { src: '/logos/delta-solar-logo.png', alt: 'Delta Solar' },
  { src: '/logos/north-hills-logo.png', alt: 'North Hills' },
  { src: '/logos/hot-springs-logo.png', alt: 'Hot Springs' },
  { src: '/logos/pulaski-logo.png', alt: 'Pulaski County' },
]

function LogoMarquee() {
  const doubled = [...clientLogos, ...clientLogos]
  return (
    <div className="relative overflow-hidden py-8">
      <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-white to-transparent z-10" />
      <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-white to-transparent z-10" />
      <motion.div
        className="flex items-center gap-14"
        animate={{ x: ['0%', '-50%'] }}
        transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
      >
        {doubled.map((logo, i) => (
          <img
            key={`${logo.alt}-${i}`}
            src={logo.src}
            alt={logo.alt}
            className="h-10 md:h-12 object-contain opacity-30 hover:opacity-70 grayscale hover:grayscale-0 transition-all duration-500 shrink-0"
            loading="lazy"
          />
        ))}
      </motion.div>
    </div>
  )
}

export default function Results() {
  return (
    <section id="results" className="relative section-padding overflow-hidden">
      <div className="absolute inset-0 bg-gradient-subtle" />

      <div className="relative z-10 max-w-7xl mx-auto">
        <ScrollReveal>
          <div className="text-center mb-16 md:mb-20">
            <span className="inline-block text-xs font-bold tracking-[0.3em] uppercase text-coral mb-6">
              Results &amp; Recognition
            </span>
            <h2 className="font-display font-extrabold text-4xl md:text-5xl lg:text-6xl mb-6">
              Trusted by brands that{' '}
              <span className="text-gradient">demand results</span>
            </h2>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.1}>
          <div className="mb-16">
            <p className="text-center text-xs font-bold tracking-[0.3em] uppercase text-navy/25 mb-6">
              Clients We&apos;ve Elevated
            </p>
            <LogoMarquee />
          </div>
        </ScrollReveal>

        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <ScrollReveal key={i} delay={0.12 * i}>
              <motion.div
                whileHover={{ y: -8 }}
                transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                className="card-interactive border-gradient-card rounded-2xl p-8 md:p-10 h-full flex flex-col"
              >
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-6 ${
                  i === 0 ? 'bg-electric/10 text-electric' : i === 1 ? 'bg-violet/10 text-violet' : 'bg-coral/10 text-coral'
                }`}>
                  <Quote size={18} />
                </div>

                <div className="flex gap-1 mb-5">
                  {Array.from({ length: t.rating }).map((_, j) => (
                    <Star key={j} size={14} className="text-amber-400 fill-amber-400" />
                  ))}
                </div>

                <p className="text-navy/60 text-base leading-relaxed mb-8 flex-1 font-medium">
                  &ldquo;{t.quote}&rdquo;
                </p>

                <div className="pt-6 border-t border-gray-100">
                  <p className="font-bold text-navy text-sm">{t.author}</p>
                  <p className="text-navy/30 text-xs font-bold tracking-widest uppercase mt-1">
                    {t.company}
                  </p>
                </div>
              </motion.div>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal delay={0.2}>
          <div className="mt-16 text-center">
            <div className="inline-flex items-center gap-3 bg-white px-6 py-3 rounded-full shadow-card border border-gray-100">
              <div className="flex -space-x-2">
                {['bg-electric', 'bg-violet', 'bg-coral'].map((bg, i) => (
                  <div key={i} className={`w-8 h-8 rounded-full ${bg} border-2 border-white flex items-center justify-center text-white text-xs font-bold`}>
                    {['JF', 'ED', 'FA'][i]}
                  </div>
                ))}
              </div>
              <p className="text-navy/50 text-sm font-medium">
                <span className="font-bold text-navy">100+ brands</span> trust Flyover Agency
              </p>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}
