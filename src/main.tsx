import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import './styles/globals.css'

// Desactivar restauración automática de scroll por el navegador.
if ('scrollRestoration' in history) {
  history.scrollRestoration = 'manual'
}

// Fuerza el top antes del primer render.
window.scrollTo(0, 0)

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
