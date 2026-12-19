import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import Logo from './Logo'
import WhatsAppIcon from './WhatsAppIcon'
import Magnetic from './motion/Magnetic'
import { NAV_LINKS, whatsappLink } from '../data/constants'
import { DURATION, EASE } from '../lib/motion'

const menuItem = {
  hidden: { opacity: 0, y: -8 },
  show: { opacity: 1, y: 0, transition: { duration: DURATION.fast, ease: EASE.soft } },
}

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [hidden, setHidden] = useState(false)
  const { scrollY } = useScroll()

  // Se cache quand on descend (plus de place pour le contenu), revient dès qu'on remonte
  useMotionValueEvent(scrollY, 'change', (y) => {
    const prev = scrollY.getPrevious() ?? 0
    setScrolled(y > 12)
    if (Math.abs(y - prev) < 4) return
    setHidden(y > prev && y > 240)
  })

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  return (
    <motion.header
      initial={{ y: '-100%' }}
      animate={{ y: hidden && !open ? '-100%' : '0%' }}
      transition={{ duration: hidden ? DURATION.fast + 0.1 : DURATION.base * 0.7, ease: EASE.out }}
      // Navigation au clavier : la barre réapparaît dès qu'un de ses liens reçoit le focus
      onFocusCapture={() => setHidden(false)}
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow] duration-300 ${
        scrolled || open ? 'bg-white/95 shadow-[0_8px_30px_-12px_rgba(11,45,86,0.25)] backdrop-blur' : 'bg-white shadow-[0_1px_0_var(--color-line)]'
      }`}
    >
      <nav className="mx-auto flex h-[72px] max-w-[1240px] items-center justify-between px-5 md:px-8" aria-label="Navigation principale">
        <a href="#accueil" aria-label="Dricx Studio, retour en haut">
          <Logo />
        </a>

        <ul className="hidden items-center gap-8 lg:flex">
          {NAV_LINKS.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="relative text-[15px] font-medium text-navy/80 transition-colors after:absolute after:-bottom-1.5 after:left-0 after:h-0.5 after:w-full after:origin-left after:scale-x-0 after:rounded-full after:bg-royal after:transition-transform after:duration-300 after:ease-[cubic-bezier(0.16,1,0.3,1)] hover:text-royal hover:after:scale-x-100">
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <Magnetic className="hidden sm:inline-flex">
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-navy px-5 py-2.5 text-[15px] font-semibold text-white transition-colors duration-300 hover:bg-royal"
            >
              <WhatsAppIcon className="h-4 w-4" />
              Discuter de mon projet
            </a>
          </Magnetic>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="grid h-11 w-11 place-items-center rounded-full text-navy lg:hidden"
            aria-expanded={open}
            aria-controls="menu-mobile"
            aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'}
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            id="menu-mobile"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: DURATION.fast, ease: EASE.out }}
            className="overflow-hidden border-t border-line bg-white lg:hidden"
          >
            <motion.ul
              initial="hidden"
              animate="show"
              variants={{ hidden: {}, show: { transition: { delayChildren: 0.08, staggerChildren: 0.045 } } }}
              className="mx-auto flex max-w-[1240px] flex-col px-5 py-4"
            >
              {NAV_LINKS.map((l) => (
                <motion.li key={l.href} variants={menuItem}>
                  <a href={l.href} onClick={() => setOpen(false)} className="block py-3 text-lg font-semibold text-navy">
                    {l.label}
                  </a>
                </motion.li>
              ))}
              <motion.li variants={menuItem} className="pt-3">
                <a
                  href={whatsappLink()}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-center gap-2 rounded-full bg-navy px-5 py-3.5 font-semibold text-white"
                >
                  <WhatsAppIcon className="h-5 w-5" />
                  Discuter de mon projet
                </a>
              </motion.li>
            </motion.ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}
