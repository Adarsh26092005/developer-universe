// src/utils/deviceDetection.ts
// Lower-level device capability checks. useDeviceTier hook builds on top of these.

/**
 * True if the device's primary input is touch/coarse pointer (phones, tablets).
 */
export function isCoarsePointer(): boolean {
    if (typeof window === 'undefined') return false
    return window.matchMedia('(pointer: coarse)').matches
}

/**
 * True if the browser reports prefers-reduced-motion.
 */
export function prefersReducedMotion(): boolean {
    if (typeof window === 'undefined') return false
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

/**
 * Rough estimate of GPU/CPU headroom using navigator.hardwareConcurrency as a proxy.
 * Not exact, but useful as an extra signal alongside viewport width for the mobile/tablet
 * boundary (e.g. a low-core-count "desktop" browser in a VM should still get a lighter scene).
 */
export function estimatedHardwareConcurrency(): number {
    if (typeof navigator === 'undefined' || !navigator.hardwareConcurrency) return 4
    return navigator.hardwareConcurrency
}

/**
 * True if WebGL2 is available. If false, the app should fall back to a much simpler
 * (or static) hero rather than attempting the full post-processing pipeline.
 */
export function supportsWebGL2(): boolean {
    if (typeof document === 'undefined') return false
    try {
        const canvas = document.createElement('canvas')
        return Boolean(canvas.getContext('webgl2'))
    } catch {
        return false
    }
}