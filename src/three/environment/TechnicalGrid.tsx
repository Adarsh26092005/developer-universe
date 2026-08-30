// src/three/environment/TechnicalGrid.tsx
// A subtle floor-plane grid running the length of the journey, giving a "technical
// blueprint" atmosphere without being a literal video-game floor. Very low opacity,
// fades with distance via fog rather than needing its own fade logic.

import { useMemo } from 'react'
import * as THREE from 'three'
import { theme } from '../../config/theme'

interface TechnicalGridProps {
    length?: number
    width?: number
    divisions?: number
}

export function TechnicalGrid({ length = 120, width = 40, divisions = 60 }: TechnicalGridProps) {
    const gridMaterial = useMemo(() => {
        return new THREE.LineBasicMaterial({
            color: new THREE.Color(theme.three.cyan),
            transparent: true,
            opacity: 0.06,
        })
    }, [])

    const gridGeometry = useMemo(() => {
        const points: number[] = []
        const halfWidth = width / 2
        const halfLength = length / 2
        const stepX = width / divisions
        const stepZ = length / divisions

        // Lines running along Z (depth)
        for (let i = 0; i <= divisions; i++) {
            const x = -halfWidth + i * stepX
            points.push(x, 0, -halfLength, x, 0, halfLength)
        }

        // Lines running along X (width) — sparser, just for a subtle cross-hatch
        // Lines running along X (width) — sparser, just for a subtle cross-hatch
        const sparseDivisions = Math.max(1, Math.floor(divisions / 3))
        const sparseStepZ = stepZ * (divisions / sparseDivisions)
        for (let i = 0; i <= sparseDivisions; i++) {
            const z = -halfLength + i * sparseStepZ
            points.push(-halfWidth, 0, z, halfWidth, 0, z)
        }

        const geometry = new THREE.BufferGeometry()
        geometry.setAttribute('position', new THREE.Float32BufferAttribute(points, 3))
        return geometry
    }, [length, width, divisions])

    return (
        <lineSegments
            geometry={gridGeometry}
            material={gridMaterial}
            position={[0, -3.5, -length / 2 + 6]}
        />
    )
}