import { cloudflare } from '@cloudflare/vite-plugin'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// The Cloudflare plugin produces the Worker bundle that `deploy.json` uploads,
// and it only runs for `vite build`. The local workerd runtime it starts for
// `vite dev` cannot bind on every machine, and this site needs no bindings
// during development — the app is static apart from `/api/health`.
export default defineConfig(({ command }) => ({
  plugins: [react(), tailwindcss(), ...(command === 'build' ? [cloudflare()] : [])],
  server: { host: '127.0.0.1', port: 5173, strictPort: false },
}))
