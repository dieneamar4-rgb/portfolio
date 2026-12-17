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
    fr: "Développeur fullstack, je conçois et développe des applications web de bout en bout : interface, API, base de données et mise en production. Passionné par l'intelligence artificielle, je m'intéresse particulièrement à son intégration dans des produits concrets : assistants conversationnels, recherche intelligente, automatisation. Mon objectif : créer des outils utiles, performants et agréables à utiliser.",
    en: 'As a full stack developer, I design and build web applications end to end: interface, API, database and production deployment. Passionate about artificial intelligence, I am particularly interested in integrating it into real products: conversational assistants, intelligent search, automation. My goal: creating tools that are useful, fast and enjoyable to use.',
  } satisfies Localized,
  /** Photo de profil : place ton image dans /public (ex. /avatar.jpg). Laisse vide pour afficher tes initiales. */
  avatar: '/avatar.jpg',
  email: 'dieneamar4@gmail.com',
  /** Numéro WhatsApp au format international. Laisse vide pour masquer le lien. */
  whatsapp: '+221 77 412 01 36',
  github: 'https://github.com/dieneamar4-rgb',
  /** Laisse vide pour masquer l'icône. */
  linkedin: '',
  /** Lien vers ton CV dans /public (ex. /cv.pdf). Laisse vide pour masquer le bouton. */
  cv: '',
  /** Chiffres clés de la section À propos, ex. { value: 3, suffix: '+', label: { fr: 'Projets', en: 'Projects' } }. Vide = bloc masqué. */
  stats: [] as { value: number; suffix: string; label: Localized }[],
}

/** Lien de discussion WhatsApp (chiffres uniquement, exigé par wa.me). */
export const whatsappUrl = profile.whatsapp && `https://wa.me/${profile.whatsapp.replace(/\D/g, '')}`

export const fullName = `${profile.firstName} ${profile.lastName}`
