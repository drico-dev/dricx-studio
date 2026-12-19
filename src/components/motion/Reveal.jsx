import { motion } from 'framer-motion'
import { fadeUp, stagger, VIEWPORT } from '../../lib/motion'

const withDelay = (variants, delay) =>
  delay
    ? { ...variants, show: { ...variants.show, transition: { ...variants.show.transition, delay } } }
    : variants

// Un bloc qui apparaît quand il entre dans l'écran.
export function Reveal({ as = 'div', variants = fadeUp, delay = 0, onLoad = false, children, ...rest }) {
  const Tag = motion[as]
  const trigger = onLoad ? { animate: 'show' } : { whileInView: 'show', viewport: VIEWPORT }
  return (
    <Tag initial="hidden" {...trigger} variants={withDelay(variants, delay)} {...rest}>
      {children}
    </Tag>
  )
}

// Un conteneur dont les enfants <RevealItem> apparaissent en cascade.
export function RevealGroup({ as = 'div', delay = 0, gap, onLoad = false, children, ...rest }) {
  const Tag = motion[as]
  const trigger = onLoad ? { animate: 'show' } : { whileInView: 'show', viewport: VIEWPORT }
  return (
    <Tag initial="hidden" {...trigger} variants={stagger(delay, gap)} {...rest}>
      {children}
    </Tag>
  )
}

export function RevealItem({ as = 'div', variants = fadeUp, children, ...rest }) {
  const Tag = motion[as]
  return (
    <Tag variants={variants} {...rest}>
      {children}
    </Tag>
  )
}
