// src/three/core/CameraRig.tsx
// Owns the camera. Does NOT use OrbitControls (user-draggable orbit would break the
// cinematic feel). Instead: GSAP/ScrollTrigger (via masterTimeline.ts) tweens a target
// position/lookAt object every frame based on scroll; this component blends that target
// with a small mouse-parallax offset and smoothly damps toward the result.

import { useRef, useEffect } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { useMouseParallax } from '../../hooks/useMouseParallax'
import { useUniverseStore } from '../../store/useUniverseStore'
import { damp } from '../../utils/lerp'
import { cameraWaypoints } from '../../config/sceneConfig'

// Mutable object that masterTimeline.ts writes into via GSAP tweens.
// Exported so the animation layer can target it directly without prop drilling.
export const cameraTarget = {
    position: new THREE.Vector3(
        cameraWaypoints.hero.position[0],
        cameraWaypoints.hero.position[1],
        cameraWaypoints.hero.position[2]
    ),
    lookAt: new THREE.Vector3(
        cameraWaypoints.hero.lookAt[0],
        cameraWaypoints.hero.lookAt[1],
        cameraWaypoints.hero.lookAt[2]
    ),
}

const PARALLAX_STRENGTH_X = 0.4
const PARALLAX_STRENGTH_Y = 0.25
const DAMPING_LAMBDA = 4

export function CameraRig() {
    const { camera } = useThree()
    const mousePosition = useMouseParallax()
    const reducedMotion = useUniverseStore((state) => state.reducedMotion)
    const currentLookAt = useRef(new THREE.Vector3().copy(cameraTarget.lookAt))

    // Ensure the camera starts exactly at the hero waypoint on mount, no easing-in from origin.
    useEffect(() => {
        camera.position.copy(cameraTarget.position)
        camera.lookAt(cameraTarget.lookAt)
    }, [camera])

    useFrame((_, delta) => {
        const parallaxX = reducedMotion ? 0 : mousePosition.current.x * PARALLAX_STRENGTH_X
        const parallaxY = reducedMotion ? 0 : mousePosition.current.y * -PARALLAX_STRENGTH_Y

        const desiredX = cameraTarget.position.x + parallaxX
        const desiredY = cameraTarget.position.y + parallaxY
        const desiredZ = cameraTarget.position.z

        camera.position.x = damp(camera.position.x, desiredX, DAMPING_LAMBDA, delta)
        camera.position.y = damp(camera.position.y, desiredY, DAMPING_LAMBDA, delta)
        camera.position.z = damp(camera.position.z, desiredZ, DAMPING_LAMBDA, delta)

        currentLookAt.current.x = damp(currentLookAt.current.x, cameraTarget.lookAt.x, DAMPING_LAMBDA, delta)
        currentLookAt.current.y = damp(currentLookAt.current.y, cameraTarget.lookAt.y, DAMPING_LAMBDA, delta)
        currentLookAt.current.z = damp(currentLookAt.current.z, cameraTarget.lookAt.z, DAMPING_LAMBDA, delta)

        camera.lookAt(currentLookAt.current)
    })

    return null
}