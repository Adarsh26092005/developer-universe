// src/three/environment/ParticleField.tsx
// A single instanced particle system spanning the whole camera path (not per-section),
// so particles drift continuously as the user scrolls rather than resetting per scene.
// Particle count scales with device tier via sceneConfig's qualityTiers.

import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { theme } from '../../config/theme'
import { qualityTiers } from '../../config/sceneConfig'
import { useUniverseStore } from '../../store/useUniverseStore'

interface ParticleFieldProps {
    // Total depth (Z-axis span) the particle field covers, should roughly match
    // the full scroll journey length defined in sceneConfig's sceneLayout.
    depth?: number
    spread?: number
}

export function ParticleField({ depth = 110, spread = 14 }: ParticleFieldProps) {
    const deviceTier = useUniverseStore((state) => state.deviceTier)
    const reducedMotion = useUniverseStore((state) => state.reducedMotion)
    const meshRef = useRef<THREE.Points>(null)
    const count = qualityTiers[deviceTier].particleCount

    const { positions, speeds } = useMemo(() => {
        const positions = new Float32Array(count * 3)
        const speeds = new Float32Array(count)

        for (let i = 0; i < count; i++) {
            positions[i * 3 + 0] = (Math.random() - 0.5) * spread * 2
            positions[i * 3 + 1] = (Math.random() - 0.5) * spread * 1.2
            positions[i * 3 + 2] = (Math.random() - 0.5) * depth - depth / 2

            speeds[i] = 0.02 + Math.random() * 0.05
        }

        return { positions, speeds }
    }, [count, depth, spread])

    const material = useMemo(() => {
        return new THREE.PointsMaterial({
            color: new THREE.Color(theme.three.cyanSoft),
            size: 0.035,
            transparent: true,
            opacity: 0.55,
            sizeAttenuation: true,
            depthWrite: false,
            blending: THREE.AdditiveBlending,
        })
    }, [])

    useFrame((_, delta) => {
        if (reducedMotion || !meshRef.current) return

        const positionAttribute = meshRef.current.geometry.attributes.position as THREE.BufferAttribute
        const array = positionAttribute.array as Float32Array

        for (let i = 0; i < count; i++) {
            // Slow upward drift, wraps back to bottom of spread when it exits the top
            array[i * 3 + 1] += speeds[i] * delta
            if (array[i * 3 + 1] > spread * 0.6) {
                array[i * 3 + 1] = -spread * 0.6
            }
        }

        positionAttribute.needsUpdate = true
    })

    return (
        <points ref={meshRef} material={material} frustumCulled={false}>
            <bufferGeometry>
                <bufferAttribute
                    attach="attributes-position"
                    args={[positions, 3]}
                    count={count}
                />
            </bufferGeometry>
        </points>
    )
}