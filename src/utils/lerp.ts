// src/utils/lerp.ts
// Small math helpers reused across camera movement, parallax smoothing, and shader uniforms.

/**
 * Linear interpolation between a and b by t (0..1).
 */
export function lerp(a: number, b: number, t: number): number {
    return a + (b - a) * t
}

/**
 * Clamp a value between min and max.
 */
export function clamp(value: number, min: number, max: number): number {
    return Math.max(min, Math.min(max, value))
}

/**
 * Remaps a value from one range to another, clamped to the output range.
 */
export function remap(
    value: number,
    inMin: number,
    inMax: number,
    outMin: number,
    outMax: number
): number {
    const t = clamp((value - inMin) / (inMax - inMin), 0, 1)
    return lerp(outMin, outMax, t)
}

/**
 * Frame-rate independent damping, similar to Unity's Mathf.SmoothDamp / R3F's `damp`.
 * Use inside useFrame for smooth (not linear) approach to a target value.
 * lambda: higher = snappier, lower = slower/softer.
 */
export function damp(current: number, target: number, lambda: number, deltaTime: number): number {
    return lerp(current, target, 1 - Math.exp(-lambda * deltaTime))
}