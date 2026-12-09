import { useEffect, useState } from 'react'
import { ArrowRight } from 'lucide-react'
import { Link, useLocation } from 'react-router'

import { site } from '../../data/site'
import { cx } from '../lib/cx'

export function useLocalTime() {
  const [time, setTime] = useState('')
  useEffect(() => {
    const tick = () =>
      setTime(
        new Intl.DateTimeFormat('en-GB', {
          hour: '2-digit',
          minute: '2-digit',
          timeZone: site.timezone,
        }).format(new Date()),
      )
    tick()
    const id = window.setInterval(tick, 30_000)
    return () => window.clearInterval(id)
  }, [])
  return time
}

const links = [
  { to: '/', label: 'Overview' },
  { to: '/#expertise', label: 'Expertise' },
  { to: '/#projects', label: 'Projects' },
  { to: '/about', label: 'About' },
  { to: '/#contact', label: 'Contact' },
]

export function Nav() {
  const { pathname } = useLocation()
  const [hidden, setHidden] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    let last = window.scrollY
    const onScroll = () => {
      const y = window.scrollY
      setHidden(y > last && y > 160)
      last = y
      if (y <= 160) setOpen(false)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => setOpen(false), [pathname])

  const isActive = (to: string) => (to === '/' ? pathname === '/' : pathname === to.replace('/#', '/'))

  return (
    <header
      className={cx(
        'fixed inset-x-0 top-0 z-40 border-b border-white/10 bg-[#050d1f]/85 backdrop-blur-xl transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]',
        hidden && '-translate-y-full',
      )}
    >
      <div className="mx-auto flex h-[72px] max-w-[1400px] items-center justify-between gap-4 px-5 sm:px-8">
        <Link to="/" className="flex min-w-0 items-center gap-3" aria-label={`${site.name} — home`}>
          <span className="grid size-9 shrink-0 place-items-center rounded-[9px] bg-gradient-to-br from-[#3fa9ff] to-[#1a63c8] text-[13px] font-bold text-white shadow-[0_0_26px_-6px_rgba(63,169,255,0.95)]">
            {site.initials}
          </span>
          <span className="hidden h-6 w-px bg-white/20 sm:block" aria-hidden />
          <span className="truncate text-[15.5px] font-semibold tracking-[-0.01em] text-white">{site.name}</span>
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-1 rounded-full border border-white/10 bg-white/[0.04] p-1 md:flex">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              aria-current={isActive(l.to) ? 'page' : undefined}
              className={cx(
                'rounded-full px-4 py-1.5 text-[13.5px] transition-colors',
                isActive(l.to)
                  ? 'border border-accent/60 bg-white/[0.07] text-white'
                  : 'border border-transparent text-white/70 hover:text-white',
              )}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href="#contact"
            className="hidden items-center gap-2 rounded-full border border-signal/50 bg-signal/10 px-4 py-2 text-[12.5px] font-medium text-[#b7f5df] transition hover:border-signal sm:inline-flex"
          >
            <span className="size-2 rounded-full bg-signal shadow-[0_0_10px_rgba(52,211,153,0.9)]" aria-hidden />
            Open to Opportunities
            <ArrowRight className="size-3.5" />
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            className="grid size-9 place-items-center rounded-lg border border-white/15 text-white md:hidden"
          >
            <span className="sr-only">{open ? 'Close menu' : 'Open menu'}</span>
            <svg viewBox="0 0 20 20" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.6">
              {open ? <path d="M5 5l10 10M15 5 5 15" /> : <path d="M3 6h14M3 10h14M3 14h14" />}
            </svg>
          </button>
        </div>
      </div>

      {open ? (
        <nav id="mobile-nav" aria-label="Main" className="border-t border-white/10 bg-[#050d1f]/98 px-5 pb-4 md:hidden">
          <ul className="flex flex-col">
            {links.map((l) => (
              <li key={l.to}>
                <Link
                  to={l.to}
                  className="block border-b border-white/8 py-3 text-[14px] text-white/80 last:border-0"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      ) : null}
    </header>
  )
}
