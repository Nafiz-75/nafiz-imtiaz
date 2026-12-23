import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'node:path'
import { loadProjects, cardData } from './build/content.mjs'
import { casePage } from './build/case-page.mjs'

function content() {
  let root, strict
  const ID = 'virtual:projects', RID = '\0' + ID
  return {
    name: 'portfolio-content',
    configResolved(c) { root = c.root; strict = c.command === 'build' },
    resolveId: (id) => (id === ID ? RID : undefined),
    load(id) {
      if (id !== RID) return
      const { projects, errors } = loadProjects(root, { strict })
      errors.forEach((e) => this.warn(e))
      return `export default ${JSON.stringify(cardData(projects))}`
    },
    configureServer(server) {
      const dir = path.join(server.config.root, 'content')
      server.watcher.add(dir)
      server.watcher.on('all', (_e, f) => {
        if (!f.startsWith(dir)) return
        const mod = server.moduleGraph.getModuleById(RID)
        if (mod) server.moduleGraph.invalidateModule(mod)
        server.ws.send({ type: 'full-reload' })
      })
      server.middlewares.use((req, res, next) => {
        const slug = req.url?.match(/^\/projects\/([\w-]+)\/(?:\?.*)?$/)?.[1]
        const p = slug && loadProjects(root).projects.find((x) => x.slug === slug && x.status === 'published')
        if (!p) return next()
        res.setHeader('content-type', 'text/html')
        res.end(casePage(p, { head: '<script type="module">import "/src/styles/global.css"</script>' }))
      })
    },
  }
}

export default defineConfig(({ isSsrBuild }) => ({
  base: './',
  plugins: [react(), content()],
  ssr: { noExternal: ['motion', 'framer-motion'] },
  build: {
    target: 'es2022',
    chunkSizeWarningLimit: 600,
    copyPublicDir: !isSsrBuild,
    modulePreload: { polyfill: false },
  },
}))
