import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.tsx'
import './index.css'
import { saveSite } from './release.ts'
import { loadRobot } from './robot.ts'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
// First the robot, then the copy of the site for later: on slow internet they would hold each other up.
loadRobot()
  .catch(() => {})
  .then(saveSite)
  .catch(console.error)
