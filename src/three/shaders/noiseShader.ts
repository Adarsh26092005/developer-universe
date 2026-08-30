// src/three/shaders/noiseShader.ts
// Very subtle animated grain, used sparingly (e.g. as a full-screen overlay pass or
// blended into background material) to add texture without looking "cheap/gamer neon".

import * as THREE from 'three'

export const noiseVertexShader = /* glsl */ `
  varying vec2 vUv;

  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`

export const noiseFragmentShader = /* glsl */ `
  uniform float uTime;
  uniform float uIntensity;

  varying vec2 vUv;

  float random(vec2 st) {
    return fract(sin(dot(st.xy, vec2(12.9898, 78.233))) * 43758.5453123);
  }

  void main() {
    vec2 uv = vUv * vec2(1000.0, 1000.0);
    float noise = random(uv + fract(uTime));
    gl_FragColor = vec4(vec3(noise), uIntensity);
  }
`

export interface NoiseUniforms {
    [uniform: string]: THREE.IUniform
    uTime: THREE.IUniform<number>
    uIntensity: THREE.IUniform<number>
}

export function createNoiseUniforms(intensity = 0.035): NoiseUniforms {
    return {
        uTime: { value: 0 },
        uIntensity: { value: intensity },
    }
}

// Convenience: a ready-to-use ShaderMaterial for a full-screen or panel-level grain overlay.
export function createNoiseMaterial(intensity = 0.035): THREE.ShaderMaterial {
    return new THREE.ShaderMaterial({
        vertexShader: noiseVertexShader,
        fragmentShader: noiseFragmentShader,
        uniforms: createNoiseUniforms(intensity),
        transparent: true,
        depthWrite: false,
    })
}