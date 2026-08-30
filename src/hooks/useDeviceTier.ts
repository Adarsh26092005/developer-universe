// src/hooks/useDeviceTier.ts
// Classifies the current device into a quality tier so 3D files can scale complexity accordingly.
// Re-evaluates on resize (debounced) since rotating a tablet, for example, can change the tier.

import { useEffect, useRef } from 'react'
import { breakpoints, type DeviceTier } from '../config/sceneConfig'
import { useUniverseStore } from '../store/useUniverseStore'

function classifyTier(): DeviceTier {
    const width = window.innerWidth
    const isCoarsePointer = window.matchMedia('(pointer: coarse)').matches

    if (width < breakpoints.mobile) return 'mobile'
    if (width < breakpoints.tablet || isCoarsePointer) return 'tablet'
    return 'desktop'
}

export function useDeviceTier(): DeviceTier {
    const deviceTier = useUniverseStore((state) => state.deviceTier)
    const setDeviceTier = useUniverseStore((state) => state.setDeviceTier)
    const resizeTimeout = useRef<number | undefined>(undefined)

    useEffect(() => {
        // Set initial tier immediately on mount
        setDeviceTier(classifyTier())

        function handleResize() {
            window.clearTimeout(resizeTimeout.current)
            resizeTimeout.current = window.setTimeout(() => {
                setDeviceTier(classifyTier())
            }, 200)
        }

        window.addEventListener('resize', handleResize)
        return () => {
            window.removeEventListener('resize', handleResize)
            window.clearTimeout(resizeTimeout.current)
        }
    }, [setDeviceTier])

    return deviceTier
}