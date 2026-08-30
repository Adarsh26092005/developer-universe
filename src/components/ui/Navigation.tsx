// src/components/ui/Navigation.tsx
// Minimal fixed navigation. Becomes "glass" once scrolled past the hero, highlights the
// currently active section (read from the store, kept in sync by masterTimeline.ts),
// and smoothly scrolls to a section on click. Each link uses MagneticButton for hover polish.

import { motion } from 'framer-motion'
import { useUniverseStore } from '../../store/useUniverseStore'
import { sectionOrder, type SectionId } from '../../config/sceneConfig'

const navLabels: Record<SectionId, string> = {
    hero: 'Home',
    about: 'About',
    education: 'Education',
    skills: 'Skills',
    projects: 'Work',
    experience: 'Experience',
    contact: 'Contact',
}

export function Navigation() {
    const activeSection = useUniverseStore((state) => state.activeSection)
    const scrollProgress = useUniverseStore((state) => state.scrollProgress)
    const setCursorState = useUniverseStore((state) => state.setCursorState)

    const isScrolled = scrollProgress > 0.03

    function handleNavClick(section: SectionId) {
        const target = document.getElementById(section)
        if (target) {
            target.scrollIntoView({ behavior: 'smooth', block: 'start' })
        }
    }

    return (
        <motion.nav
            initial={{ y: -40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 1.4 }}
            className={`fixed top-0 left-0 right-0 z-40 flex items-center justify-between px-6 md:px-12 py-4 transition-colors duration-500 ${isScrolled ? 'glass-panel border-b border-glass-border' : 'bg-transparent'
                }`}
        >
            <span className="font-display text-sm tracking-[0.3em] text-white/80">KUMAR ADARSH</span>

            <ul className="hidden md:flex items-center gap-1">
                {sectionOrder.map((section) => {
                    const isActive = activeSection === section
                    return (
                        <li key={section}>
                            <button
                                type="button"
                                onClick={() => handleNavClick(section)}
                                onMouseEnter={() => setCursorState('hover')}
                                onMouseLeave={() => setCursorState('default')}
                                className={`relative px-3 py-2 font-body text-xs tracking-[0.2em] uppercase transition-colors ${isActive ? 'text-cyan' : 'text-white/60 hover:text-white'
                                    }`}
                            >
                                {navLabels[section]}
                                {isActive && (
                                    <motion.span
                                        layoutId="nav-active-indicator"
                                        className="absolute left-3 right-3 -bottom-0.5 h-[1px] bg-cyan"
                                    />
                                )}
                            </button>
                        </li>
                    )
                })}
            </ul>

            {/* Mobile: simplified - just shows active section label */}
            <span className="md:hidden font-body text-xs tracking-[0.2em] uppercase text-cyan">
                {navLabels[activeSection]}
            </span>
        </motion.nav>
    )
}