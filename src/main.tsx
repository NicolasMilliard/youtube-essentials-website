import { createRoot, hydrateRoot } from 'react-dom/client'
import './styles/globals.css'
import { renderPage } from './App'
import { languageFor } from './i18n/config'

const language = languageFor(location.pathname)
document.documentElement.lang = language
const root = document.getElementById('root')!
const page = renderPage(language)
if (root.hasChildNodes()) hydrateRoot(root, page)
else createRoot(root).render(page)
