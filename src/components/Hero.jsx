import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, Play } from 'lucide-react'

function AnimatedOrbs() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    let animationId
    let time = 0

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio, 2)
      canvas.width = window.innerWidth * dpr
      canvas.height = window.innerHeight * dpr
      ctx.scale(dpr, dpr)
      canvas.style.width = window.innerWidth + 'px'
      canvas.style.height = window.innerHeight + 'px'
    }

    const orbs = [
      { x: 0.15, y: 0.2, r: 0.4, color: [37, 99, 235], speed: 0.0003 },
      { x: 0.75, y: 0.15, r: 0.35, color: [124, 58, 237], speed: 0.00025 },
      { x: 0.5, y: 0.7, r: 0.45, color: [244, 63, 94], speed: 0.0004 },
      { x: 0.85, y: 0.6, r: 0.3, color: [59, 130, 246], speed: 0.00035 },
      { x: 0.3, y: 0.85, r: 0.35, color: [139, 92, 246], speed: 0.0003 },
      { x: 0.6, y: 0.3, r: 0.25, color: [251, 113, 133], speed: 0.00045 },
    ]

    const draw = () => {
      time++
      const w = window.innerWidth
      const h = window.innerHeight

      ctx.fillStyle = '#ffffff'
      ctx.fillRect(0, 0, w, h)

      for (const orb of orbs) {
        const cx = w * (orb.x + Math.sin(time * orb.speed + orb.x * 10) * 0.12)
        const cy = h * (orb.y + Math.cos(time * orb.speed * 0.8 + orb.y * 10) * 0.1)
        const radius = Math.min(w, h) * orb.r

        const gradient = ctx.createRadialGradient(cx, cy, 0, cx, cy, radius)
        gradient.addColorStop(0, `rgba(${orb.color.join(',')}, 0.15)`)
        gradient.addColorStop(0.4, `rgba(${orb.color.join(',')}, 0.06)`)
        gradient.addColorStop(1, 'rgba(255,255,255,0)')

        ctx.fillStyle = gradient
        ctx.fillRect(0, 0, w, h)
      }

      animationId = requestAnimationFrame(draw)
    }

    resize()
    draw()
    window.addEventListener('resize', resize)

    return () => {
      cancelAnimationFrame(animationId)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" aria-hidden="true" />
}

function InteractiveParticles() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 })

  useEffect(() => {
    const handleMove = (e) => {
      setMousePos({ x: e.clientX, y: e.clientY })
    }
    window.addEventListener('mousemove', handleMove, { passive: true })
    return () => window.removeEventListener('mousemove', handleMove)
  }, [])

  const shapes = Array.from({ length: 5 }, (_, i) => ({
    id: i,
    size: 40 + i * 30,
    offset: (i + 1) * 0.02,
    delay: i * 0.1,
    color: ['#2563eb', '#7c3aed', '#f43f5e', '#3b82f6', '#8b5cf6'][i],
  }))

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
      {shapes.map((s) => (
        <motion.div
          key={s.id}
          className="absolute rounded-full opacity-10 blur-sm"
          style={{
            width: s.size,
            height: s.size,
            background: s.color,
            left: `calc(${50 + s.id * 10}% + ${(mousePos.x - window.innerWidth / 2) * s.offset}px)`,
            top: `calc(${30 + s.id * 12}% + ${(mousePos.y - window.innerHeight / 2) * s.offset}px)`,
          }}
          animate={{
            y: [0, -15, 0],
          }}
          transition={{
            duration: 4 + s.id,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: s.delay,
          }}
        />
      ))}
    </div>
  )
}

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      role="banner"
    >
      <AnimatedOrbs />
      <InteractiveParticles />

      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-white to-transparent z-10" />

      <div className="relative z-20 max-w-5xl mx-auto px-6 text-center pt-20">
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="inline-flex items-center gap-2 px-5 py-2.5 mb-10 text-xs font-bold tracking-[0.25em] uppercase text-electric bg-electric/[0.08] border border-electric/15 rounded-full">
            <span className="w-2 h-2 rounded-full bg-electric animate-pulse" />
            Full-Service Marketing &amp; Communications
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="font-display text-5xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl mb-8"
        >
          <span className="block text-navy font-extrabold">Your Brand.</span>
          <span className="block text-gradient font-extrabold mt-1 md:mt-2">Elevated.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-2xl mx-auto text-lg md:text-xl text-navy/50 font-medium leading-relaxed mb-14"
        >
          We craft bold strategies and fearless storytelling that drive
          measurable growth — from startups to national brands.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
        >
          <a href="#contact" className="btn-primary text-sm px-10 py-4 group">
            <span>Start Your Story</span>
            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </a>
          <a
            href="#services"
            className="btn-outline text-sm px-10 py-4 group"
          >
            <Play size={14} className="group-hover:scale-110 transition-transform" />
            <span>See What We Do</span>
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 1 }}
          className="mt-20 md:mt-28"
        >
          <p className="text-xs font-bold tracking-[0.3em] uppercase text-navy/25 mb-8">
            As Seen On
          </p>
          <div className="flex flex-wrap items-center justify-center gap-8 md:gap-12">
            {[
              { src: '/logos/abc-news.png', alt: 'ABC News', h: 'h-8 md:h-10' },
              { src: '/logos/katv-logo.png', alt: 'KATV Channel 7', h: 'h-8 md:h-10' },
              { src: '/logos/amp-logo.png', alt: 'Arkansas Money & Politics', h: 'h-6 md:h-8' },
              { src: '/logos/arkansas-business.png', alt: 'Arkansas Business', h: 'h-6 md:h-8' },
              { src: '/logos/oxygen-logo.png', alt: 'Oxygen TV', h: 'h-7 md:h-9' },
            ].map((logo) => (
              <motion.img
                key={logo.alt}
                src={logo.src}
                alt={logo.alt}
                className={`${logo.h} object-contain opacity-40 hover:opacity-80 transition-opacity duration-500 grayscale hover:grayscale-0`}
                whileHover={{ scale: 1.08 }}
                loading="lazy"
              />
            ))}
          </div>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20"
      >
        <a href="#about" className="flex flex-col items-center gap-2 text-navy/20 hover:text-electric transition-colors" aria-label="Scroll down">
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            className="w-6 h-10 rounded-full border-2 border-current flex justify-center pt-2"
          >
            <motion.div
              animate={{ opacity: [1, 0], y: [0, 12] }}
              transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
              className="w-1 h-1 rounded-full bg-current"
            />
          </motion.div>
        </a>
      </motion.div>
    </section>
  )
}
