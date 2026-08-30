// src/router.tsx
// Minimal routing: "/" is the full single-page immersive experience (HomePage),
// "/project/:slug" is the lightweight standalone deep-link page (ProjectPage).
// No other routes exist — About/Skills/etc. are sections within HomePage, not routes,
// per the architecture decision to keep the main journey a single continuous page.

import { createBrowserRouter } from 'react-router-dom'
import { HomePage } from './pages/HomePage'
import { ProjectPage } from './pages/ProjectPage'

export const router = createBrowserRouter([
    {
        path: '/',
        element: <HomePage />,
    },
    {
        path: '/project/:slug',
        element: <ProjectPage />,
    },
])