// src/three/scenes/HeroScene.tsx
// The opening environment: DeveloperCore front and center, framed by a few subtle
// node-connection clusters. This group sits at sceneLayout.hero's world position
// and the camera starts here on load (see CameraRig + cameraWaypoints.hero).

import { useRef } from 'react'
import type { Group } from 'three'
import { sceneLayout } from '../../config/sceneConfig'
import { DeveloperCore } from '../objects/DeveloperCore'
import { NodeConnections } from '../environment/NodeConnections'

export function HeroScene() {
    const groupRef = useRef<Group>(null)
    const basePosition = sceneLayout.hero.groupPosition

    return (
        <group ref={groupRef} position={basePosition}>
            <DeveloperCore />

            {/* Flanking node clusters for depth and technical atmosphere, kept subtle/off-center */}
            <NodeConnections nodeCount={6} radius={2.2} position={[3.2, 0.5, -1.5]} />
            <NodeConnections nodeCount={6} radius={2.2} position={[-3.4, -0.6, -2]} />
        </group>
    )
}