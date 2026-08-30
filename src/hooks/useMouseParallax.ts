// src/hooks/useMouseParallax.ts
// Tracks pointer position normalized to a -1..1 range on both axes (0,0 = screen center).
// Used by CameraRig and DeveloperCore for subtle mouse-reactive tilt/drift.
// Returns a ref (not state) so consumers can read it inside useFrame without causing re-renders.

import { useEffect, useRef } from 'react'

export interface ParallaxPosition {
    x: number
    y: number
}

export function useMouseParallax() {
    const position = useRef<ParallaxPosition>({ x: 0, y: 0 })

    useEffect(() => {
        function handlePointerMove(event: PointerEvent) {
            const normalizedX = (event.clientX / window.innerWidth) * 2 - 1
            const normalizedY = (event.clientY / window.innerHeight) * 2 - 1
            position.current.x = normalizedX
            position.current.y = normalizedY
        }

        // On touch devices there's no meaningful "mouse" parallax — leave position at (0,0)
        window.addEventListener('pointermove', handlePointerMove)
        return () => window.removeEventListener('pointermove', handlePointerMove)
    }, [])

    return position
}