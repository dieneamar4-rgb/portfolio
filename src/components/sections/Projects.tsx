import { useLayoutEffect, useMemo, useRef, useState, type CSSProperties } from 'react'
import { ArrowUpRight, ExternalLink } from 'lucide-react'
import { useLang } from '../../i18n/LanguageContext'
import { projects, type Project } from '../../data/projects'
import { useReveal } from '../../hooks/useReveal'
import { useReducedMotion } from '../../hooks/useMediaQuery'
import { scrollToId } from '../../hooks/useSmoothScroll'
import { gsap } from '../../lib/gsap'
import { SectionHeading } from '../ui/SectionHeading'
import { TiltCard } from '../ui/TiltCard'
import { GithubIcon } from '../ui/SocialIcons'
import { ProjectVisual } from './ProjectVisual'
import { ProjectModal } from './ProjectModal'

const ALL = '__all__'

export function Projects() {
  const { t, l } = useLang()
  const ref = useRef<HTMLElement>(null)
  const grid = useRef<HTMLUListElement>(null)
  const reduced = useReducedMotion()
  const [filter, setFilter] = useState(ALL)
  const [selected, setSelected] = useState<Project | null>(null)
  const firstRender = useRef(true)
  useReveal(ref)

  // Filtres = technologies triées par fréquence d'apparition dans les projets
  const techs = useMemo(() => {
    const count = new Map<string, number>()
    projects.forEach((p) => p.stack.forEach((s) => count.set(s, (count.get(s) ?? 0) + 1)))
    return [...count.entries()].sort((a, b) => b[1] - a[1]).map(([s]) => s)
  }, [])

  const visible = filter === ALL ? projects : projects.filter((p) => p.stack.includes(filter))

  // Petite animation quand on change de filtre
  useLayoutEffect(() => {
    if (firstRender.current) {
      firstRender.current = false
      return
    }
    if (reduced || !grid.current) return
    gsap.fromTo(
      grid.current.children,
      { y: 24, autoAlpha: 0 },
      { y: 0, autoAlpha: 1, duration: 0.5, stagger: 0.06, ease: 'power3.out', clearProps: 'transform' },
    )
  }, [filter, reduced])

  return (
    <section ref={ref} id="projects" aria-labelledby="projects-title" className="relative py-24 md:py-32">
      <div className="container-x">
        <SectionHeading id="projects-title" kicker={t.projects.kicker} title={t.projects.title} />

        {projects.length > 1 && (
          <div role="group" aria-label={t.projects.filterLabel} className="mb-10 flex flex-wrap gap-2" data-reveal>
            {[ALL, ...techs].map((tech) => {
              const active = filter === tech
              return (
                <button
                  key={tech}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setFilter(tech)}
                  className={`rounded-full border px-4 py-1.5 font-mono text-xs transition duration-300 ${
                    active
                      ? 'border-primary bg-primary text-white shadow-[0_0_20px_-4px_var(--color-primary)]'
                      : 'border-line text-muted hover:border-white/30 hover:text-white'
                  }`}
                >
                  {tech === ALL ? t.projects.all : tech}
                </button>
              )
            })}
          </div>
        )}

        <ul ref={grid} className="stack-cards grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visible.map((p, i) => (
            <li key={p.id} data-reveal style={{ '--i': i } as CSSProperties}>
              <TiltCard className="h-full rounded-2xl">
                <article className="glass flex h-full flex-col overflow-hidden rounded-2xl transition-colors duration-300 group-hover:border-primary/40">
                  <button
                    type="button"
                    onClick={() => setSelected(p)}
                    className="relative aspect-[2/1] overflow-hidden md:aspect-[16/10] text-left"
                    aria-label={`${t.projects.details} : ${p.title}`}
                  >
                    <ProjectVisual project={p} />
                    <span className="absolute inset-0 grid place-items-center bg-bg/60 opacity-0 backdrop-blur-[2px] transition-opacity duration-300 group-hover:opacity-100">
                      <span className="inline-flex items-center gap-1 rounded-full border border-white/20 px-4 py-2 text-sm text-white">
                        {t.projects.details} <ArrowUpRight className="size-4" />
                      </span>
                    </span>
                  </button>
                  <div className="flex flex-1 flex-col p-5 md:p-6">
                    <h3 className="text-xl font-semibold text-white">{p.title}</h3>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{l(p.description)}</p>
                    <ul className="mt-4 flex flex-wrap gap-1.5" aria-label={t.projects.stack}>
                      {p.stack.map((s) => (
                        <li key={s} className="chip px-2.5 py-0.5 text-[11px]">
                          {s}
                        </li>
                      ))}
                    </ul>
                    <div className="mt-5 flex items-center gap-4 border-t border-line pt-4 text-sm">
                      {p.github && (
                        <a
                          href={p.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-muted transition hover:text-white"
                        >
                          <GithubIcon className="size-4" /> {t.projects.code}
                        </a>
                      )}
                      {p.demo && (
                        <a
                          href={p.demo}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-muted transition hover:text-accent"
                        >
                          <ExternalLink className="size-4" /> {t.projects.demo}
                        </a>
                      )}
                      <button
                        type="button"
                        onClick={() => setSelected(p)}
                        className="ml-auto inline-flex items-center gap-1 text-primary-light transition hover:text-white"
                      >
                        {t.projects.details} <ArrowUpRight className="size-4" />
                      </button>
                    </div>
                  </div>
                </article>
              </TiltCard>
            </li>
          ))}
        </ul>
        {visible.length === 0 && <p className="text-muted">{t.projects.empty}</p>}

        <div className="mt-14 flex flex-col items-center gap-5 text-center" data-reveal>
          <p className="text-lg text-muted">{t.projects.more}</p>
          <a
            href="#contact"
            className="btn-primary"
            onClick={(e) => {
              e.preventDefault()
              scrollToId('contact')
            }}
          >
            {t.projects.moreCta} <ArrowUpRight className="size-4" />
          </a>
        </div>
      </div>

      <ProjectModal project={selected} onClose={() => setSelected(null)} />
    </section>
  )
}
