// src/hooks/useReducedMotion.ts
// Reads the OS-level prefers-reduced-motion setting and keeps it synced into the store,
// so both GSAP timelines and Framer Motion components can react to it in real time.

import { useEffect } from 'react'
import { useUniverseStore } from '../store/useUniverseStore'

export function useReducedMotion(): boolean {
    const reducedMotion = useUniverseStore((state) => state.reducedMotion)
    const setReducedMotion = useUniverseStore((state) => state.setReducedMotion)

    useEffect(() => {
        const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)')

        setReducedMotion(mediaQuery.matches)

        function handleChange(event: MediaQueryListEvent) {
            setReducedMotion(event.matches)
        }

        mediaQuery.addEventListener('change', handleChange)
        return () => mediaQuery.removeEventListener('change', handleChange)
    }, [setReducedMotion])

    return reducedMotion
}