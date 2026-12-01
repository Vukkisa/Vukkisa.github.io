import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource-variable/geist/index.css'
import '@fontsource-variable/geist-mono/index.css'
import '@fontsource-variable/bricolage-grotesque/index.css'
import '../index.css'
import './hero-lab.css'
import { HeroLab } from './HeroLab'

// Prototype playground entry. Served at /hero-lab/ by `npm run dev`; not part of the production build.
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <HeroLab />
  </StrictMode>,
)
