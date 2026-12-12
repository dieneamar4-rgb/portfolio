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
  },
]
