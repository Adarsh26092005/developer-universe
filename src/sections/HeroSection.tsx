// src/sections/HeroSection.tsx

import { useEffect, useRef } from 'react'
import { useUniverseStore } from '../store/useUniverseStore'
import {
    playHeroTextReveal,
    splitTextIntoChars,
} from '../animations/heroTextReveal'

export function HeroSection() {
    const nameContainerRef = useRef<HTMLHeadingElement>(null)
    const roleRef = useRef<HTMLParagraphElement>(null)
    const scrollCueRef = useRef<HTMLDivElement>(null)

    const isLoaded = useUniverseStore((state) => state.isLoaded)
    const hasPlayedRef = useRef(false)

    useEffect(() => {
        if (!isLoaded || hasPlayedRef.current || !nameContainerRef.current) return

        hasPlayedRef.current = true

        const nameChars = splitTextIntoChars(
            nameContainerRef.current,
            'KUMAR ADARSH'
        )

        playHeroTextReveal({
            nameChars,
            roleElement: roleRef.current,
            scrollCueElement: scrollCueRef.current,
        })
    }, [isLoaded])

    return (
        <section
            id="hero"
            className="relative flex min-h-screen w-full flex-col items-center justify-center px-6 text-center"
        >
            {/* Profile Image */}
            <img
                src="/images/profile.jpg"
                alt="Kumar Adarsh"
                className="mb-6 h-48 w-48 rounded-full border border-glass-border object-cover shadow-[0_0_40px_-10px_rgba(79,240,255,0.45)] md:mb-8 md:h-56 md:w-56"
            />

            {/* Name */}
            <h1
                ref={nameContainerRef}
                className="font-display text-4xl font-semibold tracking-tight text-white sm:text-6xl md:text-8xl"
                aria-label="Kumar Adarsh"
            >
                KUMAR ADARSH
            </h1>

            {/* Role */}
            <p
                ref={roleRef}
                className="mt-6 font-body text-sm uppercase tracking-[0.3em] text-cyan/80 md:text-base"
            >
                Frontend / Creative Developer
            </p>

            {/* Scroll Cue */}
            <div
                ref={scrollCueRef}
                className="absolute bottom-10 flex flex-col items-center gap-2 opacity-0"
                aria-hidden="true"
            >
                <span className="font-body text-[10px] uppercase tracking-[0.3em] text-white/40">
                    Scroll
                </span>

                <div className="h-8 w-[1px] bg-gradient-to-b from-white/50 to-transparent" />
            </div>
        </section>
    )
}