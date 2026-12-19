import { useRef } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'
import { useMouseMotion } from '../../lib/useMotionPrefs'

const SPRING = { stiffness: 260, damping: 18, mass: 0.5 }

// Le bouton est attiré par la souris quand elle passe dessus, puis revient en place avec un ressort.
// max : déplacement maximal en pixels, atteint quand la souris est au bord du bouton
export default function Magnetic({ children, max = 8, className = '' }) {
  const ref = useRef(null)
  const rect = useRef(null)
  const enabled = useMouseMotion()
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const sx = useSpring(x, SPRING)
  const sy = useSpring(y, SPRING)

  if (!enabled) return <span className={`inline-flex ${className}`}>{children}</span>

  return (
    <motion.span
      ref={ref}
      style={{ x: sx, y: sy }}
      className={`inline-flex ${className}`}
      // Position mesurée à l'entrée (bouton au repos) pour éviter que le déplacement ne fausse le calcul
      onPointerEnter={() => {
        rect.current = ref.current.getBoundingClientRect()
      }}
      onPointerMove={(e) => {
        const r = rect.current
        if (!r || e.pointerType !== 'mouse') return
        const nx = Math.max(-1, Math.min(1, (e.clientX - (r.left + r.width / 2)) / (r.width / 2)))
        const ny = Math.max(-1, Math.min(1, (e.clientY - (r.top + r.height / 2)) / (r.height / 2)))
        x.set(nx * max)
        y.set(ny * max * 0.7)
      }}
      onPointerLeave={() => {
        x.set(0)
        y.set(0)
      }}
    >
      {children}
    </motion.span>
  )
}
