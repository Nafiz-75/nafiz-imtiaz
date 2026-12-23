import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import '@fontsource-variable/inter/wght.css'
import './styles/global.css'
import App from './App'

const el = document.getElementById('root')
// Built pages carry their name and root path; the dev server derives them from the URL.
const seg = location.pathname.split('/').filter(Boolean).pop()
const fromUrl = ['work', 'experience', 'profile', 'contact'].includes(seg) ? seg : 'home'
const page = el.dataset.page || fromUrl
const root = el.dataset.root ?? (page === 'home' ? '' : '../')
const app = <StrictMode><App page={page} root={root} /></StrictMode>
el.firstElementChild ? hydrateRoot(el, app) : createRoot(el).render(app)
