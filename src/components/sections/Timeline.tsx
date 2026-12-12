import { useLayoutEffect, useRef } from 'react'
import { Briefcase, GraduationCap } from 'lucide-react'
import { useLang } from '../../i18n/LanguageContext'
import { timeline } from '../../data/experience'
import { useReveal } from '../../hooks/useReveal'
import { useReducedMotion } from '../../hooks/useMediaQuery'
import { gsap } from '../../lib/gsap'
import { SectionHeading } from '../ui/SectionHeading'

export function Timeline() {
  const { t, l } = useLang()
  const ref = useRef<HTMLElement>(null)
  const list = useRef<HTMLOListElement>(null)
  const progress = useRef<HTMLDivElement>(null)
  const reduced = useReducedMotion()
  useReveal(ref)

  // La ligne verticale se "remplit" au rythme du scroll
  useLayoutEffect(() => {
    if (reduced || !progress.current || !list.current) return
    const tween = gsap.fromTo(
      progress.current,
      { scaleY: 0 },
      {
        scaleY: 1,
        ease: 'none',
        scrollTrigger: { trigger: list.current, start: 'top 70%', end: 'bottom 60%', scrub: 0.6 },
      },
    )
    return () => {
      tween.scrollTrigger?.kill()
      tween.kill()
    }
  }, [reduced])

  return (
    <section ref={ref} id="journey" aria-labelledby="journey-title" className="relative py-24 md:py-32">
      <div className="container-x">
        <SectionHeading id="journey-title" kicker={t.journey.kicker} title={t.journey.title} />

        <ol ref={list} className="relative">
          {/* Ligne de fond + ligne de progression */}
          <div aria-hidden className="absolute top-0 bottom-0 left-5 w-px bg-line md:left-1/2" />
          <div
            ref={progress}
            aria-hidden
            className="absolute top-0 bottom-0 left-5 w-px origin-top bg-gradient-to-b from-primary via-primary-light to-accent shadow-[0_0_12px_var(--color-primary)] md:left-1/2"
          />

          {timeline.map((item, i) => {
            const Icon = item.type === 'education' ? GraduationCap : Briefcase
            const right = i % 2 === 1
            return (
              <li key={i} className="relative mb-12 pl-16 last:mb-0 md:grid md:grid-cols-2 md:gap-16 md:pl-0">
                <span
                  aria-hidden
                  className="absolute top-1 left-5 z-10 grid size-10 -translate-x-1/2 place-items-center rounded-full border border-primary/50 bg-surface text-accent shadow-[0_0_20px_-4px_var(--color-primary)] md:left-1/2"
                >
                  <Icon className="size-4" />
                </span>
                <div data-reveal className={right ? 'md:col-start-2' : 'md:text-right'}>
                  <div className="glass rounded-2xl p-6 transition duration-300 hover:border-primary/40">
                    <p className="font-mono text-xs text-accent">
                      {item.period && `${item.period} · `}
                      {item.type === 'education' ? t.journey.education : t.journey.work}
                    </p>
                    <h3 className="mt-2 text-xl font-semibold text-white">{l(item.title)}</h3>
                    <p className="mt-1 text-sm text-primary-light">{item.place}</p>
                    <p className="mt-3 text-sm leading-relaxed text-muted">{l(item.description)}</p>
                  </div>
                </div>
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}
