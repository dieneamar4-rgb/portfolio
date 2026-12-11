import { useEffect, useRef, useState } from 'react'
import { useInView } from '../../hooks/useInView'
import { useReducedMotion } from '../../hooks/useMediaQuery'

export type TerminalLine = { cmd: string; output: string[] }

/** Terminal stylisé qui tape les commandes une à une quand il devient visible. */
export function Terminal({ lines, title = 'zsh — portfolio' }: { lines: TerminalLine[]; title?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, '0px')
  const reduced = useReducedMotion()
  // Progression : index de ligne + nb de caractères tapés de la commande en cours
  const [lineIdx, setLineIdx] = useState(0)
  const [chars, setChars] = useState(0)
  const started = useRef(false)
  const full = reduced

  useEffect(() => {
    if (full) return
    if (inView) started.current = true
    if (!started.current || lineIdx >= lines.length) return
    const cmd = lines[lineIdx].cmd
    const delay = chars === 0 ? 450 : chars < cmd.length ? 45 + Math.random() * 50 : 500
    const timer = setTimeout(() => {
      if (chars < cmd.length) setChars((c) => c + 1)
      else {
        setLineIdx((i) => i + 1)
        setChars(0)
      }
    }, delay)
    return () => clearTimeout(timer)
  }, [inView, chars, lineIdx, lines, full])

  // Remet à zéro si la langue change (nouvelles lignes)
  useEffect(() => {
    setLineIdx(0)
    setChars(0)
  }, [lines])

  const shown = full ? lines.length : lineIdx

  return (
    <div ref={ref} className="overflow-hidden rounded-xl border border-line bg-[#0b0b14] shadow-2xl shadow-primary/10">
      <div className="flex items-center gap-2 border-b border-line bg-white/[0.03] px-4 py-3">
        <span className="size-3 rounded-full bg-[#ff5f57]" />
        <span className="size-3 rounded-full bg-[#febc2e]" />
        <span className="size-3 rounded-full bg-[#28c840]" />
        <span className="ml-3 font-mono text-xs text-muted">{title}</span>
      </div>
      {/* Version accessible complète pour les lecteurs d'écran */}
      <div className="sr-only">
        {lines.map((l) => `${l.cmd}: ${l.output.join(' ')}`).join('. ')}
      </div>
      <div aria-hidden className="min-h-64 space-y-3 p-5 font-mono text-[13px] leading-relaxed sm:text-sm">
        {lines.slice(0, shown).map((l) => (
          <div key={l.cmd}>
            <Prompt>{l.cmd}</Prompt>
            {l.output.map((o) => (
              <p key={o} className="text-muted">
                {o}
              </p>
            ))}
          </div>
        ))}
        {!full && lineIdx < lines.length && (
          <Prompt>
            {lines[lineIdx].cmd.slice(0, chars)}
            <span className="ml-0.5 inline-block h-4 w-2 translate-y-0.5 animate-blink bg-accent" />
          </Prompt>
        )}
        {shown >= lines.length && (
          <Prompt>
            <span className="inline-block h-4 w-2 translate-y-0.5 animate-blink bg-accent" />
          </Prompt>
        )}
      </div>
    </div>
  )
}

function Prompt({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-white">
      <span className="text-[#28c840]">➜</span> <span className="text-accent">~</span>{' '}
      <span className="text-primary-light">$</span> {children}
    </p>
  )
}
