// src/animations/masterTimeline.ts
// The root ScrollTrigger timeline. Owns the "big" cinematic state: as the user scrolls
// through the page, this tweens cameraTarget (from CameraRig.tsx) between each section's
// waypoint, and updates useUniverseStore.activeSection so both the 3D scenes and the
// HTML nav/sections can react to whichever section is currently "active".
//
// IMPORTANT: this file only WRITES to cameraTarget — CameraRig reads it every frame in
// its own useFrame loop and smoothly damps toward it. This keeps GSAP and R3F's render
// loop from fighting over the same transform.

import { gsap, ScrollTrigger } from './gsapConfig'
import { cameraTarget } from '../three/core/CameraRig'
import { cameraTransitions } from './cameraTransitions'
import { sectionOrder, type SectionId } from '../config/sceneConfig'
import { useUniverseStore } from '../store/useUniverseStore'

export interface MasterTimelineOptions {
    scrollContainer: HTMLElement
    reducedMotion: boolean
}

let activeScrollTrigger: ScrollTrigger | null = null

/**
 * Builds (or rebuilds) the master scroll-driven timeline. Call once on mount from
 * UniverseLayout/HomePage, and call the returned `destroy` function on unmount.
 * Safe to call again if reducedMotion changes — it tears down the previous instance first.
 */
export function createMasterTimeline({ scrollContainer, reducedMotion }: MasterTimelineOptions) {
    // Tear down any previous instance before creating a new one (e.g. on reducedMotion toggle)
    activeScrollTrigger?.kill()

    const setActiveSection = useUniverseStore.getState().setActiveSection

    const totalSections = sectionOrder.length
    const scrollDistancePerSection = window.innerHeight * 1.2 // how much scroll each section "owns"

    const timeline = gsap.timeline({
        scrollTrigger: {
            trigger: scrollContainer,
            start: 'top top',
            end: () => `+=${scrollDistancePerSection * (totalSections - 1)}`,
            scrub: reducedMotion ? false : 1,
            pin: false, // sections scroll normally in the DOM; only the fixed 3D canvas is "pinned" visually
            onUpdate: (self) => {
                const progress = self.progress
                const sectionIndex = Math.min(
                    totalSections - 1,
                    Math.floor(progress * totalSections)
                )
                const currentSection = sectionOrder[sectionIndex]
                if (useUniverseStore.getState().activeSection !== currentSection) {
                    setActiveSection(currentSection)
                }
            },
        },
    })

    // For each consecutive pair of sections, tween cameraTarget from one waypoint to the next.
    sectionOrder.forEach((section: SectionId, index: number) => {
        const preset = cameraTransitions[section]
        const position = { x: preset.position[0], y: preset.position[1], z: preset.position[2] }
        const lookAt = { x: preset.lookAt[0], y: preset.lookAt[1], z: preset.lookAt[2] }

        if (index === 0) {
            // First section: snap immediately, no tween needed (CameraRig also sets this on mount)
            timeline.set(cameraTarget.position, position, 0)
            timeline.set(cameraTarget.lookAt, lookAt, 0)
            return
        }

        timeline.to(
            cameraTarget.position,
            { ...position, ease: preset.ease, duration: 1 },
            index - 1
        )
        timeline.to(
            cameraTarget.lookAt,
            { ...lookAt, ease: preset.ease, duration: 1 },
            index - 1
        )
    })

    activeScrollTrigger = timeline.scrollTrigger ?? null

    return {
        timeline,
        destroy: () => {
            timeline.scrollTrigger?.kill()
            timeline.kill()
            activeScrollTrigger = null
        },
    }
}