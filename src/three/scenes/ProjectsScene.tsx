// src/three/scenes/ProjectsScene.tsx
// Composes one GlassCard3D per entry in data/projects.ts, now passing title/number
// so each card renders real text instead of being a blank glass rectangle.

import { useRef } from 'react'
import type { Group } from 'three'
import { sceneLayout } from '../../config/sceneConfig'
import { theme } from '../../config/theme'
import { projects } from '../../data/projects'
import { GlassCard3D } from '../objects/GlassCard3D'

export interface ProjectsSceneProps {
    onProjectSelect?: (slug: string) => void
}

const accentCycle = [theme.three.cyan, theme.three.violet, theme.three.magenta]

export function ProjectsScene({ onProjectSelect }: ProjectsSceneProps) {
    const groupRef = useRef<Group>(null)
    const basePosition = sceneLayout.projects.groupPosition

    return (
        <group ref={groupRef} position={basePosition}>
            {projects.map((project, index) => (
                <GlassCard3D
                    key={project.slug}
                    id={project.slug}
                    position={project.scenePosition}
                    accentColor={accentCycle[index % accentCycle.length]}
                    title={project.title}
                    number={project.number}
                    onSelect={onProjectSelect}
                />
            ))}
        </group>
    )
}