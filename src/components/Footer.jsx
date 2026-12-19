import Logo from './Logo'
import { BRAND, CONTACT, NAV_LINKS, SOCIALS } from '../data/constants'

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-deep text-white">
      <div className="mx-auto grid max-w-[1240px] gap-10 px-5 py-14 md:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)_minmax(0,1fr)] md:px-8">
        <div>
          <Logo variant="dark" />
          <p className="mt-5 max-w-[320px] text-[15px] text-white/60">{BRAND.tagline}. Sites et applications web et mobiles sur mesure, à Abidjan.</p>
        </div>
        <nav aria-label="Liens du pied de page">
          <p className="font-bold">Navigation</p>
          <ul className="mt-4 space-y-2.5">
            {NAV_LINKS.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="text-[15px] text-white/65 hover:text-cyan">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <p className="font-bold">Contact</p>
          <ul className="mt-4 space-y-2.5 text-[15px] text-white/65">
            <li>WhatsApp : {CONTACT.whatsappDisplay}</li>
            <li>Téléphone : {CONTACT.phoneDisplay}</li>
            <li>
              <a href={`mailto:${CONTACT.email}`} className="hover:text-cyan">
                {CONTACT.email}
              </a>
            </li>
            <li>{CONTACT.city}</li>
            <li className="flex gap-4 pt-1">
              <a href={SOCIALS.linkedin} target="_blank" rel="noreferrer" className="hover:text-cyan">LinkedIn</a>
              <a href={SOCIALS.github} target="_blank" rel="noreferrer" className="hover:text-cyan">GitHub</a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <p className="mx-auto max-w-[1240px] px-5 py-6 text-sm text-white/45 md:px-8">
          © {new Date().getFullYear()} {BRAND.name}. Tous droits réservés.
        </p>
      </div>
    </footer>
  )
}
