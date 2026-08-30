// src/config/theme.ts
// Central color/token source shared between Tailwind classes and three.js materials.
// Keeping these here means the 3D scene's emissive colors always match the UI palette.

export const theme = {
    colors: {
        void: '#05070d',
        voidLight: '#0a0e1a',
        navy: '#0b1220',
        navyLight: '#111b30',
        navyDark: '#060a13',
        cyan: '#4ff0ff',
        cyanSoft: '#8ff6ff',
        violet: '#8b5cf6',
        violetDeep: '#5b21b6',
        magenta: '#e94ff2',
        white: '#f5f7ff',
    },

    // Hex values as numbers, for direct use in three.js materials (e.g. new THREE.Color(theme.three.cyan))
    three: {
        void: 0x05070d,
        navy: 0x0b1220,
        cyan: 0x4ff0ff,
        cyanSoft: 0x8ff6ff,
        violet: 0x8b5cf6,
        violetDeep: 0x5b21b6,
        magenta: 0xe94ff2,
        white: 0xf5f7ff,
    },

    bloom: {
        intensity: 0.85,
        luminanceThreshold: 0.15,
        luminanceSmoothing: 0.4,
        mipmapBlur: true,
    },

    fog: {
        color: 0x05070d,
        near: 8,
        far: 40,
    },

    easing: {
        cinematic: 'power3.inOut',
        smooth: 'power2.out',
        snappy: 'power4.out',
    },
} as const

export type Theme = typeof theme