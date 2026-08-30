// src/sections/ContactSection.tsx
// Final section — the "end of the journey" over ContactScene's glowing terminal object.
// Includes the profile photo, direct contact links, a Resume download, and a CTA.

import { motion } from 'framer-motion'
import { Mail, FileText } from 'lucide-react'
import { GlassPanel } from '../components/ui/GlassPanel'
import { MagneticButton } from '../components/ui/MagneticButton'

const CONTACT_EMAIL = 'kumaradarsh26092005@gmail.com'
const GITHUB_URL = 'https://github.com/Adarsh26092005'
const LINKEDIN_URL = 'https://www.linkedin.com/in/kumar-adarsh-b45746348/'
const RESUME_URL = '/resume.pdf'

export function ContactSection() {
    return (
        <section
            id="contact"
            className="relative flex min-h-screen w-full flex-col items-center justify-center gap-10 px-6 py-24 text-center"
        >
            <motion.img
                src="/images/profile.jpg"
                alt="Kumar Adarsh"
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="h-24 w-24 rounded-full border border-glass-border object-cover shadow-[0_0_40px_-10px_rgba(79,240,255,0.5)]"
            />

            <div className="flex flex-col gap-4">
                <span className="font-display text-xs uppercase tracking-[0.3em] text-cyan/70">
                    06 — Contact
                </span>
                <h2 className="font-display text-3xl md:text-5xl font-semibold tracking-tight text-white max-w-2xl">
                    Let's build something extraordinary.
                </h2>
                <p className="font-body text-sm text-white/60 max-w-md mx-auto">
                    Open to freelance work, internships, and interesting collaborations.
                </p>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-4">
                <MagneticButton
                    onClick={() => window.open(`mailto:${CONTACT_EMAIL}`, '_self')}
                    className="px-8 py-4 text-sm"
                >
                    <Mail className="mr-2 h-4 w-4" />
                    Say Hello
                </MagneticButton>

                <MagneticButton
                    onClick={() => window.open(RESUME_URL, '_blank', 'noopener,noreferrer')}
                    className="px-8 py-4 text-sm"
                >
                    <FileText className="mr-2 h-4 w-4" />
                    View Resume
                </MagneticButton>
            </div>

            <div className="flex gap-4">
                <GlassPanel className="p-3">
                    <a
                        href={GITHUB_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="GitHub profile"
                        className="flex h-6 w-6 items-center justify-center text-white/70 hover:text-cyan transition-colors"
                    >
                        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden="true">
                            <path d="M12 .5C5.73.5.98 5.24.98 11.52c0 5.02 3.26 9.28 7.77 10.79.57.1.78-.25.78-.55 0-.27-.01-1.16-.02-2.11-3.16.69-3.83-1.34-3.83-1.34-.52-1.31-1.26-1.66-1.26-1.66-1.03-.7.08-.69.08-.69 1.14.08 1.74 1.17 1.74 1.17 1.01 1.73 2.65 1.23 3.3.94.1-.73.4-1.23.72-1.51-2.52-.29-5.17-1.26-5.17-5.62 0-1.24.44-2.26 1.17-3.06-.12-.29-.51-1.45.11-3.02 0 0 .96-.31 3.15 1.17a10.9 10.9 0 0 1 2.87-.39c.97.01 1.95.13 2.87.39 2.19-1.48 3.15-1.17 3.15-1.17.62 1.57.23 2.73.11 3.02.73.8 1.17 1.82 1.17 3.06 0 4.37-2.65 5.33-5.18 5.61.41.35.77 1.04.77 2.1 0 1.52-.01 2.74-.01 3.11 0 .3.2.66.79.55 4.5-1.51 7.76-5.77 7.76-10.79C23.02 5.24 18.27.5 12 .5Z" />
                        </svg>
                    </a>
                </GlassPanel>

                <GlassPanel className="p-3">
                    <a
                        href={LINKEDIN_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="LinkedIn profile"
                        className="flex h-6 w-6 items-center justify-center text-white/70 hover:text-cyan transition-colors"
                    >
                        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden="true">
                            <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.02-3.03-1.85-3.03-1.85 0-2.14 1.45-2.14 2.94v5.66H9.36V9h3.41v1.56h.05c.47-.9 1.63-1.85 3.36-1.85 3.6 0 4.27 2.37 4.27 5.45v6.29ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.12 20.45H3.56V9h3.56v11.45Z" />
                        </svg>
                    </a>
                </GlassPanel>
            </div>

            <p className="mt-8 font-body text-xs text-white/30">
                © {new Date().getFullYear()} Kumar Adarsh. Built with React, Three.js & GSAP.
            </p>
        </section>
    )
}