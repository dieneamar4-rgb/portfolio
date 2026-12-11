import type { Project } from '../../data/projects'

/** Image du projet, ou visuel généré (grille + code) si aucune capture n'est fournie. */
export function ProjectVisual({ project, className = '' }: { project: Project; className?: string }) {
  if (project.image) {
    return (
      <img
        src={project.image}
        alt=""
        loading="lazy"
        decoding="async"
        className={`size-full object-cover transition-transform duration-700 group-hover:scale-105 ${className}`}
      />
    )
  }
  // Teinte déterministe dérivée de l'id
  const hue = [...project.id].reduce((a, c) => a + c.charCodeAt(0), 0) % 360
  return (
    <div
      aria-hidden
      className={`relative size-full overflow-hidden ${className}`}
      style={{
        background: `radial-gradient(circle at 20% 20%, hsl(${hue} 80% 55% / .35), transparent 55%), radial-gradient(circle at 85% 80%, hsl(${(hue + 120) % 360} 80% 55% / .3), transparent 50%), #0d0d18`,
      }}
    >
      <div className="bg-grid absolute inset-0 opacity-60" />
      <div className="absolute inset-0 flex flex-col justify-center gap-2 p-6 font-mono text-[11px] text-white/50 transition-transform duration-700 group-hover:scale-105">
        <span>
          <span className="text-primary-light">const</span> <span className="text-accent">{project.id}</span> = {'{'}
        </span>
        <span className="pl-4">stack: [{project.stack.slice(0, 3).map((s) => `'${s}'`).join(', ')}],</span>
        <span className="pl-4">
          status: <span className="text-emerald-300">'shipped'</span>,
        </span>
        <span>{'}'}</span>
      </div>
      <span className="absolute right-5 bottom-4 font-display text-2xl font-bold text-white/80">{project.title}</span>
    </div>
  )
}
