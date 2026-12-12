import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { useLang } from '../../i18n/LanguageContext'
import { scrollToId, setScrollLocked } from '../../hooks/useSmoothScroll'
import { profile } from '../../data/profile'

const SECTIONS = ['about', 'skills', 'projects', 'journey', 'contact'] as const

export function Navbar() {
  const { t, lang, toggle } = useLang()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState<string>('')

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Lien actif selon la section visible
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' },
    )
    SECTIONS.forEach((id) => {
      const el = document.getElementById(id)
      if (el) io.observe(el)
    })
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    setScrollLocked(open)
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  // Ferme le menu si l'écran passe en version bureau (ex. rotation du téléphone)
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 48rem)')
    const onChange = () => mq.matches && setOpen(false)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  const go = (id: string) => (e: React.MouseEvent) => {
    e.preventDefault()
    setOpen(false)
    // Débloque tout de suite : Lenis ignore scrollTo tant qu'il est arrêté
    setScrollLocked(false)
    scrollToId(id)
  }

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled || open ? 'border-b border-line bg-bg/70 py-3 backdrop-blur-xl' : 'py-5'
        }`}
      >
        <nav className="container-x flex items-center justify-between" aria-label="Navigation principale">
          <a href="#top" onClick={go('top')} className="group font-display text-lg font-bold text-white">
            <span className="text-accent transition-colors group-hover:text-primary-light">&lt;</span>
            {profile.firstName}
            <span className="text-accent transition-colors group-hover:text-primary-light"> /&gt;</span>
          </a>

          <ul className="hidden items-center gap-1 md:flex">
            {SECTIONS.map((id, i) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  onClick={go(id)}
                  aria-current={active === id ? 'true' : undefined}
                  className={`relative rounded-full px-4 py-2 text-sm transition-colors hover:text-white ${
                    active === id ? 'text-white' : 'text-muted'
                  }`}
                >
                  <span className="mr-1 font-mono text-xs text-accent">0{i + 1}.</span>
                  {t.nav[id]}
                  {active === id && <span className="absolute inset-x-4 -bottom-0.5 h-px bg-gradient-to-r from-primary to-accent" />}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={toggle}
              aria-label={t.langSwitch}
              className="rounded-full border border-line px-3 py-1.5 font-mono text-xs text-muted transition hover:border-accent hover:text-white"
            >
              <span className={lang === 'fr' ? 'text-white' : ''}>FR</span>
              <span className="mx-1 opacity-40">/</span>
              <span className={lang === 'en' ? 'text-white' : ''}>EN</span>
            </button>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? t.menu.close : t.menu.open}
              className="grid size-10 place-items-center rounded-full border border-line text-white md:hidden"
            >
              {open ? <X className="size-5" /> : <Menu className="size-5" />}
            </button>
          </div>
        </nav>
      </header>

      {/* Menu mobile plein écran. Hors du <header> : son backdrop-filter y piégerait le position: fixed. */}
      <nav
        id="mobile-menu"
        aria-label="Menu mobile"
        data-lenis-prevent
        className={`fixed inset-0 z-40 flex overflow-y-auto overscroll-contain bg-bg/95 pt-[65px] backdrop-blur-xl transition-all duration-500 md:hidden ${
          open ? 'visible opacity-100' : 'invisible opacity-0'
        }`}
      >
        <ul className="container-x my-auto flex flex-col gap-2 py-6">
          {SECTIONS.map((id, i) => (
            <li
              key={id}
              className="transition-all duration-500"
              style={{ transitionDelay: open ? `${i * 60}ms` : '0ms', transform: open ? 'none' : 'translateY(16px)', opacity: open ? 1 : 0 }}
            >
              <a
                href={`#${id}`}
                onClick={go(id)}
                tabIndex={open ? 0 : -1}
                aria-current={active === id ? 'true' : undefined}
                className={`flex items-baseline py-2 font-display text-3xl font-bold transition-colors ${
                  active === id ? 'text-accent' : 'text-white'
                }`}
              >
                <span className="mr-3 font-mono text-base text-accent">0{i + 1}.</span>
                {t.nav[id]}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </>
  )
}
