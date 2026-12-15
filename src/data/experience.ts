import type { Localized } from './types'

export type TimelineItem = {
  /** Vide = aucune date affichée. */
  period?: string
  type: 'education' | 'work'
  title: Localized
  place: string
  description: Localized
}

/** ✏️ Ton parcours, du plus récent au plus ancien. */
export const timeline: TimelineItem[] = [
  {
    period: '2026',
    type: 'education',
    title: {
      fr: 'Certification — Design and Build Agentic Systems',
      en: 'Certification — Design and Build Agentic Systems',
    },
    place: 'OpenAI Academy',
    description: {
      fr: 'Conception et développement de systèmes d’IA agentiques.',
      en: 'Designing and building agentic AI systems.',
    },
  },
  {
    period: '2026',
    type: 'education',
    title: {
      fr: "Diplôme en Développement et Administration d'Applications",
      en: 'Degree in Application Development & Administration',
    },
    place: 'Université Alioune Diop de Bambey',
    description: {
      fr: 'Développement web et logiciel, bases de données, administration systèmes et réseaux, gestion de projet.',
      en: 'Web & software development, databases, systems & network administration, project management.',
    },
  },
  {
    // ✏️ Ajoute `period` et tes vraies missions
    type: 'work',
    title: { fr: 'Stage en entreprise', en: 'Internship' },
    place: 'MD Tech Solutions',
    description: {
      fr: 'Stage effectué au sein de MD Tech Solutions.',
      en: 'Internship at MD Tech Solutions.',
    },
  },
  {
    period: '2022',
    type: 'education',
    title: { fr: 'Baccalauréat — Sciences expérimentales', en: 'High School Diploma — Experimental Sciences' },
    place: 'Lycée Demba Diop',
    description: {
      fr: 'Formation scientifique : mathématiques, sciences physiques et sciences de la vie et de la Terre.',
      en: 'Science track: mathematics, physics, chemistry, life and earth sciences.',
    },
  },
]
