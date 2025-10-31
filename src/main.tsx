import React from 'react'
import ReactDOM from 'react-dom/client'
import './index.css'
import '@fontsource-variable/inter'
import { HelmetProviderRoot } from './providers/HelmetProvider'
import { ThemeProvider } from './providers/ThemeProvider'
import App from './App'

// Respect reduced motion at runtime
const prefersReduced = typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <HelmetProviderRoot>
      <ThemeProvider reduceMotion={prefersReduced}>
        <App />
      </ThemeProvider>
    </HelmetProviderRoot>
  </React.StrictMode>
)
