// src/components/ui/SectionHeading.tsx
// Reusable section heading used at the top of About/Skills/Projects/Experience/Contact.
// Includes an optional numbered label (e.g. "02") for the editorial/agency feel, and
// animates in via Framer Motion's viewport-triggered animation (independent of the
// GSAP master timeline, per the animation architecture split).

import { motion } from 'framer-motion'

export interface SectionHeadingProps {
    number?: string
    title: string
    subtitle?: string
    align?: 'left' | 'center'
}

export function SectionHeading({ number, title, subtitle, align = 'left' }: SectionHeadingProps) {
    const alignmentClass = align === 'center' ? 'items-center text-center' : 'items-start text-left'

    return (
        <div className={`flex flex-col gap-3 ${alignmentClass}`}>
            {number && (
                <motion.span
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-10%' }}
                    transition={{ duration: 0.5 }}
                    className="font-display text-sm tracking-[0.3em] text-cyan/70"
                >
                    {number}
                </motion.span>
            )}

            <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-10%' }}
                transition={{ duration: 0.6, delay: 0.05 }}
                className="font-display text-3xl md:text-5xl font-semibold tracking-tight text-white"
            >
                {title}
            </motion.h2>

            {subtitle && (
                <motion.p
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-10%' }}
                    transition={{ duration: 0.6, delay: 0.1 }}
                    className="max-w-xl font-body text-base text-white/60"
                >
                    {subtitle}
                </motion.p>
            )}
        </div>
    )
}