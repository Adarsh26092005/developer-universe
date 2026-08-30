// src/data/education.ts
// Education timeline entries, ordered newest-first (matches resume convention).
// Marks/CGPA intentionally omitted — EducationSection only renders institution,
// degree, and period.

export interface EducationEntry {
    id: string
    institution: string
    degree: string
    period: string
}

export const education: EducationEntry[] = [
    {
        id: 'cmrit-bangalore',
        institution: 'CMR Institute of Technology, Bangalore',
        degree: 'Bachelor of Technology in Computer Science and Engineering',
        period: 'August 2024 — May 2028',
    },
    {
        id: 'dps-bokaro',
        institution: 'Delhi Public School, Bokaro Steel City',
        degree: 'Senior Secondary Education (Class XII), CBSE',
        period: 'July 2021 — March 2023',
    },
    {
        id: 'dav-khagaria',
        institution: 'DAV Public School, Khagaria',
        degree: 'Secondary Education (Class X), CBSE',
        period: 'April 2019 — March 2021',
    },
]