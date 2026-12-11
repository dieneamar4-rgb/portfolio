import type { Localized } from './types'

/**
 * Tes informations personnelles.
 * ✏️ Remplace les valeurs entre crochets / provisoires par les tiennes.
 */
export const profile = {
  firstName: 'Amar',
  lastName: 'Diéne',
  title: { fr: 'Développeur Full Stack', en: 'Full Stack Developer' } satisfies Localized,
  degree: {
    fr: "Diplômé en Développement et Administration d'Applications",
    en: 'Graduate in Application Development & Administration',
  } satisfies Localized,
  tagline: {
    fr: 'Je conçois, développe et déploie des applications web de bout en bout.',
    en: 'I design, build and ship web applications end to end.',
  } satisfies Localized,
  location: { fr: 'Mbour / Saly, Sénégal', en: 'Mbour / Saly, Senegal' } satisfies Localized,
  availability: {
    fr: 'Disponible en freelance, CDI et remote',
    en: 'Available for freelance, full-time & remote',
  } satisfies Localized,
  languages: { fr: 'Français, Anglais', en: 'French, English' } satisfies Localized,
  bio: {
    fr: "Développeur full stack passionné, je transforme des idées en applications web rapides, robustes et soignées. De l'interface React jusqu'au serveur Linux, j'aime maîtriser toute la chaîne : conception, code, base de données, déploiement et maintenance.",
    en: 'Passionate full stack developer, I turn ideas into fast, robust and polished web applications. From the React interface down to the Linux server, I enjoy owning the whole chain: design, code, database, deployment and maintenance.',
  } satisfies Localized,
  /** Photo de profil : place ton image dans /public (ex. /avatar.jpg). Laisse vide pour afficher tes initiales. */
  avatar: '/avatar.jpg',
  email: 'dieneamar4@gmail.com',
  github: 'https://github.com/ton-pseudo',
  linkedin: 'https://www.linkedin.com/in/ton-profil',
  /** Lien vers ton CV dans /public (ex. /cv.pdf). Laisse vide pour masquer le bouton. */
  cv: '',
  /** Chiffres clés de la section À propos. */
  stats: [
    { value: 3, suffix: '', label: { fr: "Années d'études", en: 'Years of study' } },
    { value: 12, suffix: '+', label: { fr: 'Projets réalisés', en: 'Projects built' } },
    { value: 20, suffix: '+', label: { fr: 'Technologies', en: 'Technologies' } },
  ] satisfies { value: number; suffix: string; label: Localized }[],
}

export const fullName = `${profile.firstName} ${profile.lastName}`
