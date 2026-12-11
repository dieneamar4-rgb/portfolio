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
    id: 'ecommerce',
    title: 'ShopFlow',
    description: {
      fr: 'Plateforme e-commerce complète avec panier, paiement et back-office.',
      en: 'Full e-commerce platform with cart, checkout and admin dashboard.',
    },
    details: {
      fr: "Application e-commerce full stack : catalogue avec recherche et filtres, panier persistant, paiement Stripe, gestion des commandes et tableau de bord administrateur. API REST sécurisée par JWT, conteneurisée avec Docker et déployée derrière Nginx.",
      en: 'Full stack e-commerce app: searchable catalog with filters, persistent cart, Stripe checkout, order management and admin dashboard. JWT-secured REST API, containerised with Docker and served behind Nginx.',
    },
    stack: ['React', 'TypeScript', 'Node.js', 'PostgreSQL', 'Docker'],
    image: '',
    github: 'https://github.com/ton-pseudo/shopflow',
    demo: 'https://shopflow.example.com',
    featured: true,
  },
  {
    id: 'taskboard',
    title: 'TaskBoard',
    description: {
      fr: 'Gestionnaire de tâches collaboratif en temps réel façon Kanban.',
      en: 'Real-time collaborative Kanban-style task manager.',
    },
    details: {
      fr: 'Tableaux Kanban partagés avec glisser-déposer, mises à jour en temps réel via WebSockets, rôles et permissions, notifications. Tests unitaires et pipeline CI GitHub Actions.',
      en: 'Shared Kanban boards with drag & drop, real-time updates over WebSockets, roles and permissions, notifications. Unit tests and GitHub Actions CI pipeline.',
    },
    stack: ['React', 'Express', 'MongoDB', 'CI/CD'],
    image: '',
    github: 'https://github.com/ton-pseudo/taskboard',
    demo: 'https://taskboard.example.com',
  },
  {
    id: 'school',
    title: 'EduManager',
    description: {
      fr: "Application de gestion scolaire : élèves, notes, emplois du temps.",
      en: 'School management app: students, grades and timetables.',
    },
    details: {
      fr: "Projet de fin d'études : gestion des élèves, des enseignants, des notes et des emplois du temps, avec génération de bulletins PDF et authentification multi-rôles.",
      en: 'Final-year project: management of students, teachers, grades and timetables, with PDF report cards and multi-role authentication.',
    },
    stack: ['Laravel', 'PHP', 'MySQL', 'Tailwind CSS'],
    image: '',
    github: 'https://github.com/ton-pseudo/edumanager',
  },
  {
    id: 'api',
    title: 'Inventory API',
    description: {
      fr: 'API REST de gestion de stock documentée avec Swagger.',
      en: 'Inventory management REST API documented with Swagger.',
    },
    details: {
      fr: 'API Spring Boot avec Spring Security, validation, pagination, documentation OpenAPI/Swagger et tests d’intégration. Base PostgreSQL migrée avec Flyway.',
      en: 'Spring Boot API with Spring Security, validation, pagination, OpenAPI/Swagger docs and integration tests. PostgreSQL database migrated with Flyway.',
    },
    stack: ['Java', 'Spring Boot', 'PostgreSQL', 'Docker'],
    image: '',
    github: 'https://github.com/ton-pseudo/inventory-api',
  },
  {
    id: 'infra',
    title: 'HomeLab Deploy',
    description: {
      fr: 'Infrastructure auto-hébergée : reverse proxy, monitoring, déploiement continu.',
      en: 'Self-hosted infrastructure: reverse proxy, monitoring, continuous deployment.',
    },
    details: {
      fr: 'Serveur Linux administré : Docker Compose, Nginx en reverse proxy avec HTTPS Let’s Encrypt, monitoring Grafana/Prometheus, sauvegardes automatisées et déploiement continu par webhook.',
      en: 'Administered Linux server: Docker Compose, Nginx reverse proxy with Let’s Encrypt HTTPS, Grafana/Prometheus monitoring, automated backups and webhook-based continuous deployment.',
    },
    stack: ['Linux', 'Docker', 'Nginx', 'Bash', 'CI/CD'],
    image: '',
    github: 'https://github.com/ton-pseudo/homelab',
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
    github: 'https://github.com/ton-pseudo/portfolio',
    demo: 'https://ton-domaine.vercel.app',
  },
]
