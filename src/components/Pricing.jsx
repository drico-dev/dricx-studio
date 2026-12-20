import { Check } from 'lucide-react'
import { motion } from 'framer-motion'
import SplitHeading from './motion/SplitHeading'
import { Reveal } from './motion/Reveal'
import { useMediaQuery } from '../lib/useMotionPrefs'
import { useTilt } from '../lib/useTilt'
import { DURATION, EASE, stagger } from '../lib/motion'
import { PRICING, PRICING_NOTE, whatsappLink } from '../data/constants'

const card = {
  hidden: { opacity: 0, y: 60 },
  show: { opacity: 1, y: 0, transition: { duration: DURATION.slow, ease: EASE.out } },
}
const badge = {
  hidden: { opacity: 0, scale: 0.6, y: 8 },
  show: { opacity: 1, scale: 1, y: 0, transition: { type: 'spring', stiffness: 320, damping: 16, delay: 0.35 } },
}
const feature = {
  hidden: { opacity: 0, x: -10 },
  show: { opacity: 1, x: 0, transition: { duration: DURATION.fast, ease: EASE.soft } },
}

function PlanCard({ plan, i, row, wide }) {
  const hi = plan.highlight
  const { enabled, tiltProps, glareStyle } = useTilt(hi ? 5 : 6)
  return (
    <Reveal
      as="article"
      variants={card}
      delay={row ? i * 0.12 : 0}
      {...tiltProps}
      className={`relative flex flex-col rounded-3xl p-8 transition-[translate,box-shadow] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1.5 md:p-9 lg:p-7 xl:p-9 ${wide ? 'md:col-span-2 lg:col-span-1' : ''} ${
        hi
          ? 'bg-navy text-white shadow-[0_30px_60px_-25px_rgba(11,45,86,0.8)] hover:shadow-[0_40px_70px_-25px_rgba(11,45,86,0.9)] lg:-my-4 lg:py-11 xl:py-12'
          : 'bg-white ring-1 ring-line hover:shadow-[0_30px_60px_-30px_rgba(11,45,86,0.35)]'
      }`}
    >
      {/* Reflet lumineux qui suit la souris */}
      {enabled && (
        <motion.span aria-hidden="true" style={glareStyle} className="pointer-events-none absolute inset-0 rounded-[inherit]" />
      )}
      {hi && (
        <motion.span variants={badge} className="absolute -top-3.5 left-8 rounded-full bg-cyan px-4 py-1 text-sm font-semibold text-deep">
          La plus choisie
        </motion.span>
      )}
      <h3 className={`text-[22px] font-bold ${hi ? 'text-white' : 'text-navy'}`}>{plan.name}</h3>
      <p className={`mt-1 text-[15px] lg:min-h-[2lh] ${hi ? 'text-white/70' : 'text-slate'}`}>{plan.for}</p>
      <p className="mt-7 flex flex-wrap items-baseline gap-x-2 gap-y-1">
        <span className={`whitespace-nowrap text-[36px] font-extrabold wide leading-none sm:text-[40px] lg:text-[32px] xl:text-[40px] ${hi ? 'text-white' : 'text-navy'}`}>{plan.price}</span>
        {plan.currency && <span className={`font-semibold ${hi ? 'text-cyan' : 'text-royal'}`}>{plan.currency}</span>}
      </p>
      <motion.ul
        variants={stagger(0.3, 0.06)}
        className={`mt-8 flex-1 space-y-3.5 ${wide ? 'md:grid md:grid-cols-2 md:gap-x-8 md:gap-y-3.5 md:space-y-0 lg:block lg:space-y-3.5' : ''}`}
      >
        {plan.features.map((f) => (
          <motion.li key={f} variants={feature} className="flex gap-3 text-[16px]">
            <Check className={`mt-1 h-4 w-4 shrink-0 ${hi ? 'text-cyan' : 'text-royal'}`} strokeWidth={3} />
            <span className={hi ? 'text-white/90' : 'text-navy/85'}>{f}</span>
          </motion.li>
        ))}
      </motion.ul>
      <a
        href={whatsappLink(`Bonjour Dricx Studio, la formule ${plan.name} m'intéresse. Pouvez-vous m'en dire plus ?`)}
        target="_blank"
        rel="noreferrer"
        className={`mt-10 inline-flex justify-center rounded-full px-6 py-3.5 font-semibold transition-colors duration-300 ${
          hi ? 'bg-cyan text-deep hover:bg-white' : 'bg-ice text-navy hover:bg-navy hover:text-white'
        }`}
      >
        {plan.price === 'Sur devis' ? 'Demander un devis' : `Choisir ${plan.name}`}
      </a>
    </Reveal>
  )
}

export default function Pricing() {
  const row = useMediaQuery('(min-width: 1024px)')
  return (
    <section id="tarifs" className="bg-white py-24 md:py-32">
      <div className="mx-auto max-w-[1240px] px-5 md:px-8">
        <SplitHeading className="max-w-[640px] text-[36px] font-extrabold text-navy md:text-[46px]">Des formules claires, sans surprise.</SplitHeading>
        <Reveal as="p" delay={0.25} className="mt-5 max-w-[560px] text-slate">
          Choisissez une base, on l'adapte ensuite à votre activité. Le prix final est confirmé dans le devis avant tout démarrage.
        </Reveal>

        <div className="mt-14 grid gap-8 md:grid-cols-2 md:gap-6 lg:grid-cols-3 lg:items-stretch">
          {PRICING.map((plan, i) => (
            // Tablette : 2 colonnes, la dernière carte prend toute la largeur
            <PlanCard key={plan.name} plan={plan} i={i} row={row} wide={i === PRICING.length - 1 && PRICING.length % 2 === 1} />
          ))}
        </div>
        <Reveal as="p" className="mt-10 text-[15px] text-slate">{PRICING_NOTE}</Reveal>
      </div>
    </section>
  )
}
