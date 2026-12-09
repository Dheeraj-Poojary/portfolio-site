import { ArrowUpRight } from 'lucide-react'
import { useLocation } from 'react-router'

import { site } from '../../data/site'
import { cx } from '../lib/cx'
import { Lines, Reveal } from './motion'
import { useLocalTime } from './Nav'

export function Footer() {
  const time = useLocalTime()
  const { pathname } = useLocation()
  // On the home page the About strip closes the page, so the footer needs no
  // top gap; other pages still need room after their last block.
  const onHome = pathname === '/'

  return (
    <footer
      id="contact"
      className={cx('scroll-mt-24 border-t border-line', onHome ? 'mt-0' : 'mt-32 sm:mt-44')}
    >
      <div className="mx-auto max-w-[1400px] px-5 py-20 sm:px-8 sm:py-28">
        <div className="grid gap-14 lg:grid-cols-[1.15fr_0.85fr] lg:gap-24">
          <div>
            <p className="mono-label">Contact</p>
            <Lines
              as="h2"
              className="font-display mt-6 text-[clamp(44px,7.5vw,112px)]"
              lines={['Let’s talk', 'about data.']}
            />
            <Reveal delay={0.2} className="mt-8 max-w-md text-pretty text-[16px] leading-relaxed text-muted">
              <p>
                I’m {site.availability.toLowerCase()}. If you’re hiring for PostgreSQL, database engineering or
                ETL-heavy data work — in India or with relocation support abroad — I’d like to hear about it.
              </p>
            </Reveal>
            <Reveal delay={0.3} className="mt-9 flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${site.email}`}
                className="inline-flex h-12 items-center gap-2 rounded-full bg-fg px-6 text-[15px] font-medium text-bg transition-colors hover:bg-accent"
              >
                {site.email}
                <ArrowUpRight className="size-4" />
              </a>
              <a
                href={site.resume}
                className="inline-flex h-12 items-center gap-2 rounded-full border border-line-strong px-6 text-[15px] text-fg transition-colors hover:border-fg"
              >
                Résumé
              </a>
            </Reveal>
          </div>

          <Reveal delay={0.15} className="lg:pt-16">
            <dl className="divide-y divide-line border-y border-line text-[14px]">
              <div className="flex items-baseline justify-between gap-6 py-4">
                <dt className="mono-label">Email</dt>
                <dd>
                  <a href={`mailto:${site.email}`} className="link-draw">
                    {site.email}
                  </a>
                </dd>
              </div>
              <div className="flex items-baseline justify-between gap-6 py-4">
                <dt className="mono-label">Phone</dt>
                <dd>
                  <a href={`tel:${site.phoneHref}`} className="link-draw tabular-nums">
                    {site.phone}
                  </a>
                </dd>
              </div>
              <div className="flex items-baseline justify-between gap-6 py-4">
                <dt className="mono-label">LinkedIn</dt>
                <dd>
                  <a
                    href="https://www.linkedin.com/in/dheeraj-poojary-0295552ba/"
                    target="_blank"
                    rel="noreferrer noopener"
                    className="link-draw"
                  >
                    dheeraj-poojary
                  </a>
                </dd>
              </div>
              <div className="flex items-baseline justify-between gap-6 py-4">
                <dt className="mono-label">Location</dt>
                <dd className="text-muted">
                  {site.location} · {time} {site.utcOffset}
                </dd>
              </div>
              <div className="flex items-baseline justify-between gap-6 py-4">
                <dt className="mono-label">Status</dt>
                <dd className="flex items-center gap-2 text-muted">
                  <span className="size-1.5 rounded-full bg-signal" aria-hidden />
                  Open to offers
                </dd>
              </div>
            </dl>
          </Reveal>
        </div>

        <div className="mt-20 flex flex-col gap-4 border-t border-line pt-8 text-[13px] sm:flex-row sm:items-center sm:justify-between">
          <p className="text-faint">
            © {new Date().getFullYear()} {site.name}. Case studies are generalised; no client data is published.
          </p>
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {site.socials.map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  target={s.href.startsWith('http') ? '_blank' : undefined}
                  rel={s.href.startsWith('http') ? 'noreferrer noopener' : undefined}
                  className="link-draw text-muted transition-colors hover:text-fg"
                >
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  )
}
