// src/three/scenes/ProjectDetailScene.tsx
// The "expanded" environment for a single project, entered via camera transition when
// a GlassCard3D in ProjectsScene is clicked. Renders a large centered glass panel that
// acts as the 3D backdrop for ProjectDetailOverlay's HTML content (title, stack, etc.).

import { useRef } from 'react'
import type { Group } from 'three'
import { theme } from '../../config/theme'
import { getProjectBySlug } from '../../data/projects'
import { HolographicPanel } from '../objects/HolographicPanel'
import { NodeConnections } from '../environment/NodeConnections'

export interface ProjectDetailSceneProps {
    slug: string | null
}

export function ProjectDetailScene({ slug }: ProjectDetailSceneProps) {
    const groupRef = useRef<Group>(null)
    const project = slug ? getProjectBySlug(slug) : undefined

    if (!project) {
        return null
    }

    return (
        <group ref={groupRef}>
            <HolographicPanel
                width={4.5}
                height={2.6}
                position={[0, 0, 0]}
                color={theme.three.cyan}
                floatSpeed={0.3}
                floatAmplitude={0.05}
            />

            <NodeConnections nodeCount={10} radius={4} position={[0, 0, -1.5]} />
        </group>
    )
}