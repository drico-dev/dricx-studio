// ============================================================
//  DRICX STUDIO – toutes les données du site sont ici.
//  Modifie ce fichier pour changer textes, prix, contacts, projets.
// ============================================================

import luluImg from '../assets/projects/lulu-restaurant.webp'
import foretImg from '../assets/projects/agence-forestiere.webp'
import freelanceImg from '../assets/projects/site-freelance.webp'
import photo from '../assets/ange-cedric.webp'

export const BRAND = {
  name: 'Dricx Studio',
  tagline: 'Développer, innover, transformer',
  founder: "Ange-Cédric N'Goran",
  photo,
}

export const CONTACT = {
  // Numéro WhatsApp au format international, sans + ni espaces
  whatsapp: '2250798852724',
  whatsappDisplay: '+225 07 98 85 27 24',
  // Numéro pour les appels
  phone: '+2250140586440',
  phoneDisplay: '+225 01 40 58 64 40',
  email: 'angecedric766@gmail.com',
  city: "Abidjan, Côte d'Ivoire",
  responseTime: 'Réponse sous 24 h avec une première estimation',
}

export const SOCIALS = {
  github: 'https://github.com/drico-dev',
  linkedin: 'https://www.linkedin.com/in/ange-cedric-n-goran-374236404',
  portfolio: 'https://portfolio-8d239.web.app',
  cv: 'https://portfolio-8d239.web.app/assets/documents/CV%20ange-cedric.pdf',
}

export const whatsappLink = (message = 'Bonjour Dricx Studio, je souhaite discuter d\'un projet.') =>
  `https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(message)}`

export const NAV_LINKS = [
  { label: 'Services', href: '#services' },
  { label: 'Réalisations', href: '#realisations' },
  { label: 'Méthode', href: '#methode' },
  { label: 'Tarifs', href: '#tarifs' },
  { label: 'À propos', href: '#a-propos' },
]

// Chiffres repris du portfolio
export const STATS = [
  { value: '4+', label: 'projets livrés' },
  { value: '5+', label: 'clients accompa\u00ADgnés' }, // \u00AD : césure invisible, utilisée seulement sur très petit écran
  { value: '24 h', label: 'pour une première réponse' },
]

export const SERVICES = [
  {
    icon: 'Store',
    title: 'Sites vitrines',
    text: "Des sites modernes, rapides et adaptés au mobile pour présenter votre activité et transformer les visiteurs en clients.",
    examples: ['Restaurants et maquis', 'Salons et instituts', 'Hôtels et résidences', 'PME et associations'],
  },
  {
    icon: 'ShoppingBag',
    title: 'Sites e-commerce',
    text: 'Une boutique en ligne pour présenter vos produits, recevoir des commandes et les suivre simplement.',
    examples: ['Catalogue produits', 'Panier et commandes', 'Commande sur WhatsApp'],
  },
  {
    icon: 'LayoutDashboard',
    title: 'Applications web sur mesure',
    text: 'Outils métier, tableaux de bord et systèmes de gestion en temps réel, adaptés à votre façon de travailler.',
    examples: ['Gestion des commandes', 'Réservations', 'Tableaux de bord'],
  },
  {
    icon: 'Smartphone',
    title: 'Applications mobiles',
    text: "Des applications fluides et cohérentes, pensées pour l'usage réel de vos clients ou de votre équipe.",
    examples: ['React Native', 'Android et iOS', 'Applications hybrides'],
  },
  {
    icon: 'PenTool',
    title: 'Logo et identité visuelle',
    text: 'Un logo et des éléments de marque cohérents avec le positionnement de votre entreprise.',
    examples: ['Logo', 'Couleurs et typographies', 'Déclinaisons réseaux sociaux'],
  },
  {
    icon: 'Wrench',
    title: 'Maintenance et évolutions',
    text: 'Suivi, corrections et nouvelles fonctionnalités après la mise en ligne, pour que votre site reste à jour.',
    examples: ['Mises à jour', 'Corrections', 'Nouvelles fonctionnalités'],
  },
]

