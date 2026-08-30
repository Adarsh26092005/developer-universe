// src/three/environment/BackgroundField.tsx
// The base backdrop for the entire journey: a large inverted sphere with a subtle
// navy-to-void gradient, plus scene fog so distant content fades naturally instead
// of popping in/out as the camera travels between sections.

import { useMemo } from 'react'
import * as THREE from 'three'
import { useThree } from '@react-three/fiber'
import { theme } from '../../config/theme'

const gradientVertexShader = /* glsl */ `
  varying vec3 vWorldPosition;
  void main() {
    vec4 worldPosition = modelMatrix * vec4(position, 1.0);
    vWorldPosition = worldPosition.xyz;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`

const gradientFragmentShader = /* glsl */ `
  uniform vec3 uTopColor;
  uniform vec3 uBottomColor;
  varying vec3 vWorldPosition;

  void main() {
    float h = normalize(vWorldPosition).y * 0.5 + 0.5;
    vec3 color = mix(uBottomColor, uTopColor, h);
    gl_FragColor = vec4(color, 1.0);
  }
`

export function BackgroundField() {
    const { scene } = useThree()

    const material = useMemo(() => {
        return new THREE.ShaderMaterial({
            vertexShader: gradientVertexShader,
            fragmentShader: gradientFragmentShader,
            uniforms: {
                uTopColor: { value: new THREE.Color(theme.three.navy) },
                uBottomColor: { value: new THREE.Color(theme.three.void) },
            },
            side: THREE.BackSide,
            depthWrite: false,
        })
    }, [])

    // Attach exponential fog once; every scene benefits without needing its own fog setup.
    useMemo(() => {
        scene.fog = new THREE.FogExp2(theme.three.void, 0.035)
        return () => {
            scene.fog = null
        }
    }, [scene])

    return (
        <mesh material={material} renderOrder={-1}>
            <sphereGeometry args={[80, 32, 32]} />
        </mesh>
    )
}