import { useMemo, useRef } from 'react'
import { Download, Globe2, MapPin } from 'lucide-react'
import { useLang } from '../../i18n/LanguageContext'
import { fullName, profile } from '../../data/profile'
import { skillCategories } from '../../data/skills'
import { useReveal } from '../../hooks/useReveal'
import { SectionHeading } from '../ui/SectionHeading'
import { Counter } from '../ui/Counter'
import { Terminal, type TerminalLine } from '../ui/Terminal'

export function About() {
  const { t, l, lang } = useLang()
  const ref = useRef<HTMLElement>(null)
  useReveal(ref)

  const lines = useMemo<TerminalLine[]>(
    () => [
      { cmd: 'whoami', output: [`${fullName} — ${l(profile.title)}`] },
      { cmd: 'cat diplome.txt', output: [l(profile.degree)] },
      {
        cmd: 'ls stack/',
        output: [skillCategories.slice(0, 4).map((c) => c.skills.slice(0, 2).join(' ')).join('  ')],
      },
      { cmd: 'echo $STATUS', output: [`✔ ${l(profile.availability)}`] },
    ],
    [lang],
  )

  const initials = `${profile.firstName[0] ?? ''}${profile.lastName[0] ?? ''}`

  return (
    <section ref={ref} id="about" aria-labelledby="about-title" className="relative py-24 md:py-32">
      <div className="container-x">
        <SectionHeading id="about-title" kicker={t.about.kicker} title={t.about.title} />

        <div className="grid items-start gap-12 lg:grid-cols-[1.1fr_1fr]">
          <div>
            <div className="flex items-center gap-5" data-reveal>
              <div className="relative shrink-0">
                <div className="absolute -inset-1 rounded-2xl bg-gradient-to-br from-primary to-accent opacity-70 blur-md" />
                {profile.avatar ? (
                  <img
                    src={profile.avatar}
                    alt={fullName}
                    width={128}
                    height={128}
                    loading="lazy"
                    className="relative size-28 rounded-2xl object-cover object-top sm:size-32"
                  />
                ) : (
                  <div className="relative grid size-24 place-items-center rounded-2xl bg-surface-2 font-display text-3xl font-bold text-white">
                    {initials}
                  </div>
                )}
              </div>
              <div className="space-y-1.5 text-sm text-muted">
                <p className="flex items-center gap-2">
                  <MapPin className="size-4 text-accent" aria-hidden />
                  <span className="sr-only">{t.about.location} :</span> {l(profile.location)}
                </p>
                <p className="flex items-center gap-2">
                  <Globe2 className="size-4 text-accent" aria-hidden />
                  <span className="sr-only">{t.about.languages} :</span> {l(profile.languages)}
                </p>
                <p className="flex items-center gap-2">
                  <span className="relative flex size-2.5">
                    <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                    <span className="relative inline-flex size-2.5 rounded-full bg-emerald-400" />
                  </span>
                  {l(profile.availability)}
                </p>
              </div>
            </div>

            <p className="mt-8 text-lg leading-relaxed text-white/85" data-reveal>
              {l(profile.bio)}
            </p>
            <p className="mt-4 font-mono text-sm text-primary-light" data-reveal>
              🎓 {l(profile.degree)}
            </p>

            {profile.stats.length > 0 && (
              <dl className="mt-10 grid grid-cols-3 gap-4">
                {profile.stats.map((s) => (
                  <div key={s.label.en} className="glass flex flex-col-reverse rounded-xl p-4 text-center sm:p-5" data-reveal>
                    <dt className="mt-1 text-xs text-muted sm:text-sm">{l(s.label)}</dt>
                    <dd className="font-display text-3xl font-bold text-white sm:text-4xl">
                      <span className="text-gradient">
                        <Counter value={s.value} suffix={s.suffix} />
                      </span>
                    </dd>
                  </div>
                ))}
              </dl>
            )}

            {profile.cv && (
              <a href={profile.cv} download className="btn-ghost mt-8" data-reveal>
                <Download className="size-4" /> {t.about.cv}
              </a>
            )}
          </div>

          <div data-reveal>
            <Terminal lines={lines} />
          </div>
        </div>
      </div>
    </section>
  )
}
