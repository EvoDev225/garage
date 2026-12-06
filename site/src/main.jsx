import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { MotionConfig } from 'framer-motion'
import './index.css'
import App from './App.jsx'
import config from './config.js'
import { DemandeProvider } from './demande.jsx'

// Les couleurs de config.js pilotent les variables CSS du thème
const root = document.documentElement
Object.entries(config.couleurs).forEach(([nom, valeur]) => root.style.setProperty(`--c-${nom}`, valeur))

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <MotionConfig reducedMotion="user">
      <DemandeProvider>
        <App />
      </DemandeProvider>
    </MotionConfig>
  </StrictMode>,
)
