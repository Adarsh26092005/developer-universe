// src/components/ui/Preloader.tsx
// Cinematic loading screen shown before the 3D world/HTML content is revealed.
// Simulates/tracks load progress, then plays an exit animation and flips isLoaded
// in the store, which HeroSection listens to in order to kick off heroTextReveal.

import { useEffect, useRef, useState } from 'react'
import { gsap } from '../../animations/gsapConfig'
import { useUniverseStore } from '../../store/useUniverseStore'

export function Preloader() {
    const containerRef = useRef<HTMLDivElement>(null)
    const percentRef = useRef<HTMLSpanElement>(null)
    const [progress, setProgress] = useState(0)
    const setIsLoaded = useUniverseStore((state) => state.setIsLoaded)
    const reducedMotion = useUniverseStore((state) => state.reducedMotion)

    useEffect(() => {
        // Simulated progress — in a later pass this can be wired to real asset load events
        // (e.g. useProgress from drei) once GLTF/texture assets are added.
        const progressObject = { value: 0 }
        const progressTween = gsap.to(progressObject, {
            value: 100,
            duration: reducedMotion ? 0.6 : 2.4,
            ease: 'power2.inOut',
            onUpdate: () => {
                setProgress(Math.round(progressObject.value))
            },
            onComplete: () => {
                playExitAnimation()
            },
        })

        return () => {
            progressTween.kill()
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [])

    function playExitAnimation() {
        if (!containerRef.current) {
            setIsLoaded(true)
            return
        }

        const timeline = gsap.timeline({
            onComplete: () => setIsLoaded(true),
        })

        timeline
            .to(containerRef.current, {
                opacity: 0,
                duration: reducedMotion ? 0.2 : 0.8,
                ease: 'power2.inOut',
            })
            .set(containerRef.current, { display: 'none' })
    }

    return (
        <div
            ref={containerRef}
            className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-void"
            role="status"
            aria-live="polite"
            aria-label="Loading portfolio"
        >
            {/* Faint animated grid backdrop */}
            <div
                className="pointer-events-none absolute inset-0 opacity-20"
                style={{
                    backgroundImage:
                        'linear-gradient(rgba(79, 240, 255, 0.15) 1px, transparent 1px), linear-gradient(90deg, rgba(79, 240, 255, 0.15) 1px, transparent 1px)',
                    backgroundSize: '48px 48px',
                }}
            />

            <div className="relative flex flex-col items-center gap-6">
                <p className="font-display text-sm tracking-[0.4em] text-cyan/80 uppercase">
                    Kumar Adarsh
                </p>

                <span
                    ref={percentRef}
                    className="font-display text-6xl md:text-8xl text-gradient tabular-nums"
                >
                    {progress}%
                </span>

                <div className="h-[2px] w-48 md:w-64 overflow-hidden rounded-full bg-white/10">
                    <div
                        className="h-full bg-gradient-to-r from-cyan via-violet to-magenta transition-[width] duration-100 ease-linear"
                        style={{ width: `${progress}%` }}
                    />
                </div>

                <p className="font-body text-xs tracking-[0.3em] text-white/40 uppercase">
                    Entering the universe
                </p>
            </div>
        </div>
    )
}