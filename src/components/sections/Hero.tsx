import { lazy, Suspense, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { ArrowRight } from 'lucide-react'
import { useLang } from '../../i18n/LanguageContext'
import { profile } from '../../data/profile'
import { useIsMobile, useReducedMotion } from '../../hooks/useMediaQuery'
import { useInView } from '../../hooks/useInView'
import { scrollToId } from '../../hooks/useSmoothScroll'
import { gsap } from '../../lib/gsap'
import { WebGLBoundary } from '../ui/WebGLBoundary'

const HeroScene = lazy(() => import('../three/HeroScene'))

type Props = { onSceneReady: () => void; introReady: boolean }

/** Machine à écrire simple pour le titre. */
function useTypewriter(text: string, start: boolean, instant: boolean) {
  const [out, setOut] = useState(instant ? text : '')
  useEffect(() => {
    if (instant) return setOut(text)
    if (!start) return
    setOut('')
    let i = 0
    const id = setInterval(() => {
      i++
      setOut(text.slice(0, i))
      if (i >= text.length) clearInterval(id)
    }, 55)
    return () => clearInterval(id)
  }, [text, start, instant])
  return out
}

export function Hero({ onSceneReady, introReady }: Props) {
  const { t, l } = useLang()
  const isMobile = useIsMobile()
  const reduced = useReducedMotion()
  const section = useRef<HTMLElement>(null)
  const inView = useInView(section, '0px')
  const [typeStart, setTypeStart] = useState(false)
  const title = useTypewriter(l(profile.title), typeStart, reduced)

  // Lettres du nom qui montent une à une, puis le reste du contenu
  useLayoutEffect(() => {
    if (!introReady || !section.current) return
    if (reduced) return setTypeStart(true)
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power4.out' } })
      tl.from('[data-hero="hello"]', { y: 20, autoAlpha: 0, duration: 0.6 })
        .from('[data-letter]', { yPercent: 110, duration: 0.9, stagger: 0.035 }, '-=0.2')
        .add(() => setTypeStart(true), '-=0.4')
        .from('[data-hero="fade"]', { y: 24, autoAlpha: 0, duration: 0.8, stagger: 0.12 }, '-=0.3')
    }, section)
    return () => ctx.revert()
  }, [introReady, reduced])

  const name = `${profile.firstName} ${profile.lastName}`

  return (
    <section ref={section} id="top" aria-label={name} className="relative flex min-h-svh items-end overflow-hidden md:items-center">
      {/* Décor : grille + halos */}
      <div aria-hidden className="bg-grid absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]" />
      <div aria-hidden className="absolute -top-40 -left-40 size-[32rem] rounded-full bg-primary/20 blur-[120px]" />
      <div aria-hidden className="absolute -right-40 bottom-0 size-[28rem] rounded-full bg-accent/10 blur-[120px]" />

      {/* Scène 3D (lazy) */}
      <div className="absolute inset-0">
        <WebGLBoundary fallback={<FallbackReady onReady={onSceneReady} />}>
          <Suspense fallback={null}>
            <HeroScene isMobile={isMobile} reducedMotion={reduced} active={inView} onReady={onSceneReady} />
          </Suspense>
        </WebGLBoundary>
      </div>

      <div className="container-x pointer-events-none relative z-10 pt-24 pb-28 md:pb-16">
        <div className="max-w-2xl [&_a]:pointer-events-auto">
          <p data-hero="hello" className="mb-4 font-mono text-sm text-accent md:text-base">
            {'> '}
            {t.hero.hello}
          </p>
          <h1 className="font-display text-5xl leading-[1.05] font-bold text-white sm:text-6xl md:text-7xl lg:text-8xl">
            {name.split(' ').map((word, wi) => (
              <span key={wi} className="mr-[0.25em] inline-block overflow-hidden pb-[0.08em] align-bottom whitespace-nowrap">
                {word.split('').map((ch, ci) => (
                  <span key={ci} data-letter className={`inline-block ${wi === 1 ? 'text-gradient' : ''}`}>
                    {ch}
                  </span>
                ))}
              </span>
            ))}
          </h1>
          <p className="mt-5 h-9 font-mono text-xl text-white/90 md:text-2xl" aria-label={l(profile.title)}>
            <span aria-hidden>
              {title}
              <span className="ml-1 inline-block h-6 w-[3px] translate-y-1 animate-blink bg-accent" />
            </span>
          </p>
          <p data-hero="fade" className="mt-6 max-w-xl text-base leading-relaxed text-muted md:text-lg">
            {l(profile.tagline)}
          </p>
          <div data-hero="fade" className="mt-10 flex flex-wrap gap-4">
            <a href="#projects" onClick={(e) => (e.preventDefault(), scrollToId('projects'))} className="btn-primary">
              {t.hero.ctaProjects} <ArrowRight className="size-4" />
            </a>
            <a href="#contact" onClick={(e) => (e.preventDefault(), scrollToId('contact'))} className="btn-ghost">
              {t.hero.ctaContact}
            </a>
          </div>
        </div>
      </div>

      {/* Indicateur de scroll */}
      <a
        href="#about"
        onClick={(e) => (e.preventDefault(), scrollToId('about'))}
        data-hero="fade"
        className="absolute bottom-8 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2 font-mono text-[11px] tracking-[0.3em] text-muted uppercase transition hover:text-white"
      >
        <span className="flex h-10 w-6 justify-center rounded-full border border-white/30 pt-2">
          <span className="size-1.5 animate-scroll-dot rounded-full bg-accent" />
        </span>
        {t.hero.scroll}
      </a>
    </section>
  )
}

function FallbackReady({ onReady }: { onReady: () => void }) {
  useEffect(onReady, [onReady])
  return null
}
