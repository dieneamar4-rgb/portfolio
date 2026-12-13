# CLAUDE.md — Portfolio 3D

Portfolio personnel d'un **développeur full stack** (diplômé en Développement et Administration d'Applications). Site one-page bilingue FR/EN avec une forte identité 3D.

## Stack
- Vite 8 + React 19 + TypeScript (strict) — `npm run dev` / `npm run build` (= `tsc -b && vite build`)
- Tailwind CSS **v4** via `@tailwindcss/vite` — pas de `tailwind.config` : thème dans `@theme` de `src/index.css`
- React Three Fiber 9 + drei 10 + @react-three/postprocessing 3 (three 0.187)
- GSAP 3 + ScrollTrigger (enregistré dans `src/lib/gsap.ts` — toujours importer depuis là) ; Lenis synchronisé avec le ticker GSAP (`src/hooks/useSmoothScroll.ts`)
- EmailJS ou Formspree via variables `VITE_*` (`.env.example`, `src/lib/contact.ts`)
- Déploiement : Vercel (`vercel.json`)

## Organisation
- `src/data/*` : **tout le contenu éditable** (profil, compétences, projets, parcours). Textes traduits = type `Localized { fr, en }`. Ne jamais coder de contenu personnel en dur dans les composants.
- `src/i18n/` : textes d'UI (`translations.ts`, FR et EN doivent avoir la même forme) + `useLang()` → `{ t, l, lang, toggle }` ; `l(localized)` choisit la langue.
- `src/components/three/` : scènes 3D, exportées en `default` pour `React.lazy`. Ne pas les importer statiquement (three doit rester hors du bundle principal).
- `src/components/sections/` : une section par fichier, `<section id aria-labelledby>` + `SectionHeading`.
- `src/hooks/` : `useReveal(ref)` anime les éléments `[data-reveal]` (stagger auto entre frères) ; `useIsMobile`, `useReducedMotion`, `useHasFinePointer`, `useInView`.

## Conventions
- Composants fonctionnels nommés (export nommé), sauf scènes 3D (default). Commentaires en français.
- Scroll programmatique : `scrollToId(id)` (gère Lenis) ; blocage du scroll : `setScrollLocked()`.
- Animations GSAP dans `useLayoutEffect` + `gsap.context(…, scope)` et `ctx.revert()` au nettoyage.
- Toujours respecter `prefers-reduced-motion` et alléger sur mobile (`isMobile`) : pas de postprocessing, moins de particules, pas d'OrbitControls (bloque le scroll tactile).
- Les canvas utilisent `frameloop={active ? 'always' : 'never'}` piloté par `useInView` pour ne pas tourner hors écran.
- Labels 3D : sprites à texture canvas (pas de drei `<Html>`, qui générait des erreurs au démontage avec React 19).
- Une fois montée, une scène lazy reste montée (on la met en pause, on ne la démonte pas).
- Vérifier `npm run build` sans erreur avant chaque commit.

## Direction artistique
- Thème sombre : fond `#07070d`, surfaces `#0f0f1a` / `#161626`, bordures `white/8%`.
- Primaire **violet `#7C3AED`** (clair `#A78BFA`), accent **cyan `#22D3EE`**, dégradé violet→cyan (`text-gradient`).
- Polices : **Space Grotesk** (titres, `font-display`), **Inter** (texte), **JetBrains Mono** (touches code : kickers, chips, terminal).
- Ambiance tech : grilles (`bg-grid`), halos flous, lueurs néon discrètes (box-shadow colorées), terminal, `<Prénom />`, numérotation `01.` des sections.
- Utilitaires maison (`@utility` dans `index.css`) : `container-x`, `glass`, `btn-primary`, `btn-ghost`, `chip`, `text-gradient`, `bg-grid`.
- Couleurs par catégorie de compétences définies dans `src/data/skills.ts`.

## À compléter par le propriétaire
Déjà renseignés : nom (Amar Diéne), localisation (Mbour / Saly, Sénégal), email, photo (`public/avatar.jpg`), université (diplôme 2026), bac (2022), entreprise de stage, projets (Salmakoor, CaisseFlash, Plateforme UFR SATIC, Gestion des chambres du campus). Site en ligne : https://amar-diene.vercel.app (projet Vercel `amar-diene`, déploiement par `npx vercel --prod`). Reste à fournir : lien LinkedIn (`profile.ts`), dates et missions du stage (`experience.ts`), chiffres clés (`stats`), CV dans `public/`.
