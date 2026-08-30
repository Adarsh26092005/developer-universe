// src/three/core/SceneCanvas.tsx
// The ONE persistent <Canvas>, mounted once in UniverseLayout and kept alive for the
// entire scroll journey. All scenes are mounted simultaneously here, each at its
// own world-space offset (see sceneConfig.sceneLayout) — the camera physically travels
// between them rather than the canvas remounting per-section.

import { Suspense } from 'react'
import { Canvas } from '@react-three/fiber'
import { useUniverseStore } from '../../store/useUniverseStore'
import { qualityTiers } from '../../config/sceneConfig'
import { Lighting } from './Lighting'
import { PostProcessing } from './PostProcessing'
import { CameraRig } from './CameraRig'
import { BackgroundField } from '../environment/BackgroundField'
import { ParticleField } from '../environment/ParticleField'
import { TechnicalGrid } from '../environment/TechnicalGrid'
import { HeroScene } from '../scenes/HeroScene'
import { AboutScene } from '../scenes/AboutScene'
import { EducationScene } from '../scenes/EducationScene'
import { SkillsScene } from '../scenes/SkillsScene'
import { ProjectsScene } from '../scenes/ProjectsScene'
import { ProjectDetailScene } from '../scenes/ProjectDetailScene'
import { ContactScene } from '../scenes/ContactScene'

export interface SceneCanvasProps {
    activeProjectSlug: string | null
    onProjectSelect?: (slug: string) => void
}

export function SceneCanvas({ activeProjectSlug, onProjectSelect }: SceneCanvasProps) {
    const deviceTier = useUniverseStore((state) => state.deviceTier)
    const settings = qualityTiers[deviceTier]

    return (
        <div className="fixed inset-0 -z-10">
            <Canvas
                dpr={settings.dpr}
                gl={{ antialias: false, powerPreference: 'high-performance' }}
                camera={{ fov: 50, near: 0.1, far: 220 }}
                shadows={settings.enableShadows}
            >
                <Suspense fallback={null}>
                    <BackgroundField />
                    <TechnicalGrid length={140} />
                    <ParticleField depth={130} />
                    <Lighting />
                    <CameraRig />

                    <HeroScene />
                    <AboutScene />
                    <EducationScene />
                    <SkillsScene />
                    <ProjectsScene onProjectSelect={onProjectSelect} />
                    <ProjectDetailScene slug={activeProjectSlug} />
                    <ContactScene />

                    <PostProcessing />
                </Suspense>
            </Canvas>
        </div>
    )
}