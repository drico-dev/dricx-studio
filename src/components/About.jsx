import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { Github, Linkedin, FileText, Globe } from 'lucide-react'
import SplitHeading from './motion/SplitHeading'
import ParallaxImage from './motion/ParallaxImage'
import { Reveal, RevealGroup, RevealItem } from './motion/Reveal'
import { DURATION, EASE, VIEWPORT } from '../lib/motion'
import { useRichMotion } from '../lib/useMotionPrefs'
import { BRAND, SKILLS, SOCIALS } from '../data/constants'

const LINKS = [
  { label: 'LinkedIn', href: SOCIALS.linkedin, Icon: Linkedin },
  { label: 'GitHub', href: SOCIALS.github, Icon: Github },
  { label: 'Mon CV', href: SOCIALS.cv, Icon: FileText },
  { label: 'Portfolio', href: SOCIALS.portfolio, Icon: Globe },
]

export default function About() {
  const figRef = useRef(null)
  const rich = useRichMotion()
  const { scrollYProgress } = useScroll({ target: figRef, offset: ['start end', 'end start'] })
  // Le bloc dégradé derrière la photo glisse à contre-sens : la photo semble flotter devant
  const backY = useTransform(scrollYProgress, [0, 1], [50, -50])

  return (
    <section id="a-propos" className="bg-ice pb-[calc(6vw+6rem)] pt-24 md:pt-32">
      <div className="mx-auto grid max-w-[1240px] items-center gap-14 px-5 md:px-8 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-20">
        <figure ref={figRef} className="relative mx-auto w-full max-w-[420px]">
          <motion.div
            aria-hidden="true"
            style={rich ? { y: backY } : undefined}
            className="absolute -right-3 -top-3 h-[88%] w-[88%] sm:-right-5 sm:-top-5"
          >
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={VIEWPORT}
              transition={{ duration: DURATION.slow, ease: EASE.out }}
              className="cut-left h-full w-full rounded-3xl bg-gradient-to-br from-royal to-navy"
            />
          </motion.div>
          <div className="relative overflow-hidden rounded-3xl shadow-[0_30px_60px_-30px_rgba(6,26,51,0.8)]">
            <ParallaxImage
              src={BRAND.photo}
              alt={`${BRAND.founder}, fondateur de Dricx Studio`}
              amount={5}
              className="block aspect-[4/5] w-full object-cover object-top"
            />
          </div>
          <Reveal as="figcaption" delay={0.6} className="relative -mt-8 ml-6 inline-block rounded-2xl bg-white px-5 py-3 shadow-lg">
            <span className="block font-bold text-navy">{BRAND.founder}</span>
            <span className="text-sm text-slate">Fondateur, développeur web et mobile</span>
          </Reveal>
        </figure>

        <div>
          <SplitHeading className="text-[36px] font-extrabold text-navy md:text-[46px]">Derrière Dricx Studio.</SplitHeading>
          <RevealGroup delay={0.2} className="mt-6 max-w-[600px] space-y-4 text-slate">
            <RevealItem as="p">
              Je suis {BRAND.founder}, développeur web et mobile basé à Abidjan. J'ai créé Dricx Studio pour aider les entreprises
              à avoir une présence en ligne qui leur ressemble et qui leur apporte des clients.
            </RevealItem>
            <RevealItem as="p">
              Je conçois des sites et des applications qui allient code propre, interfaces rapides et résultats concrets. Du design
              de l'interface à la mise en ligne, vous avez un seul interlocuteur, joignable directement sur WhatsApp.
            </RevealItem>
          </RevealGroup>

          <RevealGroup as="dl" gap={0.06} className="mt-10 grid gap-x-8 gap-y-5 sm:grid-cols-2">
            {SKILLS.map((s) => (
              <RevealItem key={s.group}>
                <dt className="font-bold text-navy">{s.group}</dt>
                <dd className="mt-1 text-[15px] text-slate">{s.items.join(', ')}</dd>
              </RevealItem>
            ))}
          </RevealGroup>

          <RevealGroup as="ul" gap={0.06} className="mt-10 flex flex-wrap gap-3">
            {LINKS.map(({ label, href, Icon }) => (
              <RevealItem as="li" key={label}>
                <a
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2.5 text-[15px] font-semibold text-navy ring-1 ring-line transition-[color,box-shadow,translate] duration-300 hover:-translate-y-0.5 hover:text-royal hover:ring-royal"
                >
                  <Icon className="h-4 w-4" />
                  {label}
                </a>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </div>
    </section>
  )
}
