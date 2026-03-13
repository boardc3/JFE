import { motion } from 'framer-motion'
import ScrollReveal from './ScrollReveal'
import { Search, Lightbulb, Rocket, BarChart3 } from 'lucide-react'

const steps = [
  {
    number: '01',
    icon: Search,
    title: 'Discover',
    description: 'We start by understanding your brand, your audience, and your goals. Deep research. Sharp insights. No assumptions.',
    color: 'text-electric',
    bg: 'bg-electric/10',
    gradient: 'from-electric/20 to-electric/5',
  },
  {
    number: '02',
    icon: Lightbulb,
    title: 'Strategize',
    description: 'We craft a bespoke plan tailored to your growth trajectory — channels, messaging, timing, and creative direction.',
    color: 'text-violet',
    bg: 'bg-violet/10',
    gradient: 'from-violet/20 to-violet/5',
  },
  {
    number: '03',
    icon: Rocket,
    title: 'Execute',
    description: 'From campaign launch to press placement, every touchpoint is delivered with precision and relentless attention to detail.',
    color: 'text-coral',
    bg: 'bg-coral/10',
    gradient: 'from-coral/20 to-coral/5',
  },
  {
    number: '04',
    icon: BarChart3,
    title: 'Optimize',
    description: 'We monitor, measure, and refine. Monthly analytics and reporting ensure your investment compounds over time.',
    color: 'text-electric-dark',
    bg: 'bg-blue-100',
    gradient: 'from-blue-200/50 to-blue-100/30',
  },
]

export default function Process() {
  return (
    <section className="relative section-padding overflow-hidden">
      <div className="absolute inset-0 bg-gradient-subtle" />

      <div className="relative z-10 max-w-7xl mx-auto">
        <ScrollReveal>
          <div className="text-center mb-16 md:mb-20">
            <span className="inline-block text-xs font-bold tracking-[0.3em] uppercase text-violet mb-6">
              Our Process
            </span>
            <h2 className="font-display font-extrabold text-4xl md:text-5xl lg:text-6xl mb-6">
              How we <span className="text-gradient">work</span>
            </h2>
            <p className="max-w-xl mx-auto text-navy/40 text-lg font-medium">
              A proven framework refined across 100+ brand engagements.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 relative">
          <div className="hidden lg:block absolute top-[120px] left-[15%] right-[15%] h-0.5">
            <div className="w-full h-full bg-gradient-to-r from-electric/20 via-violet/20 to-coral/20 rounded-full" />
          </div>

          {steps.map((step, i) => (
            <ScrollReveal key={step.number} delay={0.1 * i}>
              <motion.div
                whileHover={{ y: -10, scale: 1.02 }}
                transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                className="relative card-interactive border-gradient-card rounded-2xl p-8 text-center group"
              >
                <div className={`absolute inset-0 rounded-2xl bg-gradient-to-b ${step.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />

                <div className="relative z-10">
                  <span className="block font-mono text-xs text-navy/20 tracking-widest mb-5 font-bold">
                    {step.number}
                  </span>

                  <div className={`w-16 h-16 mx-auto mb-6 rounded-2xl ${step.bg} flex items-center justify-center ${step.color} group-hover:scale-110 transition-transform duration-500`}>
                    <step.icon size={26} />
                  </div>

                  <h3 className="font-display font-bold text-xl text-navy mb-4 group-hover:text-gradient-blue transition-colors">
                    {step.title}
                  </h3>

                  <p className="text-navy/40 text-sm leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </motion.div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
