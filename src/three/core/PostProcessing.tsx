// src/three/core/PostProcessing.tsx
// Composes the full post-processing stack: Bloom, subtle DepthOfField, Vignette,
// very subtle ChromaticAberration, and faint Noise. Entirely skipped on mobile tier
// for performance; Bloom-only-lite on tablet; full stack on desktop.

import { EffectComposer, Bloom, Vignette, ChromaticAberration, Noise, DepthOfField } from '@react-three/postprocessing'
import { BlendFunction } from 'postprocessing'
import { Vector2 } from 'three'
import { theme } from '../../config/theme'
import { qualityTiers } from '../../config/sceneConfig'
import { useUniverseStore } from '../../store/useUniverseStore'

export function PostProcessing() {
    const deviceTier = useUniverseStore((state) => state.deviceTier)
    const reducedMotion = useUniverseStore((state) => state.reducedMotion)
    const settings = qualityTiers[deviceTier]

    // Reduced motion doesn't need to disable post-processing (it's not "motion" in the
    // vestibular sense) but we do simplify it to avoid any flicker-heavy effects.
    if (!settings.enablePostProcessing) {
        return null
    }

    return (
        <EffectComposer multisampling={deviceTier === 'desktop' ? 4 : 0}>
            {settings.enableBloom ? (
                <Bloom
                    intensity={theme.bloom.intensity}
                    luminanceThreshold={theme.bloom.luminanceThreshold}
                    luminanceSmoothing={theme.bloom.luminanceSmoothing}
                    mipmapBlur={theme.bloom.mipmapBlur}
                />
            ) : (
                <></>
            )}

            {deviceTier === 'desktop' ? (
                <DepthOfField
                    focusDistance={0.02}
                    focalLength={0.05}
                    bokehScale={2}
                    height={480}
                />
            ) : (
                <></>
            )}

            <ChromaticAberration
                offset={new Vector2(0.0006, 0.0006)}
                blendFunction={BlendFunction.NORMAL}
                radialModulation={false}
                modulationOffset={0}
            />

            <Vignette eskil={false} offset={0.25} darkness={0.65} />

            <Noise opacity={reducedMotion ? 0.01 : 0.02} blendFunction={BlendFunction.OVERLAY} />
        </EffectComposer>
    )
}