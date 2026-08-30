// src/components/ui/CustomCursor.tsx
// Custom cursor: small glowing dot by default, expands on hover of interactive elements,
// changes state on 3D project hover (via cursorState in the store), subtle click animation.
// Automatically disables itself on touch devices (no pointer:fine support).

import { useEffect, useRef, useState } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'
import { useUniverseStore } from '../../store/useUniverseStore'

export function CustomCursor() {
    const [isTouchDevice, setIsTouchDevice] = useState(true)
    const [isClicking, setIsClicking] = useState(false)
    const cursorState = useUniverseStore((state) => state.cursorState)

    const cursorX = useMotionValue(-100)
    const cursorY = useMotionValue(-100)
    const springX = useSpring(cursorX, { stiffness: 500, damping: 40, mass: 0.5 })
    const springY = useSpring(cursorY, { stiffness: 500, damping: 40, mass: 0.5 })

    const rafRef = useRef<number | undefined>(undefined)

    useEffect(() => {
        const isCoarse = window.matchMedia('(pointer: coarse)').matches
        setIsTouchDevice(isCoarse)
        if (isCoarse) return

        function handlePointerMove(event: PointerEvent) {
            rafRef.current = requestAnimationFrame(() => {
                cursorX.set(event.clientX)
                cursorY.set(event.clientY)
            })
        }

        function handlePointerDown() {
            setIsClicking(true)
        }

        function handlePointerUp() {
            setIsClicking(false)
        }

        window.addEventListener('pointermove', handlePointerMove)
        window.addEventListener('pointerdown', handlePointerDown)
        window.addEventListener('pointerup', handlePointerUp)

        return () => {
            window.removeEventListener('pointermove', handlePointerMove)
            window.removeEventListener('pointerdown', handlePointerDown)
            window.removeEventListener('pointerup', handlePointerUp)
            if (rafRef.current) cancelAnimationFrame(rafRef.current)
        }
    }, [cursorX, cursorY])

    if (isTouchDevice) {
        return null
    }

    const scaleByState: Record<string, number> = {
        default: 1,
        hover: 1.8,
        project: 2.4,
        drag: 1.4,
    }

    const baseScale = scaleByState[cursorState] ?? 1
    const finalScale = isClicking ? baseScale * 0.75 : baseScale

    return (
        <motion.div
            className="pointer-events-none fixed left-0 top-0 z-[100] mix-blend-difference"
            style={{
                x: springX,
                y: springY,
                translateX: '-50%',
                translateY: '-50%',
            }}
            aria-hidden="true"
        >
            <motion.div
                className="rounded-full bg-white"
                animate={{
                    width: cursorState === 'default' ? 10 : 28,
                    height: cursorState === 'default' ? 10 : 28,
                    scale: finalScale,
                }}
                transition={{ type: 'spring', stiffness: 400, damping: 30 }}
            />
        </motion.div>
    )
}