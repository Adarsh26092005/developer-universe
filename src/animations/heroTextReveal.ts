// src/animations/heroTextReveal.ts
// Cinematic hero typography reveal: blur -> sharp, opacity, slight Y offset, staggered
// per-character. Called once after the preloader finishes (isLoaded becomes true).
// Exposes a function rather than a self-running timeline so HeroSection controls timing.

import { gsap } from './gsapConfig'

export interface HeroTextRevealTargets {
    nameChars: HTMLElement[] // individual character spans for the name
    roleElement: HTMLElement | null // the "FRONTEND / CREATIVE DEVELOPER" line
    scrollCueElement: HTMLElement | null // the scroll-down indicator
}

export function playHeroTextReveal({ nameChars, roleElement, scrollCueElement }: HeroTextRevealTargets) {
    const timeline = gsap.timeline({ defaults: { ease: 'power3.out' } })

    if (nameChars.length > 0) {
        timeline.fromTo(
            nameChars,
            {
                opacity: 0,
                y: 40,
                filter: 'blur(12px)',
            },
            {
                opacity: 1,
                y: 0,
                filter: 'blur(0px)',
                duration: 1.1,
                stagger: 0.035,
            },
            0.1
        )
    }

    if (roleElement) {
        timeline.fromTo(
            roleElement,
            { opacity: 0, y: 16, letterSpacing: '0.35em' },
            { opacity: 1, y: 0, letterSpacing: '0.15em', duration: 1 },
            0.6
        )
    }

    if (scrollCueElement) {
        timeline.fromTo(
            scrollCueElement,
            { opacity: 0, y: -8 },
            { opacity: 0.7, y: 0, duration: 0.8 },
            1.2
        )
    }

    return timeline
}

/**
 * Splits a plain text string into an array of individually-wrapped character spans,
 * appended into the given container element. Returns the created span elements so
 * they can be passed into playHeroTextReveal as nameChars.
 */
export function splitTextIntoChars(container: HTMLElement, text: string): HTMLElement[] {
    container.innerHTML = ''
    const chars: HTMLElement[] = []

    text.split('').forEach((char) => {
        const span = document.createElement('span')
        span.textContent = char === ' ' ? '\u00A0' : char
        span.style.display = 'inline-block'
        span.style.willChange = 'transform, opacity, filter'
        container.appendChild(span)
        chars.push(span)
    })

    return chars
}