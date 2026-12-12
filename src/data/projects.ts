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
    image: '',
    github: 'https://github.com/dieneamar4-rgb/portfolio',
  },
]
