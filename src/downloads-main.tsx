import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource-variable/familjen-grotesk'
import './index.css'
import DownloadsPage from './DownloadsPage.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <DownloadsPage />
  </StrictMode>,
)
