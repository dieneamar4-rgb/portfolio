import { useLayoutEffect, type RefObject } from 'react'
import { gsap } from '../lib/gsap'
import { useReducedMotion } from './useMediaQuery'

/**
 * Anime à l'entrée dans le viewport tous les éléments `[data-reveal]` contenus dans `scope`.
 * Les éléments d'un même parent apparaissent en décalé (stagger).
 */
export function useReveal(scope: RefObject<HTMLElement | null>, deps: unknown[] = []) {
  const reduced = useReducedMotion()
  useLayoutEffect(() => {
    if (!scope.current || reduced) return
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach((el) => {
        const siblings = el.parentElement ? Array.from(el.parentElement.children) : [el]
        const index = siblings.filter((s) => s.hasAttribute('data-reveal')).indexOf(el)
        gsap.from(el, {
          y: 40,
          autoAlpha: 0,
          duration: 0.8,
          ease: 'power3.out',
          delay: Math.min(index, 6) * 0.08,
          scrollTrigger: { trigger: el, start: 'top 88%', once: true },
        })
      })
    }, scope)
    return () => ctx.revert()
  }, [reduced, ...deps])
}
