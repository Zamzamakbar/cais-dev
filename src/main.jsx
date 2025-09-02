import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'

import QuotationList from './pages/quotation/layouts/list.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <QuotationList />
  </StrictMode>,
)
