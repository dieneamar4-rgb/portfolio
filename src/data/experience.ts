import type { Localized } from './types'

export type TimelineItem = {
  period: string
  type: 'education' | 'work'
  title: Localized
  place: string
  description: Localized
}

/** ✏️ Ton parcours, du plus récent au plus ancien. */
export const timeline: TimelineItem[] = [
  {
    period: '2025 — Aujourd’hui',
    type: 'work',
    title: { fr: 'Développeur Full Stack Freelance', en: 'Freelance Full Stack Developer' },
    place: 'Indépendant',
    description: {
      fr: 'Conception et déploiement d’applications web sur mesure pour des PME : sites vitrines, outils internes, API.',
      en: 'Design and deployment of custom web applications for SMBs: websites, internal tools, APIs.',
    },
  },
  {
    period: '2025',
    type: 'education',
    title: {
      fr: "Diplôme en Développement et Administration d'Applications",
      en: 'Degree in Application Development & Administration',
    },
    place: '[Nom de l’école]',
    description: {
      fr: 'Développement web et logiciel, bases de données, administration systèmes et réseaux, gestion de projet.',
      en: 'Web & software development, databases, systems & network administration, project management.',
    },
  },
  {
    period: '2024',
    type: 'work',
    title: { fr: 'Stage — Développeur Web', en: 'Internship — Web Developer' },
    place: '[Entreprise]',
    description: {
      fr: 'Développement de fonctionnalités sur une application Laravel/Vue, écriture de tests et mise en place d’un pipeline CI.',
      en: 'Built features on a Laravel/Vue application, wrote tests and set up a CI pipeline.',
    },
  },
  {
    period: '2022',
    type: 'education',
    title: { fr: 'Baccalauréat', en: 'High School Diploma' },
    place: '[Lycée]',
    description: {
      fr: 'Premiers pas en programmation et découverte du développement web.',
      en: 'First steps in programming and discovery of web development.',
    },
  },
]
