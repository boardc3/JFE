import { useState } from 'react'
import { motion } from 'framer-motion'
import ScrollReveal from './ScrollReveal'
import { Award, TrendingUp, Users, Zap } from 'lucide-react'

const stats = [
  { number: '100+', label: 'Brands Elevated', icon: TrendingUp, color: 'text-electric', bg: 'bg-electric/10' },
  { number: '15+', label: 'Years of Expertise', icon: Award, color: 'text-violet', bg: 'bg-violet/10' },
  { number: '50+', label: 'National Campaigns', icon: Zap, color: 'text-coral', bg: 'bg-coral/10' },
  { number: '30+', label: 'Industries Served', icon: Users, color: 'text-electric-dark', bg: 'bg-blue-100' },
]

function CountUp({ target, suffix = '' }) {
  const [count, setCount] = useState(0)
  const numericTarget = parseInt(target)

  return (
    <motion.span
      onViewportEnter={() => {
        let start = 0
        const duration = 2000
        const step = Math.max(1, Math.floor(numericTarget / (duration / 16)))
        const timer = setInterval(() => {
          start += step
          if (start >= numericTarget) {
            setCount(numericTarget)
            clearInterval(timer)
          } else {
            setCount(start)
          }
        }, 16)
      }}
      viewport={{ once: true }}
    >
      {count}{suffix}
    </motion.span>
  )
}

export default function About() {
  return (
    <section id="about" className="relative section-padding overflow-hidden">
      <div className="absolute inset-0 bg-gradient-subtle opacity-50" />

      <div className="relative z-10 max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          <div>
            <ScrollReveal>
              <span className="inline-block text-xs font-bold tracking-[0.3em] uppercase text-electric mb-6">
                Who We Are
              </span>
            </ScrollReveal>

            <ScrollReveal delay={0.1}>
              <h2 className="font-display font-extrabold text-4xl md:text-5xl lg:text-6xl mb-8 leading-[1.1]">
                We don&apos;t just market brands.{' '}
                <span className="text-gradient">We ignite them.</span>
              </h2>
            </ScrollReveal>

            <ScrollReveal delay={0.2}>
              <p className="text-navy/50 text-lg leading-relaxed mb-6">
                Flyover Agency was founded on a singular mission — to rewrite the way agencies
                serve businesses. We deliver national-caliber marketing and communications
                solutions to brands of every size, with the agility and care that only a
                dedicated partner can provide.
              </p>
            </ScrollReveal>

            <ScrollReveal delay={0.3}>
              <p className="text-navy/50 text-lg leading-relaxed mb-10">
                From startups building their first brand to enterprises seeking fresh creative
                energy, our team of award-winning strategists, storytellers, and marketers
                craft campaigns that don&apos;t just reach audiences — they move them.
              </p>
            </ScrollReveal>

            <ScrollReveal delay={0.4}>
              <div className="flex items-center gap-4">
                <div className="h-px flex-1 bg-gradient-to-r from-electric/30 to-transparent" />
                <span className="text-navy/25 font-mono text-xs tracking-widest uppercase">
                  Est. 2020 &middot; Sherwood, AR
                </span>
              </div>
            </ScrollReveal>
          </div>

          <div className="grid grid-cols-2 gap-4 md:gap-5">
            {stats.map((stat, i) => (
              <ScrollReveal key={stat.label} delay={0.1 + 0.1 * i} direction="scale">
                <motion.div
                  whileHover={{ y: -6, scale: 1.03 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                  className="card-interactive border-gradient-card rounded-2xl p-6 md:p-8 text-center group"
                >
                  <div className={`w-12 h-12 mx-auto mb-4 rounded-xl ${stat.bg} flex items-center justify-center ${stat.color} group-hover:scale-110 transition-transform duration-500`}>
                    <stat.icon size={22} />
                  </div>
                  <div className="font-display font-extrabold text-3xl md:text-4xl text-navy mb-2">
                    <CountUp target={stat.number.replace('+', '')} suffix="+" />
                  </div>
                  <div className="text-xs font-bold tracking-widest uppercase text-navy/30">
                    {stat.label}
                  </div>
                </motion.div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
