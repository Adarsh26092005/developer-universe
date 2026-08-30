// src/three/environment/NodeConnections.tsx
// Small glowing "nodes" with connecting lines, scattered near the camera path.
// Reads as a technical network/circuit motif rather than literal decoration —
// used sparingly in About/Skills sections to reinforce the "systems" feel.

import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { theme } from '../../config/theme'

export interface NodeConnectionsProps {
    nodeCount?: number
    radius?: number
    position?: [number, number, number]
}

export function NodeConnections({ nodeCount = 8, radius = 3, position = [0, 0, 0] }: NodeConnectionsProps) {
    const groupRef = useRef<THREE.Group>(null)

    const nodePositions = useMemo(() => {
        const positions: THREE.Vector3[] = []
        for (let i = 0; i < nodeCount; i++) {
            const theta = (i / nodeCount) * Math.PI * 2
            const phi = Math.acos(2 * Math.random() - 1)
            const r = radius * (0.7 + Math.random() * 0.3)

            positions.push(
                new THREE.Vector3(
                    r * Math.sin(phi) * Math.cos(theta),
                    r * Math.sin(phi) * Math.sin(theta) * 0.6,
                    r * Math.cos(phi)
                )
            )
        }
        return positions
    }, [nodeCount, radius])

    const lineGeometry = useMemo(() => {
        const points: number[] = []
        // Connect each node to its two nearest neighbors in the array (simple, cheap web pattern)
        for (let i = 0; i < nodePositions.length; i++) {
            const next = nodePositions[(i + 1) % nodePositions.length]
            const current = nodePositions[i]
            points.push(current.x, current.y, current.z, next.x, next.y, next.z)
        }
        const geometry = new THREE.BufferGeometry()
        geometry.setAttribute('position', new THREE.Float32BufferAttribute(points, 3))
        return geometry
    }, [nodePositions])

    const lineMaterial = useMemo(
        () =>
            new THREE.LineBasicMaterial({
                color: new THREE.Color(theme.three.violet),
                transparent: true,
                opacity: 0.35,
            }),
        []
    )

    const nodeMaterial = useMemo(
        () =>
            new THREE.MeshBasicMaterial({
                color: new THREE.Color(theme.three.cyan),
                transparent: true,
                opacity: 0.9,
            }),
        []
    )

    useFrame(({ clock }) => {
        if (!groupRef.current) return
        // Slow independent rotation so node clusters feel alive without competing with the camera
        groupRef.current.rotation.y = clock.getElapsedTime() * 0.05
    })

    return (
        <group ref={groupRef} position={position}>
            <lineSegments geometry={lineGeometry} material={lineMaterial} />
            {nodePositions.map((pos, index) => (
                <mesh key={index} position={pos} material={nodeMaterial}>
                    <sphereGeometry args={[0.06, 12, 12]} />
                </mesh>
            ))}
        </group>
    )
}