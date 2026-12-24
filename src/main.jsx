import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import '@fontsource-variable/big-shoulders'
import '@fontsource-variable/commissioner'
import './index.css'
import App from './App.jsx'

const root = document.getElementById('root')
const app = (
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
)

/* scripts/prerender.mjs writes each public page's full HTML into #root and names the page in
   data-page ("*" is the not-found page). React takes over that HTML when it belongs to this
   address; anywhere else (npm run dev, /admin) it renders from scratch. */
const here = window.location.pathname.replace(/(.)\/+$/, '$1')
if (root.dataset.page === here || root.dataset.page === '*') {
  hydrateRoot(root, app)
} else {
  root.textContent = ''
  createRoot(root).render(app)
}
