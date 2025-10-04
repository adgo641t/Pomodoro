import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
//import './index.css'
import './pomodoro.css';

import Pomodoro from './pomodoro.tsx';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
   <Pomodoro />
 
  </StrictMode>,
)
