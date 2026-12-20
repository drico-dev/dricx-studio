import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import WhatsAppIcon from './WhatsAppIcon'
import SplitHeading from './motion/SplitHeading'
import CountUp from './motion/CountUp'
import Magnetic from './motion/Magnetic'
import { Reveal, RevealGroup, RevealItem } from './motion/Reveal'
import { DURATION, EASE } from '../lib/motion'
import { useRichMotion } from '../lib/useMotionPrefs'
import { CONTACT, PROJECTS, STATS, whatsappLink } from '../data/constants'

function BrowserFrame({ src, alt }) {
  return (
    <div className="overflow-hidden rounded-xl bg-white shadow-[0_30px_60px_-20px_rgba(0,0,0,0.55)] ring-1 ring-white/10">
      <div className="flex items-center gap-1.5 bg-[#e9eef6] px-3 py-2.5">
        <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
        <span className="ml-3 h-5 flex-1 rounded-md bg-white/80" />
      </div>
      <img src={src} alt={alt} className="block aspect-[16/9] w-full object-cover object-top" />
    </div>
  )
}

// Les deux captures bougent à des vitesses différentes : celle de devant semble plus proche.
function Showcase({ progress, rich }) {
  const [main, second] = PROJECTS
  const backY = useTransform(progress, [0, 1], [0, -50])
  const frontY = useTransform(progress, [0, 1], [0, -140])

  return (
    <div className="relative mx-auto w-full max-w-[620px] pt-10 sm:pt-16">
      <motion.div style={rich ? { y: backY } : undefined} className="absolute left-0 top-0 w-[68%] sm:-left-6">
        <motion.div
          initial={{ opacity: 0, x: -40, y: 30 }}
          animate={{ opacity: 0.9, x: 0, y: 0 }}
          transition={{ duration: DURATION.slow, ease: EASE.out, delay: 0.55 }}
        >
          <BrowserFrame src={second.image} alt={`Aperçu du site ${second.title}`} />
        </motion.div>
      </motion.div>
      <motion.div style={rich ? { y: frontY } : undefined} className="relative ml-auto w-[88%]">
        <motion.div
          initial={{ opacity: 0, y: 60, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: DURATION.slow * 1.15, ease: EASE.out, delay: 0.4 }}
        >
          <BrowserFrame src={main.image} alt={`Aperçu du site ${main.title}`} />
        </motion.div>
      </motion.div>
      <Reveal as="p" onLoad delay={1.1} className="mt-5 text-right text-sm text-white/70">
        {main.title} et {second.title.toLowerCase()}, réalisés par Dricx Studio
      </Reveal>
    </div>
  )
}

export default function Hero() {
  const ref = useRef(null)
  const rich = useRichMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  // Le panneau descend moins vite que la page : effet de profondeur
  const panelY = useTransform(scrollYProgress, [0, 1], ['0%', '22%'])
  const textY = useTransform(scrollYProgress, [0, 1], [0, 90])
  const textOpacity = useTransform(scrollYProgress, [0, 0.9], [1, 0.3])

  return (
    <section ref={ref} id="accueil" className="relative overflow-hidden bg-white pt-[72px]">
      {/* Panneau bleu nuit coupé en biais, comme la barre du « D » : il balaie l'écran à l'ouverture */}
      <motion.div aria-hidden="true" style={rich ? { y: panelY } : undefined} className="absolute inset-0 hidden lg:block">
        <motion.div
          initial={{ x: '100%' }}
          animate={{ x: '0%' }}
          transition={{ duration: 1.3, ease: EASE.out }}
          className="cut-left absolute inset-y-0 right-0 w-[49%] bg-gradient-to-b from-cyan to-royal"
        />
        <motion.div
          initial={{ x: '100%' }}
          animate={{ x: '0%' }}
          transition={{ duration: 1.3, ease: EASE.out, delay: 0.1 }}
          className="cut-left absolute inset-y-0 right-0 w-[47.5%] bg-navy"
        />
      </motion.div>

      <div className="relative mx-auto grid max-w-[1240px] gap-14 px-5 pb-20 pt-14 md:px-8 lg:min-h-[calc(100vh-72px)] lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] lg:items-center lg:gap-10 lg:pb-24 lg:pt-10">
        <motion.div style={rich ? { y: textY, opacity: textOpacity } : undefined} className="max-w-[600px]">
          <SplitHeading as="h1" onLoad delay={0.15} className="text-[32px] font-extrabold text-navy min-[380px]:text-[40px] sm:text-[54px] lg:text-[50px] xl:text-[62px]">
            Des sites et des applications qui font venir vos clients.
          </SplitHeading>
          <Reveal as="p" onLoad delay={0.6} className="mt-6 max-w-[540px] text-lg text-slate">
            Dricx Studio conçoit des sites vitrines, des boutiques en ligne, des applications web et mobiles et des logos pour les entreprises qui veulent être trouvées, choisies et contactées.
          </Reveal>
          <Reveal onLoad delay={0.72} className="mt-9 flex flex-wrap gap-3">
            <Magnetic className="w-full sm:w-auto">
              <a
                href={whatsappLink()}
                target="_blank"
                rel="noreferrer"
                className="inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-royal px-7 py-4 text-base font-semibold text-white shadow-[0_12px_30px_-10px_rgba(29,111,214,0.8)] transition-[background-color,box-shadow,scale] duration-300 hover:bg-navy hover:shadow-[0_18px_40px_-12px_rgba(11,45,86,0.7)] active:scale-[0.97]"
              >
                <WhatsAppIcon className="h-5 w-5" />
                Discuter sur WhatsApp
              </a>
            </Magnetic>
            <Magnetic className="w-full sm:w-auto">
              <a
                href="#realisations"
                className="inline-flex w-full items-center justify-center rounded-full px-7 py-4 text-base font-semibold text-navy ring-1 ring-line transition-[box-shadow,scale] duration-300 hover:ring-royal active:scale-[0.97]"
              >
                Voir les réalisations
              </a>
            </Magnetic>
          </Reveal>

          <RevealGroup as="dl" onLoad delay={0.85} className="mt-12 grid max-w-[520px] grid-cols-3 divide-x divide-line border-t border-line pt-6">
            {STATS.map((s, i) => (
              <RevealItem key={s.label} className="px-2.5 first:pl-0 min-[380px]:px-3 sm:px-4">
                <dt className="sr-only">{s.label}</dt>
                <dd className="text-[22px] font-extrabold wide text-navy min-[380px]:text-[24px] sm:text-[28px]">
                  <CountUp value={s.value} delay={0.95 + i * 0.12} />
                </dd>
                <dd className="hyphens-auto text-[12px] leading-snug text-slate min-[380px]:text-[13px] sm:text-sm">{s.label}</dd>
              </RevealItem>
            ))}
          </RevealGroup>
          <p className="sr-only">{CONTACT.responseTime}</p>
        </motion.div>

        {/* Sur mobile, le visuel a son propre bandeau bleu nuit */}
        <div className="-mx-5 bg-navy px-5 pb-16 pt-12 md:-mx-8 md:px-8 lg:mx-0 lg:bg-transparent lg:p-0">
          <Showcase progress={scrollYProgress} rich={rich} />
        </div>
      </div>
    </section>
  )
}
