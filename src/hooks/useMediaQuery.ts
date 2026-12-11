import { useSyncExternalStore } from 'react'

export function useMediaQuery(query: string) {
  return useSyncExternalStore(
    (onChange) => {
      const mql = window.matchMedia(query)
      mql.addEventListener('change', onChange)
      return () => mql.removeEventListener('change', onChange)
    },
    () => window.matchMedia(query).matches,
    () => false,
  )
}

export const useReducedMotion = () => useMediaQuery('(prefers-reduced-motion: reduce)')

/** Écrans étroits ou appareils tactiles : on allège la 3D. */
export const useIsMobile = () => useMediaQuery('(max-width: 768px), (pointer: coarse)')

export const useHasFinePointer = () => useMediaQuery('(hover: hover) and (pointer: fine)')
