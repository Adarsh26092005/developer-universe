// src/three/scenes/AboutScene.tsx
// About's 3D environment. Cyan panel made taller so "KUMAR ADARSH" / "FULL STACK
// DEVELOPER" no longer overlap (see HolographicPanel's proportional spacing fix).
// Violet panel renamed from "CORE STACK" to "ALL SKILLS" with a fuller tech list.

import { useRef } from 'react'
import type { Group } from 'three'
import { sceneLayout } from '../../config/sceneConfig'
import { theme } from '../../config/theme'
import { HolographicPanel } from '../objects/HolographicPanel'
import { NodeConnections } from '../environment/NodeConnections'

export function AboutScene() {
    const groupRef = useRef<Group>(null)
    const basePosition = sceneLayout.about.groupPosition

    return (
        <group ref={groupRef} position={basePosition}>
            <HolographicPanel
                width={2.8}
                height={1.9}
                position={[-2.8, 0.8, 1.5]}
                rotation={[0, 0.35, 0]}
                color={theme.three.cyan}
                floatSpeed={0.5}
                label="KUMAR ADARSH"
                sublabel="FULL STACK DEVELOPER"
            />
            <HolographicPanel
                width={2.6}
                height={1.7}
                position={[2.6, -0.5, -1]}
                rotation={[0, -0.3, 0]}
                color={theme.three.violet}
                floatSpeed={0.7}
                label="SKILLS"
                sublabel="REACT · NODE · EXPRESS · NEST · MONGODB · TYPESCRIPT · TAILWIND"
            />
            <HolographicPanel
                width={2.2}
                height={1.5}
                position={[0.5, 1.4, -3]}
                rotation={[0, 0.15, 0]}
                color={theme.three.magenta}
                floatSpeed={0.4}
                label="FINALIST"
                sublabel="HACKWITHINFY · HMEL QUEST 3.0 · Odoo x Spit"
            />

            <NodeConnections nodeCount={7} radius={2.8} position={[0, -1, -2]} />
        </group>
    )
}