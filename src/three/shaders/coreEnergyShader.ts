// src/three/shaders/coreEnergyShader.ts
// Custom shader for DeveloperCore's inner energy layer: a pulsing, fresnel-rimmed glow
// that reads as "internal light" rather than a flat emissive material.

import * as THREE from 'three'

export const coreEnergyVertexShader = /* glsl */ `
  varying vec3 vNormal;
  varying vec3 vViewPosition;

  void main() {
    vNormal = normalize(normalMatrix * normal);
    vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
    vViewPosition = -mvPosition.xyz;
    gl_Position = projectionMatrix * mvPosition;
  }
`

export const coreEnergyFragmentShader = /* glsl */ `
  uniform float uTime;
  uniform vec3 uColorA;
  uniform vec3 uColorB;
  uniform float uIntensity;

  varying vec3 vNormal;
  varying vec3 vViewPosition;

  void main() {
    vec3 viewDir = normalize(vViewPosition);
    float fresnel = pow(1.0 - max(dot(viewDir, vNormal), 0.0), 2.5);

    // Slow internal pulse, offset so it never fully dims
    float pulse = 0.6 + 0.4 * sin(uTime * 1.2);

    vec3 color = mix(uColorA, uColorB, fresnel);
    float glow = fresnel * uIntensity * pulse;

    gl_FragColor = vec4(color * glow, glow);
  }
`

export interface CoreEnergyUniforms {
    [uniform: string]: THREE.IUniform
    uTime: THREE.IUniform<number>
    uColorA: THREE.IUniform<THREE.Color>
    uColorB: THREE.IUniform<THREE.Color>
    uIntensity: THREE.IUniform<number>
}

export function createCoreEnergyUniforms(
    colorA: number,
    colorB: number,
    intensity = 1.2
): CoreEnergyUniforms {
    return {
        uTime: { value: 0 },
        uColorA: { value: new THREE.Color(colorA) },
        uColorB: { value: new THREE.Color(colorB) },
        uIntensity: { value: intensity },
    }
}