import { motion } from 'framer-motion'
import { DURATION, EASE, STAGGER, stagger, VIEWPORT } from '../../lib/motion'

const word = {
  hidden: { y: '115%', rotate: 3 },
  show: { y: '0%', rotate: 0, transition: { duration: DURATION.slow * 0.85, ease: EASE.out } },
}

// Titre révélé mot à mot : chaque mot monte depuis un masque, en cascade.
// Les lecteurs d'écran lisent la phrase entière (texte sr-only), pas les mots découpés.
export default function SplitHeading({ as = 'h2', children, className = '', delay = 0, onLoad = false }) {
  const text = String(children)
  const words = text.split(' ')
  const Tag = motion[as]
  const trigger = onLoad ? { animate: 'show' } : { whileInView: 'show', viewport: VIEWPORT }

  return (
    <Tag initial="hidden" {...trigger} variants={stagger(delay, STAGGER.words)} className={className}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {words.map((w, i) => (
          <span key={i}>
            {/* le padding vertical laisse la place aux accents et jambages sans changer l'interligne */}
            <span className="-my-[0.12em] inline-block overflow-hidden py-[0.12em] align-top">
              <motion.span variants={word} className="inline-block origin-bottom-left will-change-transform">
                {w}
              </motion.span>
            </span>
            {i < words.length - 1 && ' '}
          </span>
        ))}
      </span>
    </Tag>
  )
}
