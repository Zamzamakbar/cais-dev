import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import SPKList from './pages/spk/layouts/list.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <SPKList />
  </StrictMode>,
)
