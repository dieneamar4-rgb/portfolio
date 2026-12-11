import { useEffect, useRef } from 'react'
import { ExternalLink, X } from 'lucide-react'
import type { Project } from '../../data/projects'
import { useLang } from '../../i18n/LanguageContext'
import { setScrollLocked } from '../../hooks/useSmoothScroll'
import { ProjectVisual } from './ProjectVisual'
import { GithubIcon } from '../ui/SocialIcons'

/** Modale de détail basée sur <dialog> (focus piégé + Échap natifs). */
export function ProjectModal({ project, onClose }: { project: Project | null; onClose: () => void }) {
  const { t, l } = useLang()
  const dialog = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const d = dialog.current
    if (!d) return
    if (project && !d.open) {
      d.showModal()
      setScrollLocked(true)
    } else if (!project && d.open) {
      d.close()
    }
  }, [project])

  useEffect(() => () => setScrollLocked(false), [])

  return (
    <dialog
      ref={dialog}
      onClose={() => {
        setScrollLocked(false)
        onClose()
      }}
      onClick={(e) => e.target === dialog.current && dialog.current?.close()}
      aria-labelledby="project-modal-title"
      className="m-auto w-[min(92vw,760px)] overflow-hidden rounded-2xl border border-line bg-surface p-0 text-white shadow-2xl shadow-primary/20 backdrop:bg-black/70 backdrop:backdrop-blur-sm open:animate-[modal-in_.35s_ease-out]"
    >
      {project && (
        <div className="max-h-[88vh] overflow-y-auto" data-lenis-prevent>
          <div className="relative aspect-[16/8] w-full">
            <ProjectVisual project={project} />
            <button
              type="button"
              onClick={() => dialog.current?.close()}
              aria-label={t.projects.close}
              className="absolute top-4 right-4 grid size-10 place-items-center rounded-full border border-white/15 bg-black/50 backdrop-blur transition hover:rotate-90 hover:border-accent hover:text-accent"
            >
              <X className="size-5" />
            </button>
          </div>
          <div className="p-6 sm:p-8">
            <h3 id="project-modal-title" className="text-3xl font-bold">
              {project.title}
            </h3>
            <p className="mt-4 leading-relaxed text-white/80">{l(project.details)}</p>
            <h4 className="mt-6 mb-3 font-mono text-xs tracking-widest text-accent uppercase">{t.projects.stack}</h4>
            <ul className="flex flex-wrap gap-2">
              {project.stack.map((s) => (
                <li key={s} className="chip text-white/80">
                  {s}
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap gap-3">
              {project.demo && (
                <a href={project.demo} target="_blank" rel="noopener noreferrer" className="btn-primary">
                  <ExternalLink className="size-4" /> {t.projects.demo}
                </a>
              )}
              {project.github && (
                <a href={project.github} target="_blank" rel="noopener noreferrer" className="btn-ghost">
                  <GithubIcon className="size-4" /> {t.projects.code}
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </dialog>
  )
}
