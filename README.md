# Dricx Studio – site vitrine

Site React + Vite + Tailwind CSS (v4) + Framer Motion.

## Lancer le projet

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # version de production dans dist/
```

## Modifier le contenu

Tout le contenu est dans **`src/data/constants.js`** :

- `CONTACT` : numéros WhatsApp / téléphone, e-mail, ville
- `SERVICES`, `PROJECTS`, `PROCESS` : textes des sections
- `PRICING` : **prix des formules à personnaliser**
- `SKILLS`, `SOCIALS` : compétences et liens (LinkedIn, GitHub, CV)

Images : `src/assets/` (logo, photo, captures des projets dans `src/assets/projects/`).
Couleurs du logo : `src/index.css` (bloc `@theme`).

## Animations

- Réglages communs (courbes, durées, cascades) : **`src/lib/motion.js`** — modifier ici change le rythme de tout le site.
- Briques réutilisables dans `src/components/motion/` :
  - `SmoothScroll` : défilement inertiel (Lenis) à la molette, scroll natif sur tactile.
  - `SplitHeading` : titre révélé mot à mot.
  - `Reveal`, `RevealGroup`, `RevealItem` : apparition au scroll, seule ou en cascade.
  - `ParallaxImage` : image dévoilée par un masque en biais puis légère parallaxe.
  - `CountUp` : chiffre qui compte jusqu'à sa valeur.
  - `Magnetic` : bouton attiré par la souris (`max` = déplacement en px).
  - `ScrollProgress` : barre de progression de lecture en haut de l'écran.
- `src/lib/useTilt.js` : inclinaison 3D + reflet sous la souris (cartes Tarifs).
- La navbar se cache quand on descend et revient quand on remonte (`Navbar.jsx`).
- Effets qui suivent la souris : seulement avec une souris (`useMouseMotion`), jamais au doigt.
- Parallaxe et effets liés au scroll : uniquement sur grand écran avec souris (`useRichMotion`).
- Si le visiteur a activé « réduire les animations », le contenu s'affiche directement.

## Structure

```
src/
  components/   Navbar, Hero, Services, Projects, Process, Pricing, About, Contact, Footer…
  data/         constants.js (toutes les données)
  assets/       logo, photo, captures
```

## Mise en ligne

`npm run build` puis déposer le dossier `dist/` sur Vercel, Netlify ou Firebase Hosting.
