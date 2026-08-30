// src/data/achievements.ts
// Achievements/awards list. Rendered as a small strip, typically inside AboutSection
// or ExperienceSection. Add new entries here — no component changes needed.

export interface Achievement {
    id: string
    title: string
    detail?: string
}

export const achievements: Achievement[] = [
    {
        id: 'hackwithinfy-r2',
        title: 'HackWithInfy — Selected for Round 2 (PPI)',
    },
    {
        id: 'hmel-quest-3',
        title: 'HMEL Quest 3.0 — Finalist',
    },
    {
        id: 'mini-project-winner',
        title: 'Mini Project Winner — 1st & 2nd Semester',
    },
    {
        id: 'hackerrank-python',
        title: 'HackerRank — 5 Star Gold Badge in Python',
    },
    {
        id: 'odoo-spit-hackathon',
        title: 'Odoo x SPIT Hackathon — Finalist',
    },
    {
        id: 'ec-learnix-hackathon',
        title: 'Ec-Learnix Hackathon — Finalist',
    },
    {
        id: 'leetcode-contest-rating',
        title: 'LeetCode Contest Rating — 1698',
    },
    {
        id: 'leetcode-weekly-796',
        title: 'LeetCode Weekly Contest Rank — 796',
    },
    {
        id: 'leetcode-weekly-5809',
        title: 'LeetCode Weekly Contest Rank — 5809',
    },
]