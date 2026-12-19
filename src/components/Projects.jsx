import { Github } from 'lucide-react'
import SplitHeading from './motion/SplitHeading'
import ParallaxImage from './motion/ParallaxImage'
import { Reveal, RevealGroup, RevealItem } from './motion/Reveal'
import { PROJECTS, SOCIALS } from '../data/constants'

function Shot({ src, alt }) {
  return (
    <Reveal className="overflow-hidden rounded-xl bg-white shadow-[0_24px_50px_-24px_rgba(11,45,86,0.45)] ring-1 ring-line transition-[translate,box-shadow] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1.5 hover:shadow-[0_36px_60px_-26px_rgba(11,45,86,0.55)]">
      <div className="flex items-center gap-1.5 border-b border-line bg-ice px-3 py-2">
        <span className="h-2 w-2 rounded-full bg-[#ff5f57]" />
        <span className="h-2 w-2 rounded-full bg-[#febc2e]" />
        <span className="h-2 w-2 rounded-full bg-[#28c840]" />
      </div>
      <ParallaxImage src={src} alt={alt} className="block aspect-[16/9] w-full object-cover object-top" />
    </Reveal>
  )
}

function Meta({ p }) {
  return (
    <RevealGroup delay={0.2}>
      <RevealItem as="p" className="text-sm font-medium text-royal">{p.type}</RevealItem>
      <RevealItem as="h3" className="mt-2 text-[26px] font-extrabold text-navy md:text-[30px]">{p.title}</RevealItem>
      <RevealItem as="p" className="mt-3 text-slate">{p.text}</RevealItem>
      <RevealItem as="dl" className="mt-5 grid grid-cols-[auto_minmax(0,1fr)] gap-x-5 gap-y-2 text-[15px]">
        <dt className="text-slate">Technologies</dt>
        <dd className="font-medium text-navy">{p.stack.join(', ')}</dd>
        <dt className="text-slate">Rôle</dt>
        <dd className="font-medium text-navy">{p.role}</dd>
      </RevealItem>
      {p.link && (
        <RevealItem>
          <a
            href={p.link.href}
            target="_blank"
            rel="noreferrer"
            className="group mt-6 inline-flex items-center gap-2 font-semibold text-royal transition-colors hover:text-navy"
          >
            <Github className="h-4 w-4 transition-transform duration-300 group-hover:-rotate-12" />
            {p.link.label}
          </a>
        </RevealItem>
      )}
    </RevealGroup>
  )
}

export default function Projects() {
  const [first, ...rest] = PROJECTS
  return (
    <section id="realisations" className="bg-ice pb-[calc(6vw+6rem)] pt-24 md:pt-32">
      <div className="mx-auto max-w-[1240px] px-5 md:px-8">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SplitHeading className="max-w-[640px] text-[36px] font-extrabold text-navy md:text-[46px]">Des projets livrés, pensés pour durer.</SplitHeading>
          <Reveal delay={0.3}>
            <a
              href={SOCIALS.portfolio}
              target="_blank"
              rel="noreferrer"
              className="font-semibold text-royal underline decoration-2 underline-offset-[6px] transition-colors hover:text-navy"
            >
              Voir le portfolio complet
            </a>
          </Reveal>
        </div>

        <article className="mt-14 grid items-center gap-10 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] lg:gap-14">
          <Shot src={first.image} alt={`Page d'accueil du site ${first.title}`} />
          <Meta p={first} />
        </article>

        <div className="mt-20 grid gap-14 md:grid-cols-2 md:gap-10">
          {rest.map((p) => (
            <article key={p.title}>
              <Shot src={p.image} alt={`Page d'accueil du site ${p.title}`} />
              <div className="mt-8">
                <Meta p={p} />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
