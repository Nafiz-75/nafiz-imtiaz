import { renderToString } from 'react-dom/server'
import App from './App'
export const render = () => renderToString(<App />)
export { site, hero } from './data/site'
