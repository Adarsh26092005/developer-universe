// src/three/scenes/SkillsScene.tsx
// A central glowing core with technologies orbiting it. The flanking panel now shows
// LeetCode stats (rating + best rank) instead of a generic "SKILLS" label.

import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import type { Group, Mesh } from 'three'
import { sceneLayout } from '../../config/sceneConfig'
import { theme } from '../../config/theme'
import { skills } from '../../data/skills'
import { useUniverseStore } from '../../store/useUniverseStore'
import { damp } from '../../utils/lerp'
import { HolographicPanel } from '../objects/HolographicPanel'

const ORBIT_BASE_RADIUS = 2.6
const ORBIT_RADIUS_VARIANCE = 1.2

interface OrbitingSkillProps {
    id: string
    name: string
    radius: number
    speed: number
    phase: number
    yOffset: number
}

function OrbitingSkill({ id, radius, speed, phase, yOffset }: OrbitingSkillProps) {
    const meshRef = useRef<Mesh>(null)
    const hoveredSkillId = useUniverseStore((state) => state.hoveredSkillId)
    const setHoveredSkillId = useUniverseStore((state) => state.setHoveredSkillId)
    const setCursorState = useUniverseStore((state) => state.setCursorState)
    const reducedMotion = useUniverseStore((state) => state.reducedMotion)

    const isHovered = hoveredSkillId === id

    useFrame(({ clock }, delta) => {
        if (!meshRef.current) return
        const t = reducedMotion ? phase : clock.getElapsedTime() * speed + phase

        meshRef.current.position.x = Math.cos(t) * radius
        meshRef.current.position.z = Math.sin(t) * radius
        meshRef.current.position.y = yOffset + Math.sin(t * 1.5) * 0.15

        const targetScale = isHovered ? 1.8 : 1
        const currentScale = meshRef.current.scale.x
        meshRef.current.scale.setScalar(damp(currentScale, targetScale, 8, delta))
    })

    return (
        <mesh
            ref={meshRef}
            onPointerOver={(event) => {
                event.stopPropagation()
                setHoveredSkillId(id)
                setCursorState('hover')
            }}
            onPointerOut={() => {
                setHoveredSkillId(null)
                setCursorState('default')
            }}
        >
            <sphereGeometry args={[0.12, 16, 16]} />
            <meshStandardMaterial
                color={isHovered ? theme.three.magenta : theme.three.cyan}
                emissive={isHovered ? theme.three.magenta : theme.three.cyan}
                emissiveIntensity={isHovered ? 1.4 : 0.7}
                roughness={0.3}
                metalness={0.4}
            />
        </mesh>
    )
}

export function SkillsScene() {
    const groupRef = useRef<Group>(null)
    const basePosition = sceneLayout.skills.groupPosition

    const orbitConfigs = useMemo(() => {
        return skills.map((skill, index) => {
            const angleStep = (Math.PI * 2) / skills.length
            return {
                id: skill.id,
                name: skill.name,
                radius: ORBIT_BASE_RADIUS + (skill.proficiency / 100) * ORBIT_RADIUS_VARIANCE,
                speed: 0.12 + (index % 3) * 0.04,
                phase: index * angleStep,
                yOffset: ((index % 3) - 1) * 0.5,
            }
        })
    }, [])

    useFrame((_, delta) => {
        if (!groupRef.current) return
        groupRef.current.rotation.y += delta * 0.03
    })

    return (
        <group ref={groupRef} position={basePosition}>
            {/* Central core — smaller/simpler than DeveloperCore, reads as the "hub" */}
            <mesh>
                <icosahedronGeometry args={[0.6, 1]} />
                <meshStandardMaterial
                    color={theme.three.violet}
                    emissive={theme.three.violet}
                    emissiveIntensity={0.6}
                    roughness={0.2}
                    metalness={0.5}
                    wireframe
                />
            </mesh>

            {orbitConfigs.map((config) => (
                <OrbitingSkill key={config.id} {...config} />
            ))}

            {/* LeetCode stats panel */}
            <HolographicPanel
                width={2.2}
                height={1.4}
                position={[-3.2, -1.2, -1]}
                rotation={[0, 0.4, 0]}
                color={theme.three.cyan}
                floatSpeed={0.5}
                label="LEETCODE"
                sublabel="RATING 1698 · BEST RANK 796"
            />
        </group>
    )
}