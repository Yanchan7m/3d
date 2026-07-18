import React from 'react'
import { createRoot } from 'react-dom/client'
import { VariantsBoard } from './components/VariantScene.jsx'

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <VariantsBoard />
  </React.StrictMode>,
)
