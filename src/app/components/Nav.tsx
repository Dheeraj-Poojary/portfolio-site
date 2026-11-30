import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router'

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

export function Nav() {
  const time = useLocalTime()
  const location = useLocation()
  const [hidden, setHidden] = useState(false)

  useEffect(() => {
    let last = window.scrollY
    const onScroll = () => {
      const y = window.scrollY
      setHidden(y > last && y > 160)
      last = y
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const link = (to: string, label: string) => (
    <NavLink
      key={to}
      to={to}
      className={({ isActive }) =>
        cx(
          'link-draw text-[13.5px] transition-colors',
          isActive || (to !== '/' && location.pathname.startsWith(to))
            ? 'text-fg'
            : 'text-muted hover:text-fg',
        )
      }
    >
      {label}
    </NavLink>
  )

  return (
    <header
      className={cx(
        'fixed inset-x-0 top-0 z-40 border-b border-line/60 bg-bg/80 backdrop-blur-md transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]',
        hidden && '-translate-y-full',
      )}
    >
      <div className="mx-auto flex h-16 max-w-[1400px] items-center justify-between px-5 sm:px-8">
        <Link to="/" className="group flex items-center gap-3">
          <span className="grid size-7 place-items-center rounded-[7px] border border-line-strong text-[10px] font-medium tracking-[0.08em] text-accent transition-colors group-hover:border-accent">
            {site.initials}
          </span>
          <span className="hidden text-[14px] font-medium tracking-[-0.01em] sm:inline">{site.name}</span>
        </Link>

        <nav className="flex items-center gap-4 sm:gap-7">
          {link('/#work', 'Work')}
          {link('/about', 'About')}
          <a href={site.resume} className="link-draw hidden text-[13.5px] text-muted transition-colors hover:text-fg sm:block">
            Résumé
          </a>
          <a
            href="#contact"
            className="inline-flex h-9 items-center gap-2 rounded-full border border-line-strong px-4 text-[13px] text-fg transition-colors hover:border-accent hover:text-accent"
          >
            <span className="size-1.5 rounded-full bg-signal" aria-hidden />
            Contact
          </a>
          <span className="mono-label hidden shrink-0 tabular-nums lg:inline">
            {site.utcOffset} · {time}
          </span>
        </nav>
      </div>
    </header>
  )
}
