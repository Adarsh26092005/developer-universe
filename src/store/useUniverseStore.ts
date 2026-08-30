// src/store/useUniverseStore.ts
// Global state shared between the HTML overlay tree and the 3D Canvas tree (which are siblings,
// not parent/child, so this store is how they communicate without prop-drilling).

import { create } from 'zustand'
import type { SectionId } from '../config/sceneConfig'
import type { DeviceTier } from '../config/sceneConfig'

interface UniverseState {
    // Which section is currently "active" (used by nav highlighting, section enter animations)
    activeSection: SectionId
    setActiveSection: (section: SectionId) => void

    // Overall scroll progress, normalized 0–1 across the entire page
    scrollProgress: number
    setScrollProgress: (progress: number) => void

    // Currently hovered project id (null when nothing is hovered) — read by both the
    // 3D ProjectsScene (to glow the right card) and ProjectsSection (to show the info panel)
    hoveredProjectId: string | null
    setHoveredProjectId: (id: string | null) => void

    // Currently hovered skill id — same pattern as above, for the Skills orbit system
    hoveredSkillId: string | null
    setHoveredSkillId: (id: string | null) => void

    // Device capability tier, resolved once by useDeviceTier and read everywhere
    deviceTier: DeviceTier
    setDeviceTier: (tier: DeviceTier) => void

    // Whether the user prefers reduced motion (from useReducedMotion)
    reducedMotion: boolean
    setReducedMotion: (value: boolean) => void

    // Whether the preloader has finished — gates the start of the hero entrance animation
    isLoaded: boolean
    setIsLoaded: (value: boolean) => void

    // Custom cursor state: 'default' | 'hover' | 'project' | 'drag'
    cursorState: 'default' | 'hover' | 'project' | 'drag'
    setCursorState: (state: 'default' | 'hover' | 'project' | 'drag') => void
}

export const useUniverseStore = create<UniverseState>((set) => ({
    activeSection: 'hero',
    setActiveSection: (section) => set({ activeSection: section }),

    scrollProgress: 0,
    setScrollProgress: (progress) => set({ scrollProgress: progress }),

    hoveredProjectId: null,
    setHoveredProjectId: (id) => set({ hoveredProjectId: id }),

    hoveredSkillId: null,
    setHoveredSkillId: (id) => set({ hoveredSkillId: id }),

    deviceTier: 'desktop',
    setDeviceTier: (tier) => set({ deviceTier: tier }),

    reducedMotion: false,
    setReducedMotion: (value) => set({ reducedMotion: value }),

    isLoaded: false,
    setIsLoaded: (value) => set({ isLoaded: value }),

    cursorState: 'default',
    setCursorState: (state) => set({ cursorState: state }),
}))