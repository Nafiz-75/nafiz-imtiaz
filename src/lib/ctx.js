import { createContext, useContext } from 'react'

// `root` is the relative path back to the site root: '' on the home page, '../' elsewhere.
export const Ctx = createContext({ page: 'home', root: '' })
export const useSite = () => {
  const { page, root } = useContext(Ctx)
  return {
    page,
    asset: (p) => root + p.replace(/^\//, ''),
    to: (id) => (id === 'home' ? root || './' : `${root}${id}/`),
  }
}
