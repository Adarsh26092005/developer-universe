// src/three/core/Lighting.tsx
// Single global lighting rig used by every scene. Sharing one rig (rather than each
// scene defining its own lights) is what makes DeveloperCore, panels, particles, and
// the background all look like they belong to the same physical space.

import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { theme } from '../../config/theme'
import { useUniverseStore } from '../../store/useUniverseStore'

export function Lighting() {
    const rimLightRef = useRef<THREE.PointLight>(null)
    const deviceTier = useUniverseStore((state) => state.deviceTier)

    // Very subtle idle flicker on the rim light so the scene never feels perfectly static,
    // even when the camera and objects are momentarily still.
    useFrame(({ clock }) => {
        if (!rimLightRef.current) return
        const t = clock.getElapsedTime()
        rimLightRef.current.intensity = 1.4 + Math.sin(t * 0.6) * 0.15
    })

    const enableShadows = deviceTier === 'desktop'

    return (
        <>
            {/* Soft ambient fill so nothing goes pure black */}
            <ambientLight color={theme.three.navy} intensity={0.35} />

            {/* Key light: soft white-blue, gives primary form/shape */}
            <directionalLight
                position={[6, 8, 6]}
                intensity={0.9}
                color={theme.three.white}
                castShadow={enableShadows}
                shadow-mapSize={[1024, 1024]}
            />

            {/* Rim light: cyan-tinted, creates the glowing edge highlight on glass/metal surfaces */}
            <pointLight
                ref={rimLightRef}
                position={[-4, 2, -3]}
                intensity={1.4}
                color={theme.three.cyan}
                distance={18}
                decay={2}
            />

            {/* Fill light: violet-tinted, softens shadows and adds the secondary color accent */}
            <pointLight
                position={[3, -2, 4]}
                intensity={0.8}
                color={theme.three.violet}
                distance={16}
                decay={2}
            />

            {/* Subtle magenta accent, low intensity, positioned behind objects for depth separation */}
            <pointLight
                position={[0, 1, -8]}
                intensity={0.5}
                color={theme.three.magenta}
                distance={20}
                decay={2}
            />
        </>
    )
}