// src/hooks/useScrollProgress.ts
// Tracks overall page scroll progress as a 0..1 value and writes it into the store.
// GSAP ScrollTrigger owns the actual section-by-section animation timing (see masterTimeline.ts);
// this hook exists for lightweight UI reactions (e.g. nav becoming glass) that don't need GSAP.

import { useEffect } from 'react'
import { useUniverseStore } from '../store/useUniverseStore'

export function useScrollProgress() {
    const setScrollProgress = useUniverseStore((state) => state.setScrollProgress)

    useEffect(() => {
        function handleScroll() {
            const scrollTop = window.scrollY
            const docHeight = document.documentElement.scrollHeight - window.innerHeight
            const progress = docHeight > 0 ? scrollTop / docHeight : 0
            setScrollProgress(Math.min(1, Math.max(0, progress)))
        }

        handleScroll()
        window.addEventListener('scroll', handleScroll, { passive: true })
        return () => window.removeEventListener('scroll', handleScroll)
    }, [setScrollProgress])
}