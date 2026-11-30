import { cloudflare } from '@cloudflare/vite-plugin'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// Two build targets, one source tree.
//
//   bun run build        Sites: dist/client (assets) + dist/portfolio (Worker).
//                        The Cloudflare plugin bundles the Worker that
//                        `deploy.json` uploads.
//
//   bun run build:pages  Cloudflare Pages: static only, straight into
//                        dist/client. No Worker, no workerd, nothing the Pages
//                        build image has to understand beyond a static site.
//
// The plugin is skipped for `vite dev` because the local workerd runtime it
// starts cannot bind on every machine, and during development the app needs no
// bindings — it is static apart from `/api/health`.
export default defineConfig(({ command, mode }) => {
  const pages = mode === 'pages'
  return {
    plugins: [react(), tailwindcss(), ...(command === 'build' && !pages ? [cloudflare()] : [])],
    build: pages ? { outDir: 'dist/client' } : undefined,
    server: { host: '127.0.0.1', port: 5173, strictPort: false },
  }
})
