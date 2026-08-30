// src/App.tsx
// Top-level app component. Replaces the earlier placeholder — now simply provides
// the router (defined in router.tsx) to the whole application. main.tsx renders
// this into #root and is already wired correctly (imports ./styles/index.css).

import { RouterProvider } from 'react-router-dom'
import { router } from './router'

function App() {
  return <RouterProvider router={router} />
}

export default App