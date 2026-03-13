import { motion } from 'framer-motion'
import ScrollReveal from './ScrollReveal'
import { ArrowRight, Sparkles } from 'lucide-react'

export default function CTA() {
  return (
    <section className="relative py-24 md:py-32 px-6 md:px-12 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-vibrant" />

      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 40, repeat: Infinity, ease: 'linear' }}
          className="absolute -top-1/2 -right-1/4 w-[600px] h-[600px] rounded-full border border-white/10"
        />
        <motion.div
          animate={{ rotate: -360 }}
          transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
          className="absolute -bottom-1/3 -left-1/4 w-[500px] h-[500px] rounded-full border border-white/10"
        />
        <div className="absolute top-1/4 left-1/4 w-2 h-2 rounded-full bg-white/30 animate-float" />
        <div className="absolute top-3/4 right-1/3 w-3 h-3 rounded-full bg-white/20 animate-float-delayed" />
        <div className="absolute top-1/2 right-1/4 w-1.5 h-1.5 rounded-full bg-white/25 animate-float" />
      </div>

      <ScrollReveal>
        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ type: 'spring', stiffness: 200, damping: 20 }}
            className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full mb-8"
          >
            <Sparkles size={14} className="text-white/80" />
            <span className="text-white/80 text-xs font-bold tracking-widest uppercase">
              Now Accepting New Clients
            </span>
          </motion.div>

          <h2 className="font-display font-extrabold text-4xl md:text-5xl lg:text-7xl text-white mb-6 leading-tight">
            Your brand deserves a
            <br />
            bigger stage.
          </h2>

          <p className="text-white/70 text-lg md:text-xl mb-12 max-w-2xl mx-auto font-medium">
            Whether you&apos;re a startup finding your voice or an enterprise
            seeking a fresh creative partner, we&apos;re ready to amplify
            your story.
          </p>

          <motion.a
            href="#contact"
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center gap-3 px-12 py-5 text-base font-bold uppercase tracking-widest bg-white text-navy rounded-full shadow-elevated hover:shadow-xl transition-shadow duration-300 group"
          >
            <span>Let&apos;s Talk</span>
            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </motion.a>
        </div>
      </ScrollReveal>
    </section>
  )
}
