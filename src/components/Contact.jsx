import { useState } from 'react'
import { Mail, MapPin, Phone, Clock } from 'lucide-react'
import { motion } from 'framer-motion'
import WhatsAppIcon from './WhatsAppIcon'
import SplitHeading from './motion/SplitHeading'
import { Reveal, RevealGroup, RevealItem } from './motion/Reveal'
import { DURATION, EASE } from '../lib/motion'
import { CONTACT, PROJECT_TYPES, whatsappLink } from '../data/constants'

const fromLeft = {
  hidden: { opacity: 0, x: -24 },
  show: { opacity: 1, x: 0, transition: { duration: DURATION.base, ease: EASE.out } },
}

const field =
  'w-full rounded-xl border border-white/15 bg-white/5 px-4 py-3.5 text-base text-white placeholder:text-white/45 focus:border-cyan focus:outline-none focus:ring-2 focus:ring-cyan/40'

export default function Contact() {
  const [form, setForm] = useState({ name: '', type: '', message: '' })
  const update = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }))
  const ready = form.name.trim() && form.message.trim()

  const text = [
    `Bonjour Dricx Studio, je suis ${form.name.trim() || '…'}.`,
    form.type && `Type de projet : ${form.type}.`,
    form.message.trim(),
  ]
    .filter(Boolean)
    .join('\n')

  const infos = [
    { Icon: WhatsAppIcon, label: 'WhatsApp', value: CONTACT.whatsappDisplay, href: whatsappLink() },
    { Icon: Phone, label: 'Téléphone', value: CONTACT.phoneDisplay, href: `tel:${CONTACT.phone}` },
    { Icon: Mail, label: 'E-mail', value: CONTACT.email, href: `mailto:${CONTACT.email}` },
    { Icon: MapPin, label: 'Localisation', value: CONTACT.city },
  ]

  return (
    <section id="contact" className="cut-top relative -mt-[6vw] bg-deep pb-24 pt-[calc(6vw+5rem)] text-white md:pb-32">
      <div className="mx-auto grid max-w-[1240px] gap-14 px-5 md:px-8 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-20">
        <div>
          <SplitHeading className="text-[36px] font-extrabold md:text-[46px]">Parlons de votre projet.</SplitHeading>
          <Reveal as="p" delay={0.25} className="mt-5 max-w-[460px] text-white/75">
            Décrivez votre besoin en quelques mots : je vous réponds sous 24 h avec une première estimation.
          </Reveal>
          <RevealGroup as="ul" delay={0.3} className="mt-10 space-y-5">
            {infos.map(({ Icon, label, value, href }) => (
              <RevealItem as="li" key={label} variants={fromLeft} className="flex items-center gap-4">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-white/10 text-cyan">
                  <Icon className="h-5 w-5" />
                </span>
                <span>
                  <span className="block text-sm text-white/60">{label}</span>
                  {href ? (
                    <a href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noreferrer" className="font-semibold transition-colors hover:text-cyan">
                      {value}
                    </a>
                  ) : (
                    <span className="font-semibold">{value}</span>
                  )}
                </span>
              </RevealItem>
            ))}
          </RevealGroup>
          <Reveal as="p" delay={0.5} className="mt-10 flex items-center gap-2 text-[15px] text-white/60">
            <Clock className="h-4 w-4" /> {CONTACT.responseTime}
          </Reveal>
        </div>

        <motion.form
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '0px 0px -12% 0px' }}
          transition={{ duration: DURATION.slow, ease: EASE.out, delay: 0.15 }}
          onSubmit={(e) => e.preventDefault()}
          className="rounded-3xl bg-white/[0.04] p-6 ring-1 ring-white/10 md:p-10"
          aria-describedby="contact-aide"
        >
          <div className="grid gap-5 sm:grid-cols-2">
            <label className="block">
              <span className="mb-2 block text-sm font-medium text-white/80">Votre nom</span>
              <input id="contact-nom" className={field} value={form.name} onChange={update('name')} autoComplete="name" placeholder="Ex. Awa Koné" />
            </label>
            <label className="block">
              <span className="mb-2 block text-sm font-medium text-white/80">Type de projet</span>
              <select id="contact-type" className={`${field} appearance-none`} value={form.type} onChange={update('type')}>
                <option value="" className="text-navy">Choisir (facultatif)</option>
                {PROJECT_TYPES.map((t) => (
                  <option key={t} value={t} className="text-navy">
                    {t}
                  </option>
                ))}
              </select>
            </label>
          </div>
          <label className="mt-5 block">
            <span className="mb-2 block text-sm font-medium text-white/80">Votre message</span>
            <textarea
              id="contact-message"
              rows={5}
              className={`${field} resize-y`}
              value={form.message}
              onChange={update('message')}
              placeholder="Ex. Je tiens un restaurant à Cocody et je voudrais un site avec mon menu et les commandes sur WhatsApp."
            />
          </label>

          {/* Le bouton « respire » une fois quand il devient actif : le visiteur voit que c'est prêt */}
          <motion.a
            animate={ready ? { scale: [1, 1.035, 1] } : { scale: 1 }}
            transition={{ duration: 0.45, ease: EASE.out }}
            whileTap={ready ? { scale: 0.97 } : undefined}
            href={ready ? whatsappLink(text) : undefined}
            target="_blank"
            rel="noreferrer"
            aria-disabled={!ready}
            onClick={(e) => !ready && e.preventDefault()}
            className={`mt-7 flex w-full items-center justify-center gap-2.5 rounded-full px-6 py-4 font-semibold transition-colors duration-300 ${
              ready ? 'bg-cyan text-deep hover:bg-white' : 'cursor-not-allowed bg-white/10 text-white/50'
            }`}
          >
            <WhatsAppIcon className="h-5 w-5" />
            Envoyer sur WhatsApp
          </motion.a>
          <p id="contact-aide" className="mt-4 text-center text-sm text-white/55">
            {ready
              ? 'WhatsApp s\u2019ouvre avec votre message déjà rédigé : il ne reste qu\u2019à l\u2019envoyer.'
              : 'Indiquez votre nom et votre message pour préparer l\u2019envoi.'}
          </p>
        </motion.form>
      </div>
    </section>
  )
}
