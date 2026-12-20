import { useRef } from 'react'
import { motion, useScroll, useSpring, useTransform } from 'framer-motion'
import SplitHeading from './motion/SplitHeading'
import { Reveal } from './motion/Reveal'
import { useMediaQuery, useRichMotion } from '../lib/useMotionPrefs'
import { PROCESS } from '../data/constants'

const LAST = PROCESS.length - 1

function Step({ step, i, progress, rich, row }) {
  // L'étape s'allume quand la ligne atteint son numéro
  const end = Math.max(0.01, i / LAST - 0.01)
  const lit = useTransform(progress, [Math.max(0, end - 0.06), end], [0, 1])
  const scale = useTransform(lit, [0, 1], [0.82, 1])

  // Sur une rangée (desktop) : cascade ; empilé (mobile) : chaque étape apparaît à son arrivée
  return (
    <Reveal as="li" delay={row ? i * 0.12 : 0} className="relative">
      <div className="flex items-center gap-4">
        <motion.span
          style={rich ? { scale } : undefined}
          className="relative grid h-12 w-12 shrink-0 place-items-center rounded-full bg-navy text-lg font-extrabold wide ring-1 ring-white/25"
        >
          <motion.span
            aria-hidden="true"
            style={{ opacity: rich ? lit : 1 }}
            className="absolute inset-0 rounded-full bg-gradient-to-br from-cyan to-royal shadow-[0_0_30px_-4px_rgba(0,180,255,0.7)]"
          />
          <span className="relative">{i + 1}</span>
        </motion.span>
      </div>
      <h3 className="mt-6 text-[22px] font-bold lg:min-h-[2lh]">{step.title}</h3>
      <p className="mt-3 text-white/75">{step.text}</p>
    </Reveal>
  )
}

export default function Process() {
  const ref = useRef(null)
  const rich = useRichMotion()
  const row = useMediaQuery('(min-width: 1024px)')
  // La ligne démarre quand la frise entre en bas de l'écran et finit quand elle atteint le tiers haut
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 85%', 'start 30%'] })
  // Ressort léger : la ligne suit le scroll sans à-coups
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30, restDelta: 0.0005 })

  return (
    <section id="methode" className="cut-top relative -mt-[6vw] bg-navy pb-24 pt-[calc(6vw+5rem)] text-white md:pb-32">
      <div className="mx-auto max-w-[1240px] px-5 md:px-8">
        <SplitHeading className="max-w-[620px] text-[36px] font-extrabold md:text-[46px]">Quatre étapes, et votre site est en ligne.</SplitHeading>
        <Reveal as="p" delay={0.25} className="mt-5 max-w-[520px] text-white/75">
          Vous savez toujours où en est votre projet, ce qu'il coûte et quand il sera livré.
        </Reveal>

        <ol ref={ref} className="relative mt-16 grid gap-10 md:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {/* Ligne du 1er au 4e numéro (centre à 24 px ; 4e colonne à 75 % + 3/4 de l'écart) */}
          <span aria-hidden="true" className="absolute left-6 top-6 hidden h-0.5 w-[calc(75%+1.5rem)] -translate-y-1/2 rounded-full bg-white/15 lg:block">
            <motion.span
              style={{ scaleX: rich ? progress : 1 }}
              className="block h-full origin-left rounded-full bg-gradient-to-r from-cyan via-cyan to-[#4fc8ff] shadow-[0_0_12px_rgba(0,180,255,0.6)]"
            />
          </span>
          {PROCESS.map((step, i) => (
            <Step key={step.title} step={step} i={i} progress={progress} rich={rich} row={row} />
          ))}
        </ol>
      </div>
    </section>
  )
}
