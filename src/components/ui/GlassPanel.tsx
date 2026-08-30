// src/components/ui/GlassPanel.tsx
// Reusable HTML/CSS glassmorphism container for UI content (nav, info cards, contact
// form, etc). Distinct from the 3D GlassCard3D/HolographicPanel — this is plain DOM,
// used wherever real, readable HTML content needs a glass-styled backdrop.

import type { HTMLAttributes, ReactNode } from 'react'

export interface GlassPanelProps extends HTMLAttributes<HTMLDivElement> {
    children: ReactNode
    className?: string
    glow?: 'none' | 'cyan' | 'violet' | 'magenta'
}

const glowClassMap: Record<NonNullable<GlassPanelProps['glow']>, string> = {
    none: '',
    cyan: 'shadow-[0_0_40px_-12px_rgba(79,240,255,0.35)]',
    violet: 'shadow-[0_0_40px_-12px_rgba(139,92,246,0.35)]',
    magenta: 'shadow-[0_0_40px_-12px_rgba(233,79,242,0.35)]',
}

export function GlassPanel({ children, className = '', glow = 'none', ...rest }: GlassPanelProps) {
    return (
        <div
            className={`glass-panel rounded-2xl ${glowClassMap[glow]} ${className}`}
            {...rest}
        >
            {children}
        </div>
    )
}