// src/three/objects/GlassCard3D.tsx
// Reusable floating 3D glass card for ProjectsScene. Now renders the project number
// and title directly on the card via drei's Text — previously these cards were
// completely blank (just a border), relying entirely on the separate HTML overlay,
// which is what was showing up as "vacant" glass rectangles when the camera passed near them.

import { useRef, useState, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import { Text } from '@react-three/drei'
import * as THREE from 'three'
import { theme } from '../../config/theme'
import { useUniverseStore } from '../../store/useUniverseStore'
import { damp } from '../../utils/lerp'

export interface GlassCard3DProps {
    id: string
    width?: number
    height?: number
    position?: [number, number, number]
    accentColor?: number
    title?: string
    number?: string
    onSelect?: (id: string) => void
}

export function GlassCard3D({
    id,
    width = 2.4,
    height = 1.5,
    position = [0, 0, 0],
    accentColor = theme.three.cyan,
    title,
    number,
    onSelect,
}: GlassCard3DProps) {
    const groupRef = useRef<THREE.Group>(null)
    const [hovered, setHovered] = useState(false)

    const hoveredProjectId = useUniverseStore((state) => state.hoveredProjectId)
    const setHoveredProjectId = useUniverseStore((state) => state.setHoveredProjectId)
    const setCursorState = useUniverseStore((state) => state.setCursorState)
    const reducedMotion = useUniverseStore((state) => state.reducedMotion)

    const isActiveHover = hovered || hoveredProjectId === id

    const borderGeometry = useMemo(() => new THREE.PlaneGeometry(width, height), [width, height])

    useFrame((_, delta) => {
        if (!groupRef.current) return

        const targetZ = isActiveHover && !reducedMotion ? position[2] + 0.4 : position[2]
        const targetRotX = isActiveHover && !reducedMotion ? -0.08 : 0
        const targetRotY = isActiveHover && !reducedMotion ? 0.08 : 0
        const targetScale = isActiveHover ? 1.05 : 1

        groupRef.current.position.z = damp(groupRef.current.position.z, targetZ, 6, delta)
        groupRef.current.rotation.x = damp(groupRef.current.rotation.x, targetRotX, 6, delta)
        groupRef.current.rotation.y = damp(groupRef.current.rotation.y, targetRotY, 6, delta)

        const currentScale = groupRef.current.scale.x
        const nextScale = damp(currentScale, targetScale, 6, delta)
        groupRef.current.scale.setScalar(nextScale)
    })

    function handlePointerOver(event: THREE.Event) {
        // @ts-expect-error - R3F pointer event has stopPropagation at runtime
        event.stopPropagation?.()
        setHovered(true)
        setHoveredProjectId(id)
        setCursorState('project')
    }

    function handlePointerOut() {
        setHovered(false)
        setHoveredProjectId(null)
        setCursorState('default')
    }

    function handleClick() {
        onSelect?.(id)
    }

    return (
        <group
            ref={groupRef}
            position={position}
            onPointerOver={handlePointerOver}
            onPointerOut={handlePointerOut}
            onClick={handleClick}
        >
            {/* Glass card body */}
            <mesh>
                <planeGeometry args={[width, height]} />
                <meshPhysicalMaterial
                    color={theme.colors.navyLight}
                    transparent
                    opacity={0.22}
                    roughness={0.12}
                    metalness={0.15}
                    transmission={0.55}
                    side={THREE.DoubleSide}
                />
            </mesh>

            {/* Glowing border, brighter on hover */}
            <lineSegments position={[0, 0, 0.006]}>
                <edgesGeometry args={[borderGeometry]} />
                <lineBasicMaterial
                    color={accentColor}
                    transparent
                    opacity={isActiveHover ? 0.9 : 0.35}
                />
            </lineSegments>

            {/* Project number, top-left */}
            {number && (
                <Text
                    position={[-width * 0.38, height * 0.32, 0.01]}
                    fontSize={width * 0.08}
                    color={theme.colors.cyanSoft}
                    anchorX="left"
                    anchorY="middle"
                    letterSpacing={0.05}
                >
                    {number}
                </Text>
            )}

            {/* Project title, centered */}
            {title && (
                <Text
                    position={[0, -height * 0.05, 0.01]}
                    fontSize={width * 0.095}
                    maxWidth={width * 0.85}
                    color={theme.colors.white}
                    anchorX="center"
                    anchorY="middle"
                    textAlign="center"
                    letterSpacing={0.01}
                >
                    {title}
                </Text>
            )}
        </group>
    )
}