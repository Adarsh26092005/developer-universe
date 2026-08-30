// src/animations/gsapConfig.ts
// Registers GSAP plugins once and sets sane global defaults. Import this file (for its
// side effects) before any other file that creates GSAP timelines or ScrollTriggers —
// masterTimeline.ts and heroTextReveal.ts both depend on this having run first.

import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { theme } from '../config/theme'

gsap.registerPlugin(ScrollTrigger)

// Global easing/duration defaults so every tween feels consistent unless overridden.
gsap.defaults({
    ease: theme.easing.smooth,
    duration: 1,
})

// Normalizes ScrollTrigger's internal scroll calculations — helps avoid jank on
// trackpads/high refresh-rate displays, and keeps pinning consistent across browsers.
ScrollTrigger.config({
    ignoreMobileResize: true,
})

export { gsap, ScrollTrigger }