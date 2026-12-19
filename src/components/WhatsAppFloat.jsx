import { motion } from 'framer-motion'
import WhatsAppIcon from './WhatsAppIcon'
import Magnetic from './motion/Magnetic'
import { whatsappLink } from '../data/constants'

export default function WhatsAppFloat() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.4, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ type: 'spring', stiffness: 260, damping: 16, delay: 1.4 }}
      className="fixed bottom-5 right-5 z-40"
    >
      <Magnetic max={7}>
        <a
          href={whatsappLink()}
          target="_blank"
          rel="noreferrer"
          aria-label="Écrire à Dricx Studio sur WhatsApp"
          className="group grid h-14 w-14 place-items-center rounded-full bg-[#25d366] text-white shadow-[0_12px_30px_-8px_rgba(0,0,0,0.45)] transition-[scale,box-shadow] duration-300 hover:scale-110 hover:shadow-[0_18px_36px_-10px_rgba(37,211,102,0.8)] active:scale-95"
        >
          <WhatsAppIcon className="h-7 w-7 transition-transform duration-300 group-hover:-rotate-12" />
        </a>
      </Magnetic>
    </motion.div>
  )
}
