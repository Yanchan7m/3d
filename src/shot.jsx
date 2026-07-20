import React from 'react'
import { createRoot } from 'react-dom/client'
import VariantScene, { CONFIGS } from './components/VariantScene.jsx'

const clear = CONFIGS.find((c) => c.key === 'clair')

createRoot(document.getElementById('root')).render(
  <div style={{ width: '100vw', height: '100vh', background: '#ffffff' }}>
    <VariantScene config={clear} />
  </div>,
)
