// src/data/experience.ts
// Timeline entries for the Experience section. Ordered oldest-first; ExperienceSection
// can reverse for display if a newest-first layout is preferred.

export interface ExperienceEntry {
    id: string
    role: string
    organization: string
    period: string // e.g. "2024 — Present"
    summary: string
    highlights: string[]
}

export const experience: ExperienceEntry[] = [
    {
        id: 'freelance-sinha-drug-agency',
        role: 'Freelance Full-Stack Developer',
        organization: 'Sinha Drug Agency (Client Project)',
        period: 'August 2026',
        summary:
            'Delivered a complete stock and billing management system for a real wholesale pharmaceutical business as a paid freelance engagement.',
        highlights: [
            'Batch-wise inventory, sales, purchases, and expiry tracking',
            'JWT auth, multi-tenant isolation, automated PDF invoicing',
        ],
    },
    {
        id: '7webs-internship',
        role: 'Full-Stack Developer Intern',
        organization: '7Webs',
        period: 'August 2026 — Present',
        summary:
            'Currently working as a full-stack development intern, building and shipping production features as part of the team.',
        highlights: [
            'Full-stack feature development in a live team environment',
            'Paid role, ongoing',
        ],
    },
    {
        id: 'club member',
        role: 'Hacker Earth Tech-team Member',
        organization: 'Hacker Earth',
        period: 'September 2025 — Present',
        summary:
            'Currently working as a member and organising the events of club',
        highlights: [
            'organizing the club events',
            'CMRIT',
        ],
    },
]