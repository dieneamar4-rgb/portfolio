type Props = { id: string; kicker: string; title: string }

/** Titre de section : petit libellé mono + grand titre. L'id sert d'aria-labelledby à la <section>. */
export function SectionHeading({ id, kicker, title }: Props) {
  return (
    <header className="mb-12 md:mb-16" data-reveal>
      <p className="mb-3 font-mono text-sm text-accent">{kicker}</p>
      <h2 id={id} className="text-4xl font-bold text-white md:text-5xl">
        {title}
        <span className="text-primary-light">.</span>
      </h2>
    </header>
  )
}
