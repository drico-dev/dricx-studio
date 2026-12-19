import { Store, ShoppingBag, LayoutDashboard, Smartphone, PenTool, Wrench } from 'lucide-react'
import { motion } from 'framer-motion'
import SplitHeading from './motion/SplitHeading'
import { Reveal, RevealGroup, RevealItem } from './motion/Reveal'
import { DURATION, EASE, stagger } from '../lib/motion'
import { SERVICES, whatsappLink } from '../data/constants'

const ICONS = { Store, ShoppingBag, LayoutDashboard, Smartphone, PenTool, Wrench }

// La ligne de séparation se trace de gauche à droite avant le contenu
const line = {
  hidden: { scaleX: 0 },
  show: { scaleX: 1, transition: { duration: DURATION.slow, ease: EASE.inOut } },
}
const icon = {
  hidden: { opacity: 0, scale: 0.6, rotate: -12 },
  show: { opacity: 1, scale: 1, rotate: 0, transition: { type: 'spring', stiffness: 260, damping: 18 } },
}
const chip = {
  hidden: { opacity: 0, y: 10 },
  show: { opacity: 1, y: 0, transition: { duration: DURATION.fast, ease: EASE.soft } },
}

export default function Services() {
  return (
    <section id="services" className="bg-white py-24 md:py-32">
      <div className="mx-auto grid max-w-[1240px] gap-14 px-5 md:px-8 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-20">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SplitHeading className="text-[36px] font-extrabold text-navy md:text-[46px]">Tout ce qu'il faut pour exister en ligne.</SplitHeading>
          <Reveal as="p" delay={0.25} className="mt-5 max-w-[440px] text-slate">
            Du logo à l'application, un seul interlocuteur s'occupe de votre projet de bout en bout : design, développement et mise en ligne.
          </Reveal>
          <Reveal delay={0.35}>
            <a
              href={whatsappLink("Bonjour Dricx Studio, j'aimerais savoir quel service correspond à mon projet.")}
              target="_blank"
              rel="noreferrer"
              className="mt-8 inline-flex font-semibold text-royal underline decoration-2 underline-offset-[6px] transition-colors hover:text-navy"
            >
              Je ne sais pas ce qu'il me faut
            </a>
          </Reveal>
        </div>

        <ul className="border-b border-line">
          {SERVICES.map((s) => {
            const Icon = ICONS[s.icon]
            return (
              <RevealGroup
                as="li"
                key={s.title}
                gap={0.07}
                className="group relative grid grid-cols-[48px_minmax(0,1fr)] gap-5 py-8 md:grid-cols-[56px_minmax(0,1fr)] md:gap-7"
              >
                <motion.span aria-hidden="true" variants={line} className="absolute inset-x-0 top-0 h-px origin-left bg-line" />
                <RevealItem
                  as="span"
                  variants={icon}
                  className="grid h-12 w-12 place-items-center rounded-2xl bg-ice text-royal transition-colors duration-300 group-hover:bg-royal group-hover:text-white md:h-14 md:w-14"
                >
                  <Icon className="h-6 w-6" strokeWidth={1.8} />
                </RevealItem>
                <RevealItem>
                  <h3 className="text-[22px] font-bold text-navy md:text-[24px]">{s.title}</h3>
                  <p className="mt-2 max-w-[560px] text-slate">{s.text}</p>
                  <motion.ul variants={stagger(0.15, 0.05)} className="mt-4 flex flex-wrap gap-2">
                    {s.examples.map((e) => (
                      <motion.li key={e} variants={chip} className="rounded-full border border-line px-3 py-1 text-sm text-navy/80">
                        {e}
                      </motion.li>
                    ))}
                  </motion.ul>
                </RevealItem>
              </RevealGroup>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
