import { useEffect, useRef } from 'react'
import { animate, useInView, useReducedMotion } from 'framer-motion'
import { EASE } from '../../lib/motion'

// « 4+ » compte de 0 à 4, « 24 h » de 0 à 24. Le suffixe reste fixe.
export default function CountUp({ value, delay = 0, className = '' }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '0px 0px -10% 0px' })
  const reduce = useReducedMotion()
  const [, num = '', suffix = value] = String(value).match(/^(\d+)(.*)$/) || []
  const target = Number(num)

  useEffect(() => {
    if (!inView || !ref.current || !num) return
    if (reduce) {
      ref.current.textContent = value
      return
    }
    const controls = animate(0, target, {
      duration: 1.6,
      delay,
      ease: EASE.out,
      onUpdate: (v) => {
        if (ref.current) ref.current.textContent = `${Math.round(v)}${suffix}`
      },
    })
    return () => controls.stop()
  }, [inView, reduce, target, suffix, value, delay, num])

  return (
    <span className={className}>
      <span className="sr-only">{value}</span>
      <span ref={ref} aria-hidden="true" className="tabular-nums">
        {num && !reduce ? `0${suffix}` : value}
      </span>
    </span>
  )
}
