import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import { useLang } from '../../i18n/LanguageContext'
import { skillCategories } from '../../data/skills'
import { useReveal } from '../../hooks/useReveal'
import { useInView } from '../../hooks/useInView'
import { useIsMobile, useReducedMotion } from '../../hooks/useMediaQuery'
import { SectionHeading } from '../ui/SectionHeading'
import { WebGLBoundary } from '../ui/WebGLBoundary'

const SkillsSphere = lazy(() => import('../three/SkillsSphere'))

export function Skills() {
  const { t, l } = useLang()
  const ref = useRef<HTMLElement>(null)
  const sphereBox = useRef<HTMLDivElement>(null)
  // On ne charge/anime la sphère que lorsqu'elle approche du viewport
  const near = useInView(sphereBox, '400px')
  // Une fois chargée, la sphère reste montée (démonter les labels <Html> pendant le scroll provoque des erreurs) ;
  // hors écran, elle est simplement mise en pause via `active`.
  const [mounted, setMounted] = useState(false)
  useEffect(() => {
    if (near) setMounted(true)
  }, [near])
  const visible = useInView(sphereBox, '0px')
  const isMobile = useIsMobile()
  const reduced = useReducedMotion()
  useReveal(ref)

  return (
    <section ref={ref} id="skills" aria-labelledby="skills-title" className="relative overflow-hidden py-24 md:py-32">
      <div aria-hidden className="absolute top-1/3 left-1/2 size-[36rem] -translate-x-1/2 rounded-full bg-primary/10 blur-[140px]" />
      <div className="container-x relative">
        <SectionHeading id="skills-title" kicker={t.skills.kicker} title={t.skills.title} />

        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div ref={sphereBox} className="relative mx-auto aspect-square w-full max-w-[520px]" data-reveal>
            <WebGLBoundary>
              {mounted && (
                <Suspense fallback={null}>
                  <SkillsSphere active={visible} isMobile={isMobile} reducedMotion={reduced} />
                </Suspense>
              )}
            </WebGLBoundary>
            {!isMobile && (
              <p className="absolute inset-x-0 -bottom-2 text-center font-mono text-xs text-muted">↻ {t.skills.hint}</p>
            )}
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {skillCategories.map((cat) => (
              <article
                key={cat.id}
                data-reveal
                className="glass group rounded-2xl p-5 transition duration-300 hover:-translate-y-1 hover:border-white/20"
                style={{ boxShadow: `inset 0 1px 0 0 ${cat.color}22` }}
              >
                <h3 className="mb-4 flex items-center gap-2 font-display text-lg font-semibold text-white">
                  <span className="size-2 rounded-full" style={{ background: cat.color, boxShadow: `0 0 12px ${cat.color}` }} />
                  {l(cat.label)}
                </h3>
                <ul className="flex flex-wrap gap-2">
                  {cat.skills.map((s) => (
                    <li key={s} className="chip transition-colors group-hover:text-white/90">
                      {s}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
