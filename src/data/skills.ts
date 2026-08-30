// src/data/skills.ts
// Technology list for the Skills orbit system. Each entry gets an instanced node
// orbiting the central core in SkillsScene, and an info panel in SkillsSection on hover.

export interface Skill {
    id: string
    name: string
    category: 'frontend' | 'backend' | 'tooling' | '3d'
    proficiency: number // 0-100, used for orbit radius / node size, not shown as a literal progress bar
    relatedProjectSlugs: string[]
}

export const skills: Skill[] = [
    { id: 'react', name: 'React', category: 'frontend', proficiency: 92, relatedProjectSlugs: ['sinha-drug-agency', 'manuscript-formatting-system'] },
    { id: 'javascript', name: 'JavaScript', category: 'frontend', proficiency: 90, relatedProjectSlugs: ['sinha-drug-agency', 'manuscript-formatting-system'] },
    { id: 'typescript', name: 'TypeScript', category: 'frontend', proficiency: 82, relatedProjectSlugs: [] },
    { id: 'threejs', name: 'Three.js', category: '3d', proficiency: 75, relatedProjectSlugs: [] },
    { id: 'tailwind', name: 'Tailwind CSS', category: 'frontend', proficiency: 88, relatedProjectSlugs: ['sinha-drug-agency', 'manuscript-formatting-system'] },
    { id: 'nodejs', name: 'Node.js', category: 'backend', proficiency: 80, relatedProjectSlugs: ['sinha-drug-agency', 'manuscript-formatting-system'] },
    { id: 'express', name: 'Express.js', category: 'backend', proficiency: 80, relatedProjectSlugs: ['sinha-drug-agency', 'manuscript-formatting-system'] },
    { id: 'nestjs', name: 'Nest.js', category: 'backend', proficiency: 60, relatedProjectSlugs: [] },
    { id: 'mongodb', name: 'MongoDB', category: 'backend', proficiency: 78, relatedProjectSlugs: ['sinha-drug-agency'] },
    { id: 'git', name: 'Git', category: 'tooling', proficiency: 85, relatedProjectSlugs: [] },
    { id: 'github', name: 'GitHub', category: 'tooling', proficiency: 85, relatedProjectSlugs: ['sinha-drug-agency', 'manuscript-formatting-system'] },
]

export function getSkillById(id: string): Skill | undefined {
    return skills.find((skill) => skill.id === id)
}