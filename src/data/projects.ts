import type { Localized } from './types'

export type Project = {
  id: string
  title: string
  description: Localized
  /** Texte plus long affiché dans la modale de détail. */
  details: Localized
  stack: string[]
  /** Chemin d'une image dans /public (ex. /projects/shop.jpg). Vide = visuel généré automatiquement. */
  image: string
  github?: string
  demo?: string
  featured?: boolean
}

/**
 * ✏️ Tes projets. Ajoute-en, retire-en, réordonne-les.
 * Les filtres de la section Projets sont générés automatiquement à partir des `stack`.
 */
export const projects: Project[] = [
  {
    id: 'salmakoor',
    title: 'Salmakoor',
    description: {
      fr: 'Boutique en ligne d’une parapharmacie à Mbour / Saly, avec back-office.',
      en: 'Online store for a parapharmacy in Mbour / Saly, with an admin back office.',
    },
    details: {
      fr: 'Catalogue avec recherche et filtres, panier persistant, commande avec choix du moyen de paiement (Wave, Orange Money, à la livraison). Le back-office gère les produits, les commandes et les lots : les produits périmés ne sont jamais vendus, les lots qui expirent en premier partent en premier et une alerte signale les péremptions proches. Base PostgreSQL avec Prisma, déploiement sur Cloudflare Workers.',
      en: 'Catalog with search and filters, persistent cart, checkout with a choice of payment method (Wave, Orange Money, cash on delivery). The back office handles products, orders and batches: expired items are never sold, batches expiring first ship first, and an alert flags upcoming expiry dates. PostgreSQL database with Prisma, deployed on Cloudflare Workers.',
    },
    stack: ['Next.js', 'React', 'TypeScript', 'PostgreSQL', 'Prisma', 'Tailwind CSS'],
    image: '/projects/salmakoor.webp',
    demo: 'https://salmakoor.salmakoor.workers.dev',
    featured: true,
  },
  {
    id: 'caisseflash',
    title: 'CaisseFlash',
    description: {
      fr: 'Application de caisse pour commerces et fast-foods, utilisable hors ligne.',
      en: 'Point-of-sale app for shops and fast-food outlets that works offline.',
    },
    details: {
      fr: 'PWA pensée pour le téléphone : les ventes sont enregistrées sur l’appareil (IndexedDB), puis synchronisées avec Supabase au retour de la connexion. Gestion du stock, tableau de bord des ventes, export CSV, impression de tickets sur imprimante thermique Bluetooth et abonnements. Les données de chaque commerçant sont isolées par Row Level Security.',
      en: 'Mobile-first PWA: sales are saved on the device (IndexedDB), then synced to Supabase once back online. Stock management, sales dashboard, CSV export, receipt printing on Bluetooth thermal printers and subscriptions. Each merchant’s data is isolated with Row Level Security.',
    },
    stack: ['Next.js', 'React', 'TypeScript', 'Supabase', 'PWA', 'Tailwind CSS'],
    image: '/projects/caisseflash.webp',
    demo: 'https://caisseflash.vercel.app',
    featured: true,
  },
  {
    id: 'plateforme-satic',
    title: 'Plateforme UFR SATIC',
    description: {
      fr: 'Site institutionnel et intranet de l’UFR SATIC (Université Alioune Diop de Bambey).',
      en: 'Institutional website and intranet for UFR SATIC (Alioune Diop University of Bambey).',
    },
    details: {
      fr: 'Projet de mémoire réalisé en binôme. Le site public présente les départements, les formations, les actualités et les annonces, avec un assistant IA (Groq) pour répondre aux visiteurs. L’intranet propose quatre espaces selon le rôle : les étudiants consultent cours et emplois du temps et suivent leurs demandes administratives, les enseignants déposent leurs cours par classe, le personnel administratif traite les demandes et publie les contenus, l’administrateur gère les comptes, les classes et les matières, avec import des étudiants par CSV.',
      en: 'Final-year thesis project built in a team of two. The public site presents departments, programmes, news and announcements, with an AI assistant (Groq) to answer visitors. The intranet offers four role-based areas: students access courses and timetables and track their administrative requests, teachers upload course material per class, administrative staff process requests and publish content, and the administrator manages accounts, classes and subjects, with CSV student import.',
    },
    stack: ['Laravel', 'PHP', 'MySQL', 'Tailwind CSS'],
    image: '/projects/plateforme-satic.webp',
    featured: true,
  },
  {
    id: 'the-fork',
    title: 'The Fork',
    description: {
      fr: 'Site vitrine d’un restaurant gastronomique avec réservation de table en ligne.',
      en: 'Showcase website for a fine-dining restaurant with online table booking.',
    },
    details: {
      fr: 'Le site présente le restaurant, son menu filtrable par catégorie et une galerie photo avec visionneuse. La réservation se fait en trois étapes dans une fenêtre modale : choix du créneau, coordonnées, puis confirmation avec une référence. Une API REST Express revalide chaque demande côté serveur, enregistre la réservation et peut prévenir le gérant par email (Nodemailer).',
      en: 'The site presents the restaurant, its menu filterable by category and a photo gallery with a lightbox. Booking takes three steps in a modal: choosing a slot, entering contact details, then a confirmation with a reference. An Express REST API revalidates every request on the server, saves the booking and can notify the manager by email (Nodemailer).',
    },
    stack: ['Node.js', 'Express', 'JavaScript', 'Tailwind CSS'],
    image: '/projects/the-fork.webp',
  },
  {
    id: 'gestion-chambres',
    title: 'Gestion des chambres du campus',
    description: {
      fr: 'Application de bureau JavaFX pour attribuer les chambres d’un campus universitaire.',
      en: 'JavaFX desktop app for assigning rooms on a university campus.',
    },
    details: {
      fr: 'Projet universitaire réalisé en groupe de quatre. L’application propose trois espaces selon le rôle : l’administrateur gère les bâtiments, les chambres, les étudiants et les comptes, et suit les statistiques d’occupation ; le chef de bâtiment gère les chambres de son bâtiment et y affecte les étudiants ; l’étudiant consulte son profil et sa chambre. Les données sont stockées dans une base MySQL via JDBC.',
      en: 'University project built in a team of four. The app offers three role-based areas: the administrator manages buildings, rooms, students and accounts, and tracks occupancy statistics; the building manager handles the rooms in their building and assigns students to them; students view their profile and their room. Data is stored in a MySQL database through JDBC.',
    },
    stack: ['Java', 'JavaFX', 'MySQL', 'Maven'],
    image: '/projects/gestion-chambres.webp',
    github: 'https://github.com/serignemoussanawel/projetjav',
  },
  {
    id: 'portfolio',
    title: 'Portfolio 3D',
    description: {
      fr: 'Ce portfolio : React Three Fiber, GSAP et Tailwind.',
      en: 'This portfolio: React Three Fiber, GSAP and Tailwind.',
    },
    details: {
      fr: 'Portfolio interactif avec scènes 3D (React Three Fiber), animations au scroll (GSAP ScrollTrigger), défilement fluide (Lenis), bilingue FR/EN et optimisé pour mobile et accessibilité.',
      en: 'Interactive portfolio with 3D scenes (React Three Fiber), scroll animations (GSAP ScrollTrigger), smooth scrolling (Lenis), bilingual FR/EN and optimised for mobile and accessibility.',
    },
    stack: ['React', 'TypeScript', 'Tailwind CSS'],
    image: '/projects/portfolio.webp',
    github: 'https://github.com/dieneamar4-rgb/portfolio',
  },
]
