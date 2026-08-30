// src/pages/ProjectPage.tsx
// Standalone route for /project/:slug — lets a specific project be shared as a direct
// link (e.g. from a resume or LinkedIn post) without requiring the visitor to scroll
// through the whole single-page experience first. Reuses the same project data and a
// simplified static layout (no 3D canvas here, keeps this route lightweight and fast).

import { useParams, Link, Navigate } from 'react-router-dom'
import { getProjectBySlug } from '../data/projects'
import { GlassPanel } from '../components/ui/GlassPanel'
import { MagneticButton } from '../components/ui/MagneticButton'

export function ProjectPage() {
    const { slug } = useParams<{ slug: string }>()
    const project = slug ? getProjectBySlug(slug) : undefined

    if (!project) {
        return <Navigate to="/" replace />
    }

    return (
        <main className="min-h-screen w-full bg-void px-6 py-16 md:px-16 lg:px-24">
            <Link
                to="/"
                className="inline-block mb-10 font-body text-xs uppercase tracking-[0.2em] text-cyan/70 hover:text-cyan transition-colors"
            >
                ← Back to portfolio
            </Link>

            <GlassPanel className="max-w-3xl p-8 md:p-12" glow="cyan">
                <span className="font-display text-xs tracking-[0.3em] text-cyan/70">
                    {project.number}
                </span>
                <h1 className="mt-2 font-display text-3xl md:text-5xl text-white">{project.title}</h1>
                <p className="mt-2 font-body text-xs uppercase tracking-wide text-white/50">
                    {project.category}
                </p>

                <p className="mt-6 font-body text-base leading-relaxed text-white/70">
                    {project.description}
                </p>

                <div className="mt-6 flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                        <span
                            key={tech}
                            className="rounded-full border border-glass-border bg-glass px-3 py-1 font-body text-xs text-white/60"
                        >
                            {tech}
                        </span>
                    ))}
                </div>

                <div className="mt-8 flex flex-wrap gap-3">
                    {project.liveUrl && (
                        <MagneticButton
                            onClick={() => window.open(project.liveUrl, '_blank', 'noopener,noreferrer')}
                        >
                            Live Demo
                        </MagneticButton>
                    )}
                    {project.githubUrl && (
                        <MagneticButton
                            onClick={() => window.open(project.githubUrl, '_blank', 'noopener,noreferrer')}
                        >
                            GitHub
                        </MagneticButton>
                    )}
                </div>
            </GlassPanel>
        </main>
    )
}
