import { createRoot, hydrateRoot } from 'react-dom/client'
import './styles/globals.css'
import { renderPage } from './App'
import { direction, pathFor, languageFor } from './i18n/config'

const language = languageFor(location.pathname)
document.documentElement.lang = language
document.documentElement.dir = direction(language)
const root = document.getElementById('root')!
const path = location.pathname.replace(/\/?$/, '/')
const page =
  path === pathFor(language) ? 'home' : path === pathFor(language, 'privacy') ? 'privacy' : '404'
void renderPage(language, page).then((content) => {
  if (root.hasChildNodes()) hydrateRoot(root, content)
  else createRoot(root).render(content)
})
