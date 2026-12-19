// ============================================================
//  Système de motion Dricx Studio
//  Un seul rythme pour tout le site : mêmes courbes, mêmes durées.
// ============================================================

// Courbes : décélération marquée à l'arrivée (expo-out), plus douce pour les fondus
export const EASE = {
  out: [0.16, 1, 0.3, 1], // expo-out : arrivées, révélations
  soft: [0.22, 1, 0.36, 1], // fondus, petits déplacements
  inOut: [0.65, 0, 0.35, 1], // masques qui balaient une surface
}

// Durées (secondes) : plus la distance est grande, plus c'est long
export const DURATION = {
  fast: 0.35, // micro-interactions
  base: 0.7, // apparition d'un bloc
  slow: 1.1, // masques d'images, grandes surfaces
}

// Décalage entre éléments d'une même cascade
export const STAGGER = {
  words: 0.045,
  items: 0.08,
}

// Zone de déclenchement : l'élément s'anime quand il est bien entré dans l'écran
export const VIEWPORT = { once: true, margin: '0px 0px -12% 0px' }

// Variantes réutilisables
export const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: DURATION.base, ease: EASE.out } },
}

export const fadeIn = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { duration: DURATION.base, ease: EASE.soft } },
}

export const stagger = (delayChildren = 0, staggerChildren = STAGGER.items) => ({
  hidden: {},
  show: { transition: { delayChildren, staggerChildren } },
})
