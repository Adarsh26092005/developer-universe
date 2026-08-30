// src/components/layout/UniverseLayout.tsx
// The top-level layout: mounts the single persistent SceneCanvas behind all HTML
// sections, initializes the device/scroll/reduced-motion hooks, and creates/destroys
// the GSAP masterTimeline that drives the scroll-linked camera journey.

import { useEffect, useRef, useState } from 'react'
import { SceneCanvas } from '../../three/core/SceneCanvas'
import { Navigation } from '../ui/Navigation'
import { CustomCursor } from '../ui/CustomCursor'
import { HeroSection } from '../../sections/HeroSection'
import { AboutSection } from '../../sections/AboutSection'
import { EducationSection } from '../../sections/EducationSection'
import { SkillsSection } from '../../sections/SkillsSection'
import { ProjectsSection } from '../../sections/ProjectsSection'
import { ExperienceSection } from '../../sections/ExperienceSection'
import { ContactSection } from '../../sections/ContactSection'
import { ProjectDetailOverlay } from './ProjectDetailOverlay'
import { useDeviceTier } from '../../hooks/useDeviceTier'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { useScrollProgress } from '../../hooks/useScrollProgress'
import { createMasterTimeline } from '../../animations/masterTimeline'
import { useUniverseStore } from '../../store/useUniverseStore'

export function UniverseLayout() {
    const scrollContainerRef = useRef<HTMLDivElement>(null)
    const [activeProjectSlug, setActiveProjectSlug] = useState<string | null>(null)

    // Initialize global hooks — these write into the zustand store as side effects
    useDeviceTier()
    const reducedMotion = useReducedMotion()
    useScrollProgress()

    const isLoaded = useUniverseStore((state) => state.isLoaded)

    useEffect(() => {
        if (!isLoaded || !scrollContainerRef.current) return

        const { destroy } = createMasterTimeline({
            scrollContainer: scrollContainerRef.current,
            reducedMotion,
        })

        return () => destroy()
    }, [isLoaded, reducedMotion])

    function handleProjectSelect(slug: string) {
        setActiveProjectSlug(slug)
    }

    function handleCloseProjectDetail() {
        setActiveProjectSlug(null)
    }

    return (
        <div ref={scrollContainerRef} className="relative w-full">
            <SceneCanvas activeProjectSlug={activeProjectSlug} onProjectSelect={handleProjectSelect} />

            <CustomCursor />
            <Navigation />

            <main className="relative z-10">
                <HeroSection />
                <AboutSection />
                <EducationSection />
                <SkillsSection />
                <ProjectsSection />
                <ExperienceSection />
                <ContactSection />
            </main>

            {activeProjectSlug && (
                <ProjectDetailOverlay slug={activeProjectSlug} onClose={handleCloseProjectDetail} />
            )}
        </div>
    )
}