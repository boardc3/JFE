import { motion } from 'framer-motion'
import ScrollReveal from './ScrollReveal'
import { Award, ExternalLink } from 'lucide-react'

const leaders = [
  {
    name: 'Jeremy Flynn, MBA',
    role: 'Co-Founder & Chief Marketing Officer',
    initials: 'JF',
    bio: 'Creative and driven, Jeremy Flynn is a marketing expert in demand across the country for his creativity and national results. With 15+ years of marketing experience, he is passionate about creating and executing successful campaigns that reach the growth goals of each client.',
    extended: 'In 2020, he launched Flyover Agency, providing high-level marketing services to businesses of all sizes. In a short time, he\'s worked with more than 100 businesses in Arkansas and surrounding states.',
    credentials: [
      'Named 2023 Top 100 Professional — Arkansas Money & Politics',
      'BBA Marketing — University of Central Arkansas',
      'MBA — University of Central Arkansas',
      'Former Sr. Director of Marketing, national corporation',
    ],
    quote: 'Our goal is to rewrite the way agencies work with clients by empowering businesses of all sizes with national, expert marketing solutions that drive growth, foster connections and amplify success.',
    gradient: 'from-electric to-violet',
    accentBg: 'bg-electric/10',
    accentText: 'text-electric',
  },
  {
    name: 'Elicia Dover',
    role: 'Co-Founder & Chief Communications Officer',
    initials: 'ED',
    bio: 'A national award-winning journalist who spent the last decade as a host on Good Afternoon Arkansas on KATV-Channel 7 and as an investigative journalist. Dover brings 15+ years of experience in communications and storytelling.',
    extended: 'Prior to KATV, she worked as a Digital Journalist at ABC News in New York, reporting and producing breaking news. She spent 2012 on the campaign trail covering the presidential election for ABC News.',
    credentials: [
      'National Peabody Award Winner',
      'National Edward R. Murrow Award Winner',
      'Four national News & Documentary Emmy nominations',
      'Bachelor of Journalism — University of Nebraska',
    ],
    quote: 'Anyone can send a press release, not everyone can tell your story. I know what gets picked up and goes viral. I\'m here to offer calm direction, decisive planning and bold messaging.',
    gradient: 'from-violet to-coral',
    accentBg: 'bg-violet/10',
    accentText: 'text-violet',
  },
]

export default function Leadership() {
  return (
    <section id="leadership" className="relative section-padding overflow-hidden bg-white">
      <div className="max-w-7xl mx-auto">
        <ScrollReveal>
          <div className="text-center mb-16 md:mb-20">
            <span className="inline-block text-xs font-bold tracking-[0.3em] uppercase text-violet mb-6">
              Leadership
            </span>
            <h2 className="font-display font-extrabold text-4xl md:text-5xl lg:text-6xl mb-6">
              Meet the <span className="text-gradient">founders</span>
            </h2>
            <p className="max-w-2xl mx-auto text-navy/40 text-lg font-medium">
              Award-winning expertise in marketing and communications, united by a
              passion for brand storytelling.
            </p>
          </div>
        </ScrollReveal>

        <div className="space-y-8 md:space-y-12">
          {leaders.map((leader, i) => (
            <ScrollReveal key={leader.name} delay={0.1}>
              <motion.div
                whileHover={{ scale: 1.005 }}
                transition={{ type: 'spring', stiffness: 200, damping: 30 }}
                className="card-interactive rounded-3xl overflow-hidden border-gradient-card"
              >
                <div className={`grid md:grid-cols-5 ${i % 2 === 1 ? 'md:[direction:rtl]' : ''}`}>
                  <div className="md:col-span-2 relative overflow-hidden min-h-[280px] md:min-h-[480px]">
                    <div className={`absolute inset-0 bg-gradient-to-br ${leader.gradient} opacity-10`} />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="relative">
                        <motion.div
                          animate={{ rotate: 360 }}
                          transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                          className={`absolute -inset-6 rounded-full border-2 border-dashed ${leader.accentText} opacity-20`}
                        />
                        <div className={`w-36 h-36 md:w-44 md:h-44 rounded-full ${leader.accentBg} border-2 border-white flex items-center justify-center shadow-elevated`}>
                          <span className={`font-display font-extrabold text-4xl md:text-5xl ${leader.accentText}`}>
                            {leader.initials}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="absolute bottom-6 left-0 right-0 flex justify-center gap-2" style={{ direction: 'ltr' }}>
                      {leader.credentials.slice(0, 2).map((cred) => (
                        <span key={cred} className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white/90 backdrop-blur-sm rounded-full text-[10px] font-bold uppercase tracking-wider text-navy/60 shadow-sm">
                          <Award size={10} className={leader.accentText} />
                          {cred.split('—')[0].trim()}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="md:col-span-3 p-8 md:p-12 lg:p-14 flex flex-col justify-center" style={{ direction: 'ltr' }}>
                    <div className="mb-6">
                      <h3 className="font-display font-extrabold text-3xl md:text-4xl text-navy mb-2">
                        {leader.name}
                      </h3>
                      <p className={`${leader.accentText} font-bold text-sm tracking-widest uppercase`}>
                        {leader.role}
                      </p>
                    </div>

                    <p className="text-navy/50 text-base leading-relaxed mb-4">
                      {leader.bio}
                    </p>
                    <p className="text-navy/50 text-base leading-relaxed mb-8">
                      {leader.extended}
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mb-8">
                      {leader.credentials.map((cred) => (
                        <div key={cred} className="flex items-start gap-2.5 bg-surface rounded-xl px-4 py-3">
                          <div className={`mt-0.5 w-1.5 h-1.5 rounded-full bg-gradient-to-r ${leader.gradient} shrink-0`} />
                          <span className="text-navy/50 text-xs font-medium leading-snug">{cred}</span>
                        </div>
                      ))}
                    </div>

                    <blockquote className={`relative pl-6 border-l-3 border-gradient`}
                      style={{ borderImage: `linear-gradient(to bottom, ${i === 0 ? '#2563eb, #7c3aed' : '#7c3aed, #f43f5e'}) 1` }}
                    >
                      <p className="text-navy/60 italic text-base leading-relaxed font-medium">
                        &ldquo;{leader.quote}&rdquo;
                      </p>
                    </blockquote>
                  </div>
                </div>
              </motion.div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
