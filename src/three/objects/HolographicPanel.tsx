// src/three/objects/HolographicPanel.tsx
// Reusable floating glass panel primitive. Used as the 3D "frame" behind About's,
// Education's, and Skills' info blocks.
//
// FIX: label/sublabel vertical offsets were previously fixed constants (0.12 / -0.18)
// regardless of panel height, which caused overlap on taller panels (the "KUMAR ADARSH"
// panel). Offsets now scale with `height` so there's always a proportional gap.

import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Text } from '@react-three/drei'
import * as THREE from 'three'
import { theme } from '../../config/theme'
import { useUniverseStore } from '../../store/useUniverseStore'
import {
    hologramVertexShader,
    hologramFragmentShader,
    createHologramUniforms,
} from '../shaders/hologramShader'

export interface HolographicPanelProps {
    width?: number
    height?: number
    position?: [number, number, number]
    rotation?: [number, number, number]
    color?: number
    floatSpeed?: number
    floatAmplitude?: number
    label?: string
    sublabel?: string
}

export function HolographicPanel({
    width = 2.2,
    height = 1.4,
    position = [0, 0, 0],
    rotation = [0, 0, 0],
    color = theme.three.cyan,
    floatSpeed = 0.6,
    floatAmplitude = 0.08,
    label,
    sublabel,
}: HolographicPanelProps) {
    const groupRef = useRef<THREE.Group>(null)
    const shaderMaterialRef = useRef<THREE.ShaderMaterial>(null)
    const reducedMotion = useUniverseStore((state) => state.reducedMotion)

    const phaseOffset = useMemo(() => Math.random() * Math.PI * 2, [])
    const uniforms = useMemo(() => createHologramUniforms(color, 0.1, 1.4, 36), [color])

    useFrame(({ clock }) => {
        const t = clock.getElapsedTime()

        if (shaderMaterialRef.current) {
            shaderMaterialRef.current.uniforms.uTime.value = t
        }

        if (groupRef.current && !reducedMotion) {
            groupRef.current.position.y = position[1] + Math.sin(t * floatSpeed + phaseOffset) * floatAmplitude
        }
    })

    // Proportional vertical offsets — scales with panel height so label/sublabel
    // never collide, regardless of how tall/short the panel is.
    const labelY = sublabel ? height * 0.18 : 0
    const sublabelY = label ? -height * 0.24 : 0

    return (
        <group ref={groupRef} position={position} rotation={rotation}>
            <mesh>
                <planeGeometry args={[width, height]} />
                <meshPhysicalMaterial
                    color={theme.colors.navyLight}
                    transparent
                    opacity={0.18}
                    roughness={0.15}
                    metalness={0.1}
                    transmission={0.6}
                    side={THREE.DoubleSide}
                />
            </mesh>

            <mesh position={[0, 0, 0.005]}>
                <planeGeometry args={[width, height]} />
                <shaderMaterial
                    ref={shaderMaterialRef}
                    vertexShader={hologramVertexShader}
                    fragmentShader={hologramFragmentShader}
                    uniforms={uniforms}
                    transparent
                    depthWrite={false}
                    side={THREE.DoubleSide}
                />
            </mesh>

            <lineSegments position={[0, 0, 0.006]}>
                <edgesGeometry args={[new THREE.PlaneGeometry(width, height)]} />
                <lineBasicMaterial color={color} transparent opacity={0.4} />
            </lineSegments>

            {label && (
                <Text
                    position={[0, labelY, 0.01]}
                    fontSize={width * 0.1}
                    maxWidth={width * 0.85}
                    color={theme.colors.white}
                    anchorX="center"
                    anchorY="middle"
                    letterSpacing={0.02}
                    textAlign="center"
                >
                    {label}
                </Text>
            )}

            {sublabel && (
                <Text
                    position={[0, sublabelY, 0.01]}
                    fontSize={width * 0.05}
                    maxWidth={width * 0.82}
                    color={theme.colors.cyanSoft}
                    anchorX="center"
                    anchorY="middle"
                    letterSpacing={0.06}
                    textAlign="center"
                    lineHeight={1.3}
                >
                    {sublabel}
                </Text>
            )}
        </group>
    )
}