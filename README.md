# Portfolio 3D — Développeur Full Stack

Portfolio personnel en **React + TypeScript**, avec scènes **3D animées** (React Three Fiber), animations au scroll (GSAP), défilement fluide (Lenis), bilingue **FR/EN**.

## 🚀 Démarrage

Prérequis : **Node.js 20+**.

```bash
npm install
npm run dev        # http://localhost:5173
```

| Commande            | Rôle                                         |
| ------------------- | -------------------------------------------- |
| `npm run dev`       | Serveur de développement avec rechargement   |
| `npm run build`     | Vérification TypeScript + build de production dans `dist/` |
| `npm run preview`   | Prévisualise le build de production          |
| `npm run typecheck` | Vérification TypeScript seule                |

## ✏️ Modifier le contenu

Tout le contenu personnel est dans **`src/data/`**. Les textes sont au format `{ fr: '…', en: '…' }`.

| Fichier                   | Contenu                                                              |
| ------------------------- | -------------------------------------------------------------------- |
| `src/data/profile.ts`     | Nom, titre, bio, localisation, liens, email, avatar, CV, chiffres clés |
| `src/data/skills.ts`      | Catégories de compétences (alimente aussi la sphère 3D)              |
| `src/data/projects.ts`    | Projets : titre, descriptions, stack, image, liens GitHub / démo     |
| `src/data/experience.ts`  | Timeline du parcours (formation / expérience)                        |
| `src/i18n/translations.ts`| Textes de l'interface (menu, boutons, formulaire…)                   |

- **Photo** : place `avatar.jpg` dans `public/` puis `avatar: '/avatar.jpg'` dans `profile.ts` (sinon tes initiales s'affichent).
- **CV** : place `cv.pdf` dans `public/` puis `cv: '/cv.pdf'` (le bouton apparaît automatiquement).
- **Captures de projets** : place-les dans `public/projects/` et renseigne `image: '/projects/mon-projet.jpg'` (format conseillé 16:10, WebP/JPG < 200 Ko). Sans image, un visuel « code » est généré.
- **Filtres de projets** : générés automatiquement à partir des `stack`.
- **SEO** : mets à jour `<title>`, la description, les balises Open Graph et l'URL canonique dans `index.html`. Remplace `public/og-image.svg` par un **PNG 1200×630** pour une compatibilité maximale (LinkedIn, X…).
- **Couleurs / polices** : variables du bloc `@theme` dans `src/index.css`.

## ✉️ Formulaire de contact

Copie `.env.example` en `.env.local` et choisis un fournisseur :

**EmailJS** — crée un service et un template sur [emailjs.com](https://www.emailjs.com). Variables disponibles dans le template : `{{from_name}}`, `{{from_email}}`, `{{reply_to}}`, `{{message}}`.

```env
VITE_CONTACT_PROVIDER=emailjs
VITE_EMAILJS_SERVICE_ID=service_xxx
VITE_EMAILJS_TEMPLATE_ID=template_xxx
VITE_EMAILJS_PUBLIC_KEY=xxxxxxxx
```

**Formspree** — crée un formulaire sur [formspree.io](https://formspree.io) :

```env
VITE_CONTACT_PROVIDER=formspree
VITE_FORMSPREE_ID=xyzabcd
```

Sans configuration, le formulaire affiche un message invitant à écrire directement par email. Un champ « honeypot » invisible filtre les bots simples.

## ☁️ Déploiement sur Vercel

1. Pousse le dépôt sur GitHub.
2. Sur [vercel.com](https://vercel.com) → **Add New Project** → importe le dépôt (Vercel détecte Vite ; `vercel.json` fixe build, sortie et cache).
3. Dans **Settings → Environment Variables**, ajoute les variables `VITE_…` du formulaire.
4. Déploie. Pense ensuite à mettre l'URL finale dans `index.html` (canonical + Open Graph).

En ligne de commande : `npm i -g vercel && vercel` (puis `vercel --prod`).

## 🧱 Stack

Vite · React 19 · TypeScript · Tailwind CSS v4 · React Three Fiber · drei · postprocessing · GSAP + ScrollTrigger · Lenis · EmailJS · lucide-react

## 📁 Structure

```
src/
├── data/            # ✏️ ton contenu
├── i18n/            # traductions + contexte de langue
├── hooks/           # media queries, Lenis, reveal au scroll, in-view
├── lib/             # gsap, envoi du formulaire
└── components/
    ├── three/       # scènes 3D (chargées en lazy)
    ├── layout/      # Navbar, Footer, Loader, Curseur
    ├── sections/    # Hero, About, Skills, Projects, Timeline, Contact
    └── ui/          # Terminal, Counter, TiltCard, SocialIcons…
```

## ♿ Performance & accessibilité

- Scènes 3D en `React.lazy` + `Suspense`, mises en pause hors écran ; la sphère n'est chargée qu'à l'approche de sa section.
- Mobile : moins de particules, pas de postprocessing, pixel ratio plafonné, pas de contrôle à la souris (le scroll tactile reste libre).
- `prefers-reduced-motion` : pas de Lenis, de machine à écrire ni de reveals ; la 3D est figée.
- HTML sémantique, lien d'évitement, `aria-*`, focus visible, modale `<dialog>` native, fallback si WebGL est indisponible.
