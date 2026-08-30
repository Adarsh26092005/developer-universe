// src/sections/ExperienceSection.tsx
// Mostly HTML timeline, per architecture notes — dense text plus heavy 3D fights
// readability, so this section relies on layout/typography rather than a dedicated 3D scene.

import { motion } from 'framer-motion'
import { SectionHeading } from '../components/ui/SectionHeading'
import { GlassPanel } from '../components/ui/GlassPanel'
import { experience } from '../data/experience'

export function ExperienceSection() {
    return (
        <section
            id="experience"
            className="relative flex min-h-screen w-full flex-col justify-center gap-12 px-6 py-24 md:px-16 lg:px-24"
        >
            <SectionHeading number="05" title="Experience" />

            <div className="relative flex flex-col gap-8 pl-6 md:pl-10">
                <div className="absolute left-0 top-2 bottom-2 w-[1px] bg-gradient-to-b from-cyan/60 via-violet/40 to-transparent md:left-1" />

                {experience.map((entry, index) => (
                    <motion.div
                        key={entry.id}
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: '-10%' }}
                        transition={{ duration: 0.5, delay: index * 0.1 }}
                        className="relative"
                    >
                        <span className="absolute -left-[27px] top-1.5 h-2.5 w-2.5 rounded-full bg-cyan shadow-[0_0_12px_2px_rgba(79,240,255,0.6)] md:-left-[43px]" />

                        <GlassPanel className="p-6 md:p-8">
                            <div className="flex flex-col gap-1 md:flex-row md:items-baseline md:justify-between">
                                <h3 className="font-display text-xl text-white">{entry.role}</h3>
                                <span className="font-body text-xs uppercase tracking-wide text-cyan/70">
                                    {entry.period}
                                </span>
                            </div>
                            <p className="mt-1 font-body text-sm text-white/50">{entry.organization}</p>
                            <p className="mt-3 font-body text-sm leading-relaxed text-white/70">
                                {entry.summary}
                            </p>
                            <ul className="mt-4 flex flex-col gap-1.5">
                                {entry.highlights.map((highlight) => (
                                    <li
                                        key={highlight}
                                        className="flex items-start gap-2 font-body text-xs text-white/60"
                                    >
                                        <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-violet" />
                                        {highlight}
                                    </li>
                                ))}
                            </ul>
                        </GlassPanel>
                    </motion.div>
                ))}
            </div>
        </section>
    )
}