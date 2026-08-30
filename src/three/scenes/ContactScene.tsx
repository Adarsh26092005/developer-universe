// src/three/scenes/ContactScene.tsx
// The final environment: a glowing torus-knot "terminal" object plus two flanking
// holographic panels — now labeled (previously blank, which read as unfinished UI).

import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import type { Group, Mesh } from 'three'
import { sceneLayout } from '../../config/sceneConfig'
import { theme } from '../../config/theme'
import { HolographicPanel } from '../objects/HolographicPanel'

export function ContactScene() {
    const groupRef = useRef<Group>(null)
    const terminalRef = useRef<Mesh>(null)
    const basePosition = sceneLayout.contact.groupPosition

    useFrame((_, delta) => {
        if (terminalRef.current) {
            terminalRef.current.rotation.y += delta * 0.15
        }
    })

    return (
        <group ref={groupRef} position={basePosition}>
            <mesh ref={terminalRef}>
                <torusKnotGeometry args={[0.6, 0.18, 128, 16]} />
                <meshStandardMaterial
                    color={theme.three.magenta}
                    emissive={theme.three.magenta}
                    emissiveIntensity={0.5}
                    roughness={0.2}
                    metalness={0.6}
                />
            </mesh>

            <HolographicPanel
                width={2.2}
                height={1.2}
                position={[-2.2, 0.8, -1]}
                rotation={[0, 0.3, 0]}
                color={theme.three.cyan}
                label="KUMAR ADARSH"
            />
            <HolographicPanel
                width={2.2}
                height={1.2}
                position={[2.2, -0.6, -1]}
                rotation={[0, -0.3, 0]}
                color={theme.three.violet}
                label="FULL STACK DEVELOPER"
            />
        </group>
    )
}