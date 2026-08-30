// src/three/scenes/EducationScene.tsx
// Education's 3D environment: a small holographic panel marking the current
// institution, plus an ambient node cluster — kept minimal since the section's
// real content (the timeline) lives in the HTML overlay for readability.

import { useRef } from 'react'
import type { Group } from 'three'
import { sceneLayout } from '../../config/sceneConfig'
import { theme } from '../../config/theme'
import { HolographicPanel } from '../objects/HolographicPanel'
import { NodeConnections } from '../environment/NodeConnections'

export function EducationScene() {
    const groupRef = useRef<Group>(null)
    const basePosition = sceneLayout.education.groupPosition

    return (
        <group ref={groupRef} position={basePosition}>
            <HolographicPanel
                width={2.4}
                height={1.3}
                position={[2.4, 0.6, -1]}
                rotation={[0, -0.3, 0]}
                color={theme.three.cyan}
                floatSpeed={0.45}
                label="CMRIT"
                sublabel="B.TECH · CSE · 2024–2028"
            />

            <NodeConnections nodeCount={6} radius={2.4} position={[-2, -0.4, -2]} />
        </group>
    )
}