import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)

// 書体は後から読み込む。届くまでは端末の書体で表示されるので、最初の表示を待たせない
import('./fonts')
