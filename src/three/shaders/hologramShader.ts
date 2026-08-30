// src/three/shaders/hologramShader.ts
// Shader for HolographicPanel: subtle moving scanlines + edge glow, giving floating
// panels a "projected light" feel rather than a plain flat glass material.

import * as THREE from 'three'

export const hologramVertexShader = /* glsl */ `
  varying vec2 vUv;
  varying vec3 vNormal;

  void main() {
    vUv = uv;
    vNormal = normalize(normalMatrix * normal);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`

export const hologramFragmentShader = /* glsl */ `
  uniform float uTime;
  uniform vec3 uColor;
  uniform float uOpacity;
  uniform float uScanlineSpeed;
  uniform float uScanlineDensity;

  varying vec2 vUv;
  varying vec3 vNormal;

  void main() {
    // Moving horizontal scanlines
    float scan = sin((vUv.y * uScanlineDensity) - (uTime * uScanlineSpeed));
    scan = smoothstep(0.85, 1.0, scan) * 0.35;

    // Edge glow: brighter near top/bottom UV edges
    float edge = smoothstep(0.0, 0.08, vUv.y) * smoothstep(1.0, 0.92, vUv.y);
    edge = 1.0 - edge;
    float edgeGlow = pow(edge, 3.0) * 0.5;

    float alpha = uOpacity + scan + edgeGlow;
    gl_FragColor = vec4(uColor, clamp(alpha, 0.0, 1.0));
  }
`

export interface HologramUniforms {
    [uniform: string]: THREE.IUniform
    uTime: THREE.IUniform<number>
    uColor: THREE.IUniform<THREE.Color>
    uOpacity: THREE.IUniform<number>
    uScanlineSpeed: THREE.IUniform<number>
    uScanlineDensity: THREE.IUniform<number>
}

export function createHologramUniforms(
    color: number,
    opacity = 0.12,
    scanlineSpeed = 1.5,
    scanlineDensity = 40
): HologramUniforms {
    return {
        uTime: { value: 0 },
        uColor: { value: new THREE.Color(color) },
        uOpacity: { value: opacity },
        uScanlineSpeed: { value: scanlineSpeed },
        uScanlineDensity: { value: scanlineDensity },
    }
}