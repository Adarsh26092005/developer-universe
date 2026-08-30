// src/config/sceneConfig.ts
// Defines the world-space layout of every scene, camera waypoints per section,
// and per-device quality tiers. All 3D files read from here instead of hardcoding numbers.
//
// UPDATE: added 'education' as a new section between 'about' and 'skills'. All
// subsequent sections' world-Z positions shifted by -20 to keep even spacing —
// since every scene file reads its position from sceneLayout dynamically, no other
// file needed to change for this insertion.

export type SectionId =
    | 'hero'
    | 'about'
    | 'education'
    | 'skills'
    | 'projects'
    | 'experience'
    | 'contact'

export interface CameraWaypoint {
    position: [number, number, number]
    lookAt: [number, number, number]
}

// Each section's 3D content group lives at a fixed world position.
// The camera physically travels to these waypoints as scroll progresses.
export const sceneLayout: Record<SectionId, { groupPosition: [number, number, number] }> = {
    hero: { groupPosition: [0, 0, 0] },
    about: { groupPosition: [0, 0, -20] },
    education: { groupPosition: [0, 0, -40] },
    skills: { groupPosition: [0, 0, -60] },
    projects: { groupPosition: [0, 0, -80] },
    experience: { groupPosition: [0, 0, -100] },
    contact: { groupPosition: [0, 0, -120] },
}

export const cameraWaypoints: Record<SectionId, CameraWaypoint> = {
    hero: { position: [0, 0, 6], lookAt: [0, 0, 0] },
    about: { position: [2, 0.5, -14], lookAt: [0, 0, -20] },
    education: { position: [-2, 0.3, -34], lookAt: [0, 0, -40] },
    skills: { position: [0, 1, -54], lookAt: [0, 0, -60] },
    projects: { position: [-2, 0, -74], lookAt: [0, 0, -80] },
    experience: { position: [1.5, 0.5, -94], lookAt: [0, 0, -100] },
    contact: { position: [0, 0, -114], lookAt: [0, 0, -120] },
}

export const sectionOrder: SectionId[] = [
    'hero',
    'about',
    'education',
    'skills',
    'projects',
    'experience',
    'contact',
]

// Device quality tiers control particle counts, geometry detail, shadows, and post-processing.
export type DeviceTier = 'mobile' | 'tablet' | 'desktop'

export interface QualitySettings {
    particleCount: number
    coreSegments: number
    enableShadows: boolean
    enablePostProcessing: boolean
    enableBloom: boolean
    dpr: [number, number]
}

export const qualityTiers: Record<DeviceTier, QualitySettings> = {
    mobile: {
        particleCount: 200,
        coreSegments: 24,
        enableShadows: false,
        enablePostProcessing: false,
        enableBloom: false,
        dpr: [1, 1.25],
    },
    tablet: {
        particleCount: 600,
        coreSegments: 48,
        enableShadows: false,
        enablePostProcessing: true,
        enableBloom: true,
        dpr: [1, 1.5],
    },
    desktop: {
        particleCount: 1500,
        coreSegments: 96,
        enableShadows: true,
        enablePostProcessing: true,
        enableBloom: true,
        dpr: [1, 2],
    },
}

// Breakpoints (px) used by useDeviceTier to classify the viewport.
export const breakpoints = {
    mobile: 768,
    tablet: 1024,
}