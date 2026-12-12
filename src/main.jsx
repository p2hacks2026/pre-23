import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { AuthGate } from './components/AuthGate.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AuthGate>
      {(user, initialMood, applyInitialMood, onInitialMoodApplied) => (
        <App
          user={user}
          initialMood={initialMood}
          applyInitialMood={applyInitialMood}
          onInitialMoodApplied={onInitialMoodApplied}
        />
      )}
    </AuthGate>
  </StrictMode>,
)
