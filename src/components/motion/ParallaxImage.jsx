import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { DURATION, EASE, VIEWPORT } from '../../lib/motion'
import { useRichMotion } from '../../lib/useMotionPrefs'

// Masque en biais repris de la barre du « D » : l'image se dévoile de gauche à droite.
const CLIP_HIDDEN = 'polygon(0% 0%, 0% 0%, -16% 100%, -16% 100%)'
const CLIP_SHOWN = 'polygon(0% 0%, 116% 0%, 100% 100%, -16% 100%)'

const mask = {
  hidden: { clipPath: CLIP_HIDDEN },
  show: { clipPath: CLIP_SHOWN, transition: { duration: DURATION.slow, ease: EASE.inOut } },
}
const zoom = {
  hidden: { scale: 1.18 },
  show: { scale: 1, transition: { duration: DURATION.slow * 1.4, ease: EASE.out } },
}

// Image qui se dévoile par un masque en biais puis glisse légèrement dans son cadre au scroll.
// Sur mobile ou avec « réduire les animations » : simple fondu, sans parallaxe.
export default function ParallaxImage({ src, alt, className = '', amount = 6, loading = 'lazy' }) {
  const ref = useRef(null)
  const rich = useRichMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], [`-${amount}%`, `${amount}%`])

  if (!rich) {
    return (
      <motion.div
        ref={ref}
        className="overflow-hidden"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={VIEWPORT}
        transition={{ duration: DURATION.base, ease: EASE.soft }}
      >
        <img src={src} alt={alt} loading={loading} className={className} />
      </motion.div>
    )
  }

  return (
    <motion.div ref={ref} className="overflow-hidden" initial="hidden" whileInView="show" viewport={VIEWPORT} variants={mask}>
      <motion.div variants={zoom}>
        <motion.img
          src={src}
          alt={alt}
          loading={loading}
          style={{ y, scale: 1 + (amount * 2) / 100 }}
          className={`${className} will-change-transform`}
        />
      </motion.div>
    </motion.div>
  )
}
