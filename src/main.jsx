import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import '@fontsource-variable/inter/wght.css'
import './styles/global.css'
import App from './App'

const root = document.getElementById('root')
const app = <StrictMode><App /></StrictMode>
// The production build ships prerendered HTML; dev starts empty.
root.firstElementChild ? hydrateRoot(root, app) : createRoot(root).render(app)
