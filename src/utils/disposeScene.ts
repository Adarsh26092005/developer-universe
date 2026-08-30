// src/utils/disposeScene.ts
// Three.js does not garbage-collect GPU resources automatically. These helpers walk a
// scene graph or single object and explicitly dispose geometries, materials, and textures
// to prevent memory leaks when scenes/components unmount or swap.

import * as THREE from 'three'

function disposeMaterial(material: THREE.Material) {
    // Dispose any texture maps attached to the material
    Object.values(material).forEach((value) => {
        if (value instanceof THREE.Texture) {
            value.dispose()
        }
    })
    material.dispose()
}

/**
 * Recursively disposes geometries, materials, and textures for an object and all its children.
 * Call this in a useEffect cleanup / on component unmount for any manually-managed three.js object.
 */
export function disposeObject3D(object: THREE.Object3D): void {
    object.traverse((child) => {
        if (child instanceof THREE.Mesh || child instanceof THREE.Points || child instanceof THREE.Line) {
            if (child.geometry) {
                child.geometry.dispose()
            }

            const material = child.material
            if (Array.isArray(material)) {
                material.forEach(disposeMaterial)
            } else if (material) {
                disposeMaterial(material)
            }
        }
    })
}

/**
 * Disposes every child of a scene without removing the scene object itself.
 * Useful when swapping scene contents but keeping the same THREE.Scene instance.
 */
export function disposeSceneChildren(scene: THREE.Scene): void {
    const children = [...scene.children]
    children.forEach((child) => {
        disposeObject3D(child)
        scene.remove(child)
    })
}