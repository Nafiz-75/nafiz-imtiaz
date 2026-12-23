import { renderToString } from 'react-dom/server'
import App from './App'
export const render = (page, root) => renderToString(<App page={page} root={root} />)
export { pages } from './data/site'
