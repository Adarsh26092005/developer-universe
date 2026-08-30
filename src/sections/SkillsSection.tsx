// src/sections/SkillsSection.tsx
// HTML overlay for Skills. The panel always displays a skill's details — defaulting
// to the first skill in the list when nothing is hovered/focused.

import { SectionHeading } from '../components/ui/SectionHeading'
import { GlassPanel } from '../components/ui/GlassPanel'
import { skills } from '../data/skills'
import { useUniverseStore } from '../store/useUniverseStore'

export function SkillsSection() {
    const hoveredSkillId = useUniverseStore((state) => state.hoveredSkillId)
    const setHoveredSkillId = useUniverseStore((state) => state.setHoveredSkillId)

    const displaySkill = skills.find((skill) => skill.id === hoveredSkillId) ?? skills[0]

    return (
        <section
            id="skills"
            className="relative flex min-h-screen w-full flex-col justify-center gap-12 px-6 py-24 md:px-16 lg:px-24"
        >
            <SectionHeading
                number="03"
                title="Skills"
                subtitle="Technologies orbiting the core — hover a node or a name below to see details."
            />

            <div className="grid gap-8 md:grid-cols-[1fr_320px]">
                <ul className="flex flex-wrap gap-3" role="list">
                    {skills.map((skill) => (
                        <li key={skill.id}>
                            <button
                                type="button"
                                onMouseEnter={() => setHoveredSkillId(skill.id)}
                                onMouseLeave={() => setHoveredSkillId(null)}
                                onFocus={() => setHoveredSkillId(skill.id)}
                                onBlur={() => setHoveredSkillId(null)}
                                className={`rounded-full border px-4 py-2 font-body text-xs uppercase tracking-wide transition-colors ${displaySkill.id === skill.id
                                        ? 'border-cyan bg-cyan/10 text-cyan'
                                        : 'border-glass-border bg-glass text-white/70 hover:text-white'
                                    }`}
                            >
                                {skill.name}
                            </button>
                        </li>
                    ))}
                </ul>

                <GlassPanel className="p-6 min-h-[140px] flex flex-col justify-center" glow="cyan">
                    <h3 className="font-display text-lg text-white mb-1">{displaySkill.name}</h3>
                    <p className="font-body text-xs uppercase tracking-wide text-cyan/70 mb-2">
                        {displaySkill.category}
                    </p>
                    {displaySkill.relatedProjectSlugs.length > 0 ? (
                        <p className="font-body text-xs text-white/50">
                            Used in {displaySkill.relatedProjectSlugs.length} project
                            {displaySkill.relatedProjectSlugs.length > 1 ? 's' : ''}
                        </p>
                    ) : (
                        <p className="font-body text-xs text-white/40">Part of my core toolkit.</p>
                    )}
                </GlassPanel>
            </div>
        </section>
    )
}