import { useEffect } from 'react'
import { cancelFrame, frame } from 'framer-motion'
import Lenis from 'lenis'
import 'lenis/dist/lenis.css'

// Défilement inertiel à la molette. Sur tactile, Lenis laisse le scroll natif
// (syncTouch désactivé) ; s'il y a « réduire les animations », il suit la molette 1:1.
export default function SmoothScroll() {
  useEffect(() => {
    const lenis = new Lenis({
      lerp: 0.09,
      wheelMultiplier: 1,
      // Le décalage sous la navbar vient du scroll-padding-top du CSS, que Lenis lit déjà
      anchors: { duration: 1.2 },
      stopInertiaOnNavigate: true,
      respectReducedMotion: true,
    })

    // Lenis tourne dans la même boucle que Framer Motion : scroll et animations
    // sont calculés sur la même image, sans décalage.
    const update = ({ timestamp }) => lenis.raf(timestamp)
    frame.update(update, true)

    return () => {
      cancelFrame(update)
      lenis.destroy()
    }
  }, [])

  return null
}
