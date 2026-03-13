import { useState, useRef } from 'react'
import { motion, AnimatePresence, useMotionValue, useTransform } from 'framer-motion'
import ScrollReveal from './ScrollReveal'
import {
  Target, Share2, PenTool, BarChart3, Tv, Radio,
  Mic2, Shield, MessageSquare, Users, Newspaper, Sparkles,
  ArrowRight, ChevronRight,
} from 'lucide-react'

const categories = [
  {
    id: 'marketing',
    title: 'Marketing',
    subtitle: 'Exceptional brands deserve exceptional marketing',
    description:
      'We craft bespoke strategies designed to captivate, convert, and endure. From social media dominance to data-driven ad campaigns, every touchpoint is engineered for growth.',
    gradient: 'from-electric to-violet',
    services: [
      { icon: Target, title: 'Marketing Strategy', desc: 'Comprehensive approaches to identify key growth sectors, formulate unique models, and achieve maximum customer engagement and conversion.' },
      { icon: PenTool, title: 'Branding + Identity', desc: 'Your brand goes far beyond a logo. We find the voice of your business and communicate it effectively through every channel.' },
      { icon: Share2, title: 'Social Media Management', desc: 'Compelling photo and video content strategies that grow your audience and reach customers at their fingertips.' },
      { icon: Sparkles, title: 'Social Media Advertising', desc: 'Custom and lookalike audiences, optimized tracking, and full campaign management across every platform.' },
      { icon: BarChart3, title: 'Digital Advertising', desc: 'SEM, display, and programmatic campaigns using Google Ad platforms, precision-targeted for maximum ROI.' },
      { icon: Tv, title: 'Traditional Media', desc: '15+ years of local and national media buying — TV, radio, OTT, OOH, and beyond.' },
    ],
  },
  {
    id: 'communications',
    title: 'Communications',
    subtitle: 'Every word, every message — crafted to resonate',
    description:
      'We help brands speak with clarity, confidence, and elegance across every touchpoint. From crisis management to national press placement, your story is in expert hands.',
    gradient: 'from-violet to-coral',
    services: [
      { icon: Newspaper, title: 'Public Relations', desc: 'Strategic story angles, media pitches, interview setups, and statement releases that create positive, lasting impressions.' },
      { icon: Mic2, title: 'Press Events', desc: 'Tailored media events designed to generate coverage, amplify messaging, and shape public perception.' },
      { icon: Users, title: 'Spokesperson Services', desc: 'Professional on-camera representation for live and taped interviews, press conferences, and media appearances.' },
      { icon: Shield, title: 'Crisis Management', desc: 'Around-the-clock expert response with calm direction, decisive planning, and fearless messaging when it matters most.' },
      { icon: MessageSquare, title: 'Media Coaching', desc: 'Interview preparation, on-camera presence coaching, confidence building, and mock interview techniques.' },
      { icon: Radio, title: 'Analytics & Reporting', desc: 'Monthly recaps on growth, engagement, and opportunities — because great marketing is always evolving.' },
    ],
  },
]

function TiltCard({ children, className }) {
  const ref = useRef(null)
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const rotateX = useTransform(y, [-0.5, 0.5], [6, -6])
  const rotateY = useTransform(x, [-0.5, 0.5], [-6, 6])

  const handleMouse = (e) => {
    const rect = ref.current.getBoundingClientRect()
    x.set((e.clientX - rect.left) / rect.width - 0.5)
    y.set((e.clientY - rect.top) / rect.height - 0.5)
  }

  const handleLeave = () => {
    x.set(0)
    y.set(0)
  }

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouse}
      onMouseLeave={handleLeave}
      style={{ rotateX, rotateY, transformPerspective: 1000 }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

export default function Services() {
  const [activeTab, setActiveTab] = useState('marketing')
  const activeCategory = categories.find((c) => c.id === activeTab)

  return (
    <section id="services" className="relative section-padding overflow-hidden bg-white">
      <div className="max-w-7xl mx-auto">
        <ScrollReveal>
          <div className="text-center mb-16 md:mb-20">
            <span className="inline-block text-xs font-bold tracking-[0.3em] uppercase text-electric mb-6">
              What We Do
            </span>
            <h2 className="font-display font-extrabold text-4xl md:text-5xl lg:text-6xl mb-6">
              Services built for{' '}
              <span className="text-gradient">impact</span>
            </h2>
            <p className="max-w-2xl mx-auto text-navy/40 text-lg font-medium">
              Two pillars. One relentless focus on driving results that matter.
            </p>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.1}>
          <div className="flex justify-center mb-14 md:mb-18">
            <div className="inline-flex p-1.5 rounded-full bg-surface border border-gray-100 shadow-card">
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setActiveTab(cat.id)}
                  className={`relative px-8 md:px-10 py-3 text-sm font-bold uppercase tracking-widest rounded-full transition-all duration-500 ${
                    activeTab === cat.id
                      ? 'text-white'
                      : 'text-navy/40 hover:text-navy/70'
                  }`}
                >
                  {activeTab === cat.id && (
                    <motion.div
                      layoutId="activeServiceTab"
                      className={`absolute inset-0 bg-gradient-to-r ${cat.gradient} rounded-full shadow-lg`}
                      transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                    />
                  )}
                  <span className="relative z-10">{cat.title}</span>
                </button>
              ))}
            </div>
          </div>
        </ScrollReveal>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="text-center mb-12">
              <h3 className="font-display font-bold text-2xl md:text-3xl text-navy mb-3">
                {activeCategory.subtitle}
              </h3>
              <p className="max-w-2xl mx-auto text-navy/40 leading-relaxed">
                {activeCategory.description}
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
              {activeCategory.services.map((service, i) => (
                <motion.div
                  key={service.title}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.06 * i, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                >
                  <TiltCard className="card-interactive border-gradient-card rounded-2xl p-8 h-full group cursor-default">
                    <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${activeCategory.gradient} bg-opacity-10 flex items-center justify-center text-white mb-6 group-hover:scale-110 transition-transform duration-500`}
                      style={{ background: `linear-gradient(135deg, ${activeTab === 'marketing' ? '#2563eb20, #7c3aed20' : '#7c3aed20, #f43f5e20'})` }}
                    >
                      <service.icon size={22} className={activeTab === 'marketing' ? 'text-electric' : 'text-violet'} />
                    </div>
                    <h4 className="font-display font-bold text-lg text-navy mb-3 group-hover:text-electric transition-colors duration-300">
                      {service.title}
                    </h4>
                    <p className="text-navy/40 text-sm leading-relaxed">
                      {service.desc}
                    </p>
                    <div className="mt-5 flex items-center gap-1 text-xs font-bold uppercase tracking-widest text-electric/0 group-hover:text-electric transition-all duration-500">
                      <span>Learn more</span>
                      <ChevronRight size={12} className="group-hover:translate-x-1 transition-transform" />
                    </div>
                  </TiltCard>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>

        <ScrollReveal delay={0.2}>
          <div className="mt-16 text-center">
            <a href="#contact" className="btn-primary group">
              <span>Discuss Your Project</span>
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </a>
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}
