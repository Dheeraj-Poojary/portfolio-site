// Strips files the Sites uploader refuses (hidden files and source maps)
// from the build output, so `deploy.json` can point straight at dist/.
import { readdirSync, rmSync, statSync } from 'node:fs'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'

function clean(dir) {
  for (const name of readdirSync(dir)) {
    const path = join(dir, name)
    if (name.startsWith('.') || name.endsWith('.map')) {
      rmSync(path, { recursive: true, force: true })
      continue
    }
    if (statSync(path).isDirectory()) clean(path)
  }
}

// fileURLToPath keeps Windows paths usable; URL.pathname would yield /C:/…
const dist = fileURLToPath(new URL('../dist', import.meta.url))
clean(dist)

// `public/_redirects` exists for Cloudflare Pages. Sites is a Worker with static
// assets, and its uploader validates that file against a different rule set:
// it rejects these rewrites with "Infinite loop detected in this rule"
// (Cloudflare code 100324). `spa: true` in deploy.json already serves the app
// shell for client routes, so remove the file from the Sites upload only.
// `bun run build:pages` skips this script, so Pages still gets it.
rmSync(join(dist, 'client', '_redirects'), { force: true })