// Projets publics repris du portfolio
export const PROJECTS = [
  {
    title: 'LULU Restaurant',
    type: 'Site vitrine',
    image: luluImg,
    text: 'Site vitrine haut de gamme pour un restaurant de cuisine contemporaine : menu filtrable par catégorie, galerie, réservation en ligne et bouton WhatsApp direct.',
    stack: ['React', 'Tailwind CSS', 'DaisyUI', 'JavaScript'],
    role: 'Design et développement',
    link: null,
  },
  {
    title: 'Agence forestière',
    type: 'Site vitrine',
    image: foretImg,
    text: 'Site de présentation pour une agence forestière, avec un design éco-responsable et une navigation intuitive.',
    stack: ['React', 'Tailwind CSS', 'Vite', 'JavaScript'],
    role: 'Design et développement',
    link: { label: 'Voir le code', href: 'https://github.com/drico-dev/projet-site-f-ret' },
  },
  {
    title: 'Site pour une activité freelance',
    type: 'Site vitrine',
    image: freelanceImg,
    text: 'Site premium pour présenter une offre de développement web : formules tarifaires, processus en 4 étapes, réalisations et contact via WhatsApp.',
    stack: ['React', 'Tailwind CSS', 'Vite', 'JavaScript'],
    role: 'Design et développement',
    link: { label: 'Voir le code', href: 'https://github.com/drico-dev/Site-vitrine-Drico-dev' },
  },
]

export const PROCESS = [
  { title: 'On échange', text: "Sur WhatsApp ou en rendez-vous, vous me parlez de votre activité, de vos clients et de ce que le site doit vous apporter." },
  { title: 'Je vous propose', text: 'Vous recevez la structure du projet, le prix et le délai. On démarre quand tout est clair pour vous.' },
  { title: 'Je conçois et je développe', text: "Vous suivez l'avancement et vous validez chaque étape avant la mise en ligne." },
  { title: 'Mise en ligne et suivi', text: 'Votre site est en ligne, je vous montre comment l\'utiliser et je reste disponible pour les évolutions.' },
]

// ⚠️ PRIX À PERSONNALISER : ces formules sont des propositions de départ.
export const PRICING = [
  {
    name: 'Essentiel',
    price: '150 000',
    currency: 'FCFA',
    for: 'Pour être visible rapidement',
    features: [
      'Site une page, adapté au mobile',
      'Présentation, services, galerie photos',
      'Bouton WhatsApp et appel direct',
      'Plan Google Maps',
      'Livraison en 7 jours',
    ],
    highlight: false,
  },
  {
    name: 'Pro',
    price: '300 000',
    currency: 'FCFA',
    for: 'Pour attirer et convertir plus de clients',
    features: [
      "Jusqu'à 5 pages",
      'Menu, catalogue ou liste de prestations',
      'Formulaire de contact vers WhatsApp',
      'Référencement Google de base',
      'Nom de domaine et hébergement la 1re année',
      'Livraison en 14 jours',
    ],
    highlight: true,
  },
  {
    name: 'Premium',
    price: 'Sur devis',
    currency: '',
    for: 'Pour vendre en ligne ou automatiser',
    features: [
      'Site e-commerce ou application web',
      'Application mobile',
      'Espace d\'administration',
      'Fonctionnalités sur mesure',
      'Accompagnement après la mise en ligne',
    ],
    highlight: false,
  },
]

export const PRICING_NOTE = 'Paiement en deux fois : 50 % au démarrage, 50 % à la livraison. Logo et maintenance proposés en option.'

// Compétences reprises du portfolio
export const SKILLS = [
  { group: 'Frontend', items: ['React.js', 'JavaScript', 'Tailwind CSS', 'Motion'] },
  { group: 'Backend', items: ['Node.js', 'Express', 'API REST', 'Socket.io'] },
  { group: 'Données', items: ['PostgreSQL', 'Supabase', 'Firebase'] },
  { group: 'Mobile', items: ['React Native', 'Applications hybrides'] },
  { group: 'Design', items: ['Figma', 'UI design', 'Identité visuelle'] },
]

export const PROJECT_TYPES = ['Site vitrine', 'Site e-commerce', 'Application web', 'Application mobile', 'Logo / identité visuelle', 'Autre']
