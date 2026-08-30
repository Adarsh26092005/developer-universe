// src/sections/ProjectsSection.tsx
// HTML overlay for Projects. The 3D GlassCard3D instances in ProjectsScene handle the
// visual/spatial presentation; this section renders the readable content.

import { motion } from 'framer-motion'
import { SectionHeading } from '../components/ui/SectionHeading'
import { GlassPanel } from '../components/ui/GlassPanel'
import { MagneticButton } from '../components/ui/MagneticButton'
import { projects } from '../data/projects'
import { useUniverseStore } from '../store/useUniverseStore'

export function ProjectsSection() {
    const hoveredProjectId = useUniverseStore((state) => state.hoveredProjectId)
    const setHoveredProjectId = useUniverseStore((state) => state.setHoveredProjectId)

    return (
        <section
            id="projects"
            className="relative flex min-h-screen w-full flex-col justify-center gap-12 px-6 py-24 md:px-16 lg:px-24"
        >
            <SectionHeading
                number="04"
                title="Work"
                subtitle="Real, deployed projects — a paid freelance client system and an AI-powered production tool."
            />

            <div className="flex flex-col gap-6">
                {projects.map((project) => {
                    const isActive = hoveredProjectId === project.slug

                    return (
                        <motion.div
                            key={project.slug}
                            onMouseEnter={() => setHoveredProjectId(project.slug)}
                            onMouseLeave={() => setHoveredProjectId(null)}
                            initial={{ opacity: 0, y: 24 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: '-10%' }}
                            transition={{ duration: 0.6 }}
                        >
                            <GlassPanel
                                className="p-6 md:p-8"
                                glow={isActive ? 'cyan' : 'none'}
                            >
                                <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
                                    <div className="flex-1">
                                        <span className="font-display text-xs tracking-[0.3em] text-cyan/60">
                                            {project.number}
                                        </span>
                                        <h3 className="mt-2 font-display text-2xl md:text-3xl text-white">
                                            {project.title}
                                        </h3>
                                        <p className="mt-1 font-body text-xs uppercase tracking-wide text-white/50">
                                            {project.category}
                                        </p>
                                        <p className="mt-4 max-w-2xl font-body text-sm leading-relaxed text-white/70">
                                            {project.description}
                                        </p>

                                        <div className="mt-4 flex flex-wrap gap-2">
                                            {project.technologies.map((tech) => (
                                                <span
                                                    key={tech}
                                                    className="rounded-full border border-glass-border bg-glass px-3 py-1 font-body text-[11px] text-white/60"
                                                >
                                                    {tech}
                                                </span>
                                            ))}
                                        </div>
                                    </div>

                                    <div className="flex shrink-0 flex-row gap-3 md:flex-col">
                                        {project.liveUrl && (
                                            <MagneticButton
                                                onClick={() => window.open(project.liveUrl, '_blank', 'noopener,noreferrer')}
                                                className="text-xs"
                                            >
                                                Live Demo
                                            </MagneticButton>
                                        )}
                                        {project.githubUrl && (
                                            <MagneticButton
                                                onClick={() => window.open(project.githubUrl, '_blank', 'noopener,noreferrer')}
                                                className="text-xs"
                                            >
                                                GitHub
                                            </MagneticButton>
                                        )}
                                    </div>
                                </div>
                            </GlassPanel>
                        </motion.div>
                    )
                })}
            </div>
        </section>
    )
}