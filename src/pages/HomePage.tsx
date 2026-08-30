// src/pages/HomePage.tsx
// The main, single-page continuous-scroll experience (route "/"). Renders the Preloader
// on top until it finishes, then UniverseLayout (canvas + all sections) underneath.
// The Preloader stays mounted (not conditionally removed) so its own exit animation
// can play — it hides itself via GSAP and flips isLoaded when done (see Preloader.tsx).

import { Preloader } from '../components/ui/Preloader'
import { UniverseLayout } from '../components/layout/UniverseLayout'

export function HomePage() {
    return (
        <>
            <Preloader />
            <UniverseLayout />
        </>
    )
}