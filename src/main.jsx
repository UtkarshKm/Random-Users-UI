import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'

import RandomUser from './RandomUser.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RandomUser />
  </StrictMode>,
)
