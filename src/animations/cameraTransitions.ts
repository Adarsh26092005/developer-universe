// src/animations/cameraTransitions.ts
// Named camera transition presets. masterTimeline.ts references these by name instead
// of hardcoding position/lookAt/easing numbers inline, keeping the timeline readable.

import type { SectionId } from '../config/sceneConfig'
import { cameraWaypoints } from '../config/sceneConfig'
import { theme } from '../config/theme'

export interface CameraTransitionPreset {
    position: [number, number, number]
    lookAt: [number, number, number]
    ease: string
}

// Builds a preset for every section directly from sceneConfig's waypoints, so editing
// a waypoint there automatically updates the corresponding transition here — single
// source of truth, no duplicated numbers.
export const cameraTransitions: Record<SectionId, CameraTransitionPreset> = Object.fromEntries(
    (Object.keys(cameraWaypoints) as SectionId[]).map((section) => [
        section,
        {
            position: cameraWaypoints[section].position,
            lookAt: cameraWaypoints[section].lookAt,
            ease: theme.easing.cinematic,
        },
    ])
) as Record<SectionId, CameraTransitionPreset>

// Faster/snappier preset used for the project-card-click expansion (not scroll-driven),
// since that transition should feel like a deliberate "jump in" rather than a slow drift.
export const projectExpandTransition: CameraTransitionPreset = {
    position: [0, 0, -52],
    lookAt: [0, 0, -60],
    ease: theme.easing.snappy,
}