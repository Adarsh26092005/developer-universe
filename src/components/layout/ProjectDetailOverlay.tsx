// src/components/layout/ProjectDetailOverlay.tsx
// HTML content shown over ProjectDetailScene when a project is selected from
// ProjectsScene/ProjectsSection. Rendered as a full-screen overlay (not a route change)
// for the in-page "expand" experience described in the architecture; /project/:slug
// (ProjectPage.tsx) reuses the same content for direct/shareable links.

import { motion, AnimatePresence } from 'framer-motion'
import { X } from 'lucide-react'
import { getProjectBySlug } from '../../data/projects'
import { GlassPanel } from '../ui/GlassPanel'
import { MagneticButton } from '../ui/MagneticButton'

export interface ProjectDetailOverlayProps {
    slug: string
    onClose: () => void
}

export function ProjectDetailOverlay({ slug, onClose }: ProjectDetailOverlayProps) {
    const project = getProjectBySlug(slug)

    return (
        <AnimatePresence>
            {project && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.4 }}
                    className="fixed inset-0 z-50 flex items-center justify-center bg-void/80 backdrop-blur-sm px-6"
                    role="dialog"
                    aria-modal="true"
                    aria-label={`${project.title} details`}
                >
                    <motion.div
                        initial={{ opacity: 0, y: 30, scale: 0.96 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 20, scale: 0.96 }}
                        transition={{ duration: 0.4, ease: 'easeOut' }}
                        className="w-full max-w-2xl"
                    >
                        <GlassPanel className="relative p-8 md:p-12" glow="cyan">
                            <button
                                type="button"
                                onClick={onClose}
                                aria-label="Close project details"
                                className="absolute top-5 right-5 flex h-9 w-9 items-center justify-center rounded-full border border-glass-border bg-glass text-white/70 hover:text-white transition-colors"
                            >
                                <X className="h-4 w-4" />
                            </button>

                            <span className="font-display text-xs tracking-[0.3em] text-cyan/70">
                                {project.number}
                            </span>
                            <h2 className="mt-2 font-display text-3xl md:text-4xl text-white">
                                {project.title}
                            </h2>
                            <p className="mt-1 font-body text-xs uppercase tracking-wide text-white/50">
                                {project.category}
                            </p>

                            <p className="mt-6 font-body text-sm leading-relaxed text-white/70">
                                {project.description}
                            </p>

                            <div className="mt-6 flex flex-wrap gap-2">
                                {project.technologies.map((tech) => (
                                    <span
                                        key={tech}
                                        className="rounded-full border border-glass-border bg-glass px-3 py-1 font-body text-[11px] text-white/60"
                                    >
                                        {tech}
                                    </span>
                                ))}
                            </div>

                            <div className="mt-8 flex flex-wrap gap-3">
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
                        </GlassPanel>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    )
}