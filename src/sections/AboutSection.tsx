// src/sections/AboutSection.tsx
// HTML overlay content for About. Profile photo now sits top-right of the section
// (small, circular) rather than as a large left-column block, so it reads as a
// signature portrait rather than competing with the bio text for space.

import { SectionHeading } from '../components/ui/SectionHeading'
import { GlassPanel } from '../components/ui/GlassPanel'
import { achievements } from '../data/achievements'

export function AboutSection() {
    return (
        <section
            id="about"
            className="relative flex min-h-screen w-full flex-col justify-center gap-12 px-6 py-24 md:px-16 lg:px-24"
        >
            <div className="relative">

                <SectionHeading
                    number="01"
                    title="About"
                    subtitle="Frontend / Creative Developer based in Bangalore, currently building full-stack products and exploring interactive 3D web experiences."
                />
            </div>

            <div className="grid gap-6 md:grid-cols-2">
                <GlassPanel className="p-6 md:p-8" glow="cyan">
                    <h3 className="font-display text-lg text-white mb-3">Background</h3>
                    <p className="font-body text-sm leading-relaxed text-white/70">
                        I'm a Computer Science undergraduate at CMR Institute of Technology, Bangalore,
                        building production-grade full-stack applications — from a real client's pharmacy
                        billing system to an AI-powered manuscript formatting tool. I care about clean
                        architecture, smooth interaction design, and shipping things that real users
                        actually rely on.
                    </p>
                </GlassPanel>

                <GlassPanel className="p-6 md:p-8" glow="violet">
                    <h3 className="font-display text-lg text-white mb-3">Currently</h3>
                    <p className="font-body text-sm leading-relaxed text-white/70">
                        Working as a Full-Stack Developer Intern at <span className="text-cyan">7Webs</span>,
                        building and shipping features in a live production environment — alongside
                        freelance client work and personal projects exploring AI integration and
                        interactive frontend engineering.
                    </p>
                </GlassPanel>
            </div>

            <div>
                <h3 className="font-display text-sm uppercase tracking-[0.3em] text-white/50 mb-4">
                    Achievements
                </h3>
                <div className="flex flex-wrap gap-3">
                    {achievements.map((achievement) => (
                        <span
                            key={achievement.id}
                            className="rounded-full border border-glass-border bg-glass px-4 py-2 font-body text-xs text-white/70 backdrop-blur-sm"
                        >
                            {achievement.title}
                        </span>
                    ))}
                </div>
            </div>
        </section>
    )
}