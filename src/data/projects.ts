// src/data/projects.ts
// Central project data. Add new projects here — ProjectsScene and ProjectsSection
// both read from this array, so nothing else needs to change to add a project.

export interface Project {
    slug: string
    number: string // display index, e.g. "01"
    title: string
    category: string
    description: string
    technologies: string[]
    githubUrl?: string
    liveUrl?: string
    // World-space position offset for this project's card/scene within ProjectsScene,
    // relative to the section's base group position defined in sceneConfig.ts
    scenePosition: [number, number, number]
}

export const projects: Project[] = [
    {
        slug: 'sinha-drug-agency',
        number: '01',
        title: 'Sinha Drug Agency',
        category: 'Full-Stack Stock & Billing System',
        description:
            'A full-stack stock and billing management system built for a real wholesale pharmaceutical agency — batch-wise inventory, sales, purchases, and medicine expiry tracking. Includes JWT auth, multi-tenant data isolation, automated PDF invoices, GST/discount calculations, low-stock alerts, dashboard analytics, and Excel exports. Delivered as a paid freelance client project.',
        technologies: [
            'React',
            'Tailwind CSS',
            'Node.js',
            'Express.js',
            'MongoDB',
            'Mongoose',
            'JWT',
            'PDFKit',
        ],
        githubUrl: 'https://github.com/Adarsh26092005/sinha-drug-agency',
        liveUrl: 'https://sinha-drug-agency.vercel.app/',
        scenePosition: [-2, 0.5, 0],
    },
    {
        slug: 'manuscript-formatting-system',
        number: '02',
        title: 'ManuscriptAI',
        category: 'AI-Powered Document Formatting',
        description:
            'A full-stack web application integrating Groq Llama 3.3 70B to automatically classify and format raw academic manuscripts into IEEE, APA, Springer, and Elsevier templates — cutting formatting time from 4–6 hours down to under 30 seconds. Features a batch-processing pipeline for up to 10 simultaneous manuscripts with real-time progress tracking, ZIP download, an analytics dashboard with interactive charts, an AI chat assistant, drag-and-drop upload, and dark/light mode. Deployed on Vercel + Render.',
        technologies: [
            'React',
            'Tailwind CSS',
            'Node.js',
            'Express.js',
            'Groq Llama 3.3 70B',
            'Recharts',
        ],
        githubUrl: 'https://github.com/Adarsh26092005/ec',
        liveUrl: 'https://manuscriptai-delta.vercel.app/',
        scenePosition: [2, -0.3, -6],
    },
]

export function getProjectBySlug(slug: string): Project | undefined {
    return projects.find((project) => project.slug === slug)
}