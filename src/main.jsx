import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource/manufacturing-consent/400.css'
import '@fontsource/pirata-one/400.css'
import '@fontsource-variable/hanken-grotesk'
import './styles.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
