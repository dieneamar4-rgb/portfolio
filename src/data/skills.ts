import type { Localized } from './types'

export type SkillCategory = {
  id: 'front' | 'back' | 'db' | 'devops' | 'tools'
  label: Localized
  /** Couleur d'accent de la catégorie (utilisée aussi dans la sphère 3D). */
  color: string
  skills: string[]
}

/** ✏️ Ajoute / retire tes technologies ici. */
export const skillCategories: SkillCategory[] = [
  {
    id: 'front',
    label: { fr: 'Front-end', en: 'Front-end' },
    color: '#22D3EE',
    skills: ['React', 'TypeScript', 'JavaScript', 'HTML5', 'CSS3', 'Tailwind CSS'],
  },
  {
    id: 'back',
    label: { fr: 'Back-end', en: 'Back-end' },
    color: '#A78BFA',
    skills: ['Node.js', 'Express', 'PHP', 'Laravel', 'Java', 'Spring Boot'],
  },
  {
    id: 'db',
    label: { fr: 'Bases de données', en: 'Databases' },
    color: '#34D399',
    skills: ['MySQL', 'PostgreSQL', 'MongoDB', 'Redis', 'Oracle'],
  },
  {
    id: 'devops',
    label: { fr: 'DevOps / Admin', en: 'DevOps / Admin' },
    color: '#F472B6',
    skills: ['Linux', 'Docker', 'Windows Server', 'Git', 'CI/CD', 'Nginx', 'Bash'],
  },
  {
    id: 'tools',
    label: { fr: 'Outils', en: 'Tools' },
    color: '#FBBF24',
    skills: ['VS Code', 'Postman', 'Figma', 'Jira', 'UML'],
  },
]

export const allSkills = skillCategories.flatMap((c) => c.skills.map((name) => ({ name, color: c.color })))
