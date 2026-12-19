import { useEffect, useState } from 'react'
import { useReducedMotion } from 'framer-motion'

function useMediaQuery(query) {
  const get = () => typeof window !== 'undefined' && window.matchMedia(query).matches
  const [matches, setMatches] = useState(get)
  useEffect(() => {
    const mql = window.matchMedia(query)
    const onChange = () => setMatches(mql.matches)
    onChange()
    mql.addEventListener('change', onChange)
    return () => mql.removeEventListener('change', onChange)
  }, [query])
  return matches
}

// Parallaxe et effets liés au scroll : seulement sur grand écran avec souris,
// et jamais si l'utilisateur a demandé à réduire les animations.
export function useRichMotion() {
  const reduce = useReducedMotion()
  const desktop = useMediaQuery('(min-width: 1024px) and (pointer: fine)')
  return desktop && !reduce
}

// Effets qui suivent la souris : toute taille d'écran, mais seulement avec une souris
export function useMouseMotion() {
  const reduce = useReducedMotion()
  const fine = useMediaQuery('(hover: hover) and (pointer: fine)')
  return fine && !reduce
}

export { useMediaQuery }
