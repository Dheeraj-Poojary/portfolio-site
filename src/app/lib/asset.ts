// Files in `public/` are served under the app's base path. On a GitHub Pages
// project site that path is `/portfolio-site/`, so build the URL from
// BASE_URL instead of hard-coding a leading slash.
export function asset(path: string) {
  return `${import.meta.env.BASE_URL.replace(/\/$/, '')}${path}`
}
