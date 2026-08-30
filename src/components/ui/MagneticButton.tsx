// src/components/ui/MagneticButton.tsx
// A button that subtly "pulls" toward the cursor when hovered, within a limited range,
// and springs back to center on mouse leave. Used for primary CTAs (nav items, contact
// CTA, project buttons) to add tactile polish without being gimmicky.

import { useRef, type ReactNode, type ButtonHTMLAttributes } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'
import { useUniverseStore } from '../../store/useUniverseStore'

export interface MagneticButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'onDrag' | 'onDragStart' | 'onDragEnd' | 'onAnimationStart' | 'onAnimationEnd' | 'onAnimationIteration'> {
    children: ReactNode
    strength?: number
    className?: string
}

export function MagneticButton({
    children,
    strength = 0.35,
    className = '',
    onClick,
    ...buttonProps
}: MagneticButtonProps) {
    const buttonRef = useRef<HTMLButtonElement>(null)
    const reducedMotion = useUniverseStore((state) => state.reducedMotion)
    const setCursorState = useUniverseStore((state) => state.setCursorState)

    const x = useMotionValue(0)
    const y = useMotionValue(0)
    const springX = useSpring(x, { stiffness: 300, damping: 20, mass: 0.4 })
    const springY = useSpring(y, { stiffness: 300, damping: 20, mass: 0.4 })

    function handleMouseMove(event: React.MouseEvent<HTMLButtonElement>) {
        if (reducedMotion || !buttonRef.current) return
        const bounds = buttonRef.current.getBoundingClientRect()
        const relativeX = event.clientX - (bounds.left + bounds.width / 2)
        const relativeY = event.clientY - (bounds.top + bounds.height / 2)
        x.set(relativeX * strength)
        y.set(relativeY * strength)
    }

    function handleMouseLeave() {
        x.set(0)
        y.set(0)
        setCursorState('default')
    }

    function handleMouseEnter() {
        setCursorState('hover')
    }

    return (
        <motion.button
            ref={buttonRef}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            onMouseEnter={handleMouseEnter}
            onClick={onClick}
            style={{ x: springX, y: springY }}
            className={`inline-flex items-center justify-center rounded-full border border-glass-border bg-glass px-6 py-3 font-body text-sm tracking-wide text-white backdrop-blur-md transition-colors hover:border-cyan/50 ${className}`}
            {...buttonProps}
        >
            {children}
        </motion.button>
    )
}