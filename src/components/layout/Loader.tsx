import { useEffect, useState } from 'react'
import { useLang } from '../../i18n/LanguageContext'

/** Écran de chargement affiché tant que la scène 3D du hero n'est pas prête. */
export function Loader({ done }: { done: boolean }) {
  const { t } = useLang()
  const [progress, setProgress] = useState(0)
  const [hidden, setHidden] = useState(false)

  // Progression simulée qui plafonne à 90 % jusqu'à ce que la scène soit prête
  useEffect(() => {
    if (done) {
      setProgress(100)
      const timer = setTimeout(() => setHidden(true), 700)
      return () => clearTimeout(timer)
    }
    const id = setInterval(() => setProgress((p) => Math.min(90, p + Math.random() * 12)), 120)
    return () => clearInterval(id)
  }, [done])

  if (hidden) return null

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label={t.loader}
      className={`fixed inset-0 z-[100] grid place-items-center bg-bg transition-opacity duration-700 ${done ? 'pointer-events-none opacity-0' : 'opacity-100'}`}
    >
      <div className="flex flex-col items-center gap-8">
        <div className="relative size-20" aria-hidden>
          <span className="absolute inset-0 animate-spin rounded-full border-2 border-transparent border-t-accent border-r-primary [animation-duration:1.1s]" />
          <span className="absolute inset-3 animate-spin rounded-full border-2 border-transparent border-b-primary-light [animation-direction:reverse]" />
          <span className="absolute inset-0 grid place-items-center font-mono text-sm text-white">{'</>'}</span>
        </div>
        <div className="w-56">
          <div className="mb-2 flex justify-between font-mono text-xs text-muted">
            <span>{t.loader}</span>
            <span>{Math.round(progress)}%</span>
          </div>
          <div className="h-px w-full overflow-hidden bg-white/10">
            <div className="h-full bg-gradient-to-r from-primary to-accent transition-[width] duration-200" style={{ width: `${progress}%` }} />
          </div>
        </div>
      </div>
    </div>
  )
}
