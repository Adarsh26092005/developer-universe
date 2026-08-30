// src/three/objects/DeveloperCore.tsx
// The central "creative-tech core" — replaces the old astronaut-helmet idea entirely.
// Procedural (no GLB needed for v1): a glass outer shell around a custom-shader energy
// core, with a fine wireframe cage rotating independently for a "technical device" feel.
// Reacts to mouse parallax and rotates slowly on its own.

import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { MeshTransmissionMaterial } from '@react-three/drei'
import * as THREE from 'three'
import { theme } from '../../config/theme'
import { qualityTiers } from '../../config/sceneConfig'
import { useUniverseStore } from '../../store/useUniverseStore'
import { useMouseParallax } from '../../hooks/useMouseParallax'
import {
    coreEnergyVertexShader,
    coreEnergyFragmentShader,
    createCoreEnergyUniforms,
} from '../shaders/coreEnergyShader'
import { damp } from '../../utils/lerp'

export function DeveloperCore() {
    const groupRef = useRef<THREE.Group>(null)
    const cageRef = useRef<THREE.Mesh>(null)
    const energyMaterialRef = useRef<THREE.ShaderMaterial>(null)

    const deviceTier = useUniverseStore((state) => state.deviceTier)
    const reducedMotion = useUniverseStore((state) => state.reducedMotion)
    const mousePosition = useMouseParallax()
    const segments = qualityTiers[deviceTier].coreSegments

    const energyUniforms = useMemo(
        () => createCoreEnergyUniforms(theme.three.cyan, theme.three.violet, 1.3),
        []
    )

    useFrame(({ clock }, delta) => {
        const t = clock.getElapsedTime()

        if (energyMaterialRef.current) {
            energyMaterialRef.current.uniforms.uTime.value = t
        }

        if (groupRef.current) {
            // Slow constant idle rotation
            groupRef.current.rotation.y += delta * 0.12

            // Subtle mouse-reactive tilt, damped for smoothness, skipped under reduced motion
            const targetTiltX = reducedMotion ? 0 : mousePosition.current.y * 0.15
            const targetTiltZ = reducedMotion ? 0 : -mousePosition.current.x * 0.15

            groupRef.current.rotation.x = damp(groupRef.current.rotation.x, targetTiltX, 3, delta)
            groupRef.current.rotation.z = damp(groupRef.current.rotation.z, targetTiltZ, 3, delta)
        }

        if (cageRef.current) {
            // Independent counter-rotation for the wireframe cage — reads as a mechanical shell
            cageRef.current.rotation.y -= delta * 0.06
            cageRef.current.rotation.x += delta * 0.03
        }
    })

    return (
        <group ref={groupRef}>
            {/* Inner energy core: custom shader, additive glow */}
            <mesh>
                <icosahedronGeometry args={[0.9, 2]} />
                <shaderMaterial
                    ref={energyMaterialRef}
                    vertexShader={coreEnergyVertexShader}
                    fragmentShader={coreEnergyFragmentShader}
                    uniforms={energyUniforms}
                    transparent
                    depthWrite={false}
                    blending={THREE.AdditiveBlending}
                />
            </mesh>

            {/* Outer glass shell */}
            <mesh>
                <icosahedronGeometry args={[1.3, Math.max(2, Math.floor(segments / 16))]} />
                <MeshTransmissionMaterial
                    thickness={0.4}
                    roughness={0.05}
                    transmission={1}
                    ior={1.4}
                    chromaticAberration={0.03}
                    backside
                    color={theme.colors.cyanSoft}
                />
            </mesh>

            {/* Outer wireframe cage — technical/device feel, rotates independently */}
            <mesh ref={cageRef}>
                <icosahedronGeometry args={[1.6, 1]} />
                <meshBasicMaterial
                    color={theme.three.violet}
                    wireframe
                    transparent
                    opacity={0.25}
                />
            </mesh>
        </group>
    )
}