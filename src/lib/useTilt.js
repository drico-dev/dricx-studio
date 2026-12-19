import { useMotionTemplate, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { useMouseMotion } from './useMotionPrefs'

const SPRING = { stiffness: 200, damping: 20, mass: 0.6 }

// Inclinaison 3D qui suit la souris + reflet lumineux sous le curseur.
// Renvoie le style et les gestionnaires à poser sur l'élément motion, et le fond du reflet.
export function useTilt(max = 6) {
  const enabled = useMouseMotion()
  const px = useMotionValue(0.5) // position de la souris dans la carte, de 0 à 1
  const py = useMotionValue(0.5)
  const glow = useMotionValue(0)

  const rotateY = useSpring(useTransform(px, [0, 1], [-max, max]), SPRING)
  const rotateX = useSpring(useTransform(py, [0, 1], [max, -max]), SPRING)
  const glowOpacity = useSpring(glow, { stiffness: 180, damping: 26 })
  const gx = useTransform(px, (v) => `${v * 100}%`)
  const gy = useTransform(py, (v) => `${v * 100}%`)
  const glare = useMotionTemplate`radial-gradient(420px circle at ${gx} ${gy}, rgba(0,180,255,0.16), transparent 60%)`

  if (!enabled) return { enabled, tiltProps: {}, glareStyle: undefined }

  return {
    enabled,
    tiltProps: {
      style: { rotateX, rotateY, transformPerspective: 1100 },
      onPointerMove: (e) => {
        if (e.pointerType !== 'mouse') return
        const r = e.currentTarget.getBoundingClientRect()
        px.set((e.clientX - r.left) / r.width)
        py.set((e.clientY - r.top) / r.height)
        glow.set(1)
      },
      onPointerLeave: () => {
        px.set(0.5)
        py.set(0.5)
        glow.set(0)
      },
    },
    glareStyle: { background: glare, opacity: glowOpacity },
  }
}
