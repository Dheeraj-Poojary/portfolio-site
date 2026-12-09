import { motion } from 'motion/react'
import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router'

import { principles, projects, site, specialisms, skillGroups } from '../../data/site'
import { Lines, Reveal } from '../components/motion'
import { WorkCard } from '../components/WorkCard'
import { useLocalTime } from '../components/Nav'

const ease = [0.22, 1, 0.36, 1] as const

// The hero sets the name at up to 190px per line, so break it into as few lines
// as possible: two words on two lines, and a name with a middle initial as
// “Dheeraj B” / “Poojary” rather than leaving the initial alone on a line.
const nameWords = site.name.split(' ')
const nameLines =
  nameWords.length > 2 ? [nameWords.slice(0, -1).join(' '), nameWords[nameWords.length - 1]] : nameWords

export function Home() {
  const time = useLocalTime()

  return (
    <>
      {/* Hero */}
      <section className="relative flex min-h-[100svh] flex-col justify-between overflow-hidden pt-24">
        <HeroField />
        <SpecPanel />
        <div className="relative mx-auto flex w-full max-w-[1400px] items-center justify-between px-5 sm:px-8">
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="mono-label"
          >
            PostgreSQL / Database Engineering
          </motion.p>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="mono-label hidden items-center gap-2 sm:flex"
          >
            <span className="size-1.5 rounded-full bg-signal" aria-hidden />
            {site.availability}
          </motion.p>
        </div>

        <div className="relative mx-auto w-full max-w-[1400px] px-5 pb-8 sm:px-8">
          <h1 className="font-display text-[clamp(58px,12.5vw,190px)]">
            {nameLines.map((word, i, all) => (
              <span key={word} className="block overflow-hidden pb-[0.06em] -mb-[0.06em]">
                <motion.span
                  className="block"
                  initial={{ y: '110%' }}
                  animate={{ y: 0 }}
                  transition={{ duration: 1.1, delay: 0.15 + i * 0.1, ease }}
                >
                  {/* The trailing space keeps the heading's text content — and
                      so its accessible name — “Dheeraj B Poojary”, not one word. */}
                  {word}
                  {i < all.length - 1 ? ' ' : ''}
                </motion.span>
              </span>
            ))}
          </h1>

          <div className="mt-10 grid gap-8 border-t border-line pt-7 lg:grid-cols-[1.05fr_1fr] lg:gap-16">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.6, ease }}
            >
              <p className="font-display max-w-[15ch] text-balance text-[clamp(26px,3.6vw,44px)] leading-[1.08]">
                {site.statement}
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.72, ease }}
              className="flex flex-col gap-6"
            >
              <p className="max-w-md text-pretty text-[15.5px] leading-relaxed text-muted">{site.intro}</p>
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href="#work"
                  className="inline-flex h-11 items-center gap-2 rounded-full bg-fg px-5 text-[14px] font-medium text-bg transition-colors hover:bg-accent"
                >
                  Read the case studies
                  <ArrowUpRight className="size-4" />
                </a>
                <a
                  href={site.resume}
                  className="inline-flex h-11 items-center rounded-full border border-line-strong px-5 text-[14px] text-fg transition-colors hover:border-fg"
                >
                  Résumé
                </a>
                <a
                  href={`mailto:${site.email}`}
                  className="link-draw text-[14px] text-muted transition-colors hover:text-fg"
                >
                  {site.email}
                </a>
              </div>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.95 }}
            className="mono-label mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-5"
          >
            <span>
              {site.location} · {time} {site.utcOffset}
            </span>
            <span className="hidden sm:inline">Enterprise smart metering &amp; utility platforms</span>
            <span>Scroll</span>
          </motion.div>
        </div>
      </section>

      {/* Marquee */}
      <div className="overflow-hidden border-y border-line py-4" aria-hidden>
        <ul className="font-display flex w-max animate-marquee items-center gap-8 whitespace-nowrap text-[22px] text-fg/45 sm:text-[26px]">
          {[...site.marquee, ...site.marquee].map((item, i) => (
            <li key={i} className="flex items-center gap-8">
              {item}
              <span className="size-1 rounded-full bg-accent/70" />
            </li>
          ))}
        </ul>
      </div>

      {/* Selected work */}
      <section id="work" className="mx-auto max-w-[1400px] scroll-mt-24 px-5 pt-24 sm:px-8 sm:pt-32">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="mono-label">Case studies</p>
            <Lines
              as="h2"
              className="font-display mt-4 text-[clamp(36px,5.5vw,64px)]"
              lines={['Selected work']}
            />
          </div>
          <Reveal className="mono-label hidden text-right sm:block">
            {projects.length} case studies
            <span className="mt-1 block text-faint">2024 — 2026 · generalised</span>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-x-6 gap-y-14 md:grid-cols-2 lg:gap-x-8 lg:gap-y-20">
          {projects.map((p, i) => (
            <WorkCard key={p.slug} project={p} index={i} />
          ))}
        </div>
      </section>

      {/* Specialisms */}
      <section className="mx-auto max-w-[1400px] px-5 pt-28 sm:px-8 sm:pt-40">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.6fr] lg:gap-20">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <p className="mono-label">Specialisation</p>
            <Lines
              as="h2"
              className="font-display mt-4 text-[clamp(32px,4.4vw,52px)]"
              lines={['Four things', 'I do properly']}
            />
            <Reveal delay={0.1} className="mt-5 max-w-xs text-[15px] leading-relaxed text-muted">
              Most of my work is two of these at once — the query and the pipeline that feeds it.
            </Reveal>
            <Reveal delay={0.2} className="mt-6">
              <Link to="/about" className="link-draw inline-flex items-center gap-1.5 text-[14px] font-medium">
                Full skill breakdown
                <ArrowUpRight className="size-4" />
              </Link>
            </Reveal>
          </div>

          <ul className="grid gap-px overflow-hidden rounded-card border border-line bg-line sm:grid-cols-2">
            {specialisms.map((s, i) => (
              <li key={s.title} className="group bg-bg p-6 transition-colors duration-500 hover:bg-surface sm:p-8">
                <Reveal delay={i * 0.05}>
                  <div className="flex items-baseline justify-between">
                    <span className="mono-label tabular-nums text-faint">{s.index}</span>
                    <span className="h-px w-8 bg-line-strong transition-all duration-500 group-hover:w-14 group-hover:bg-accent" />
                  </div>
                  <h3 className="font-display mt-5 text-[24px] sm:text-[27px]">{s.title}</h3>
                  <p className="mt-3 text-pretty text-[14.5px] leading-relaxed text-muted">{s.body}</p>
                  <ul className="mt-5 flex flex-wrap gap-1.5">
                    {s.tools.map((t) => (
                      <li
                        key={t}
                        className="rounded-full border border-line px-2.5 py-1 font-mono text-[10.5px] tracking-[0.04em] text-faint"
                      >
                        {t}
                      </li>
                    ))}
                  </ul>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* How I work */}
      <section className="mx-auto max-w-[1400px] px-5 pt-28 sm:px-8 sm:pt-40">
        <div className="rounded-card border border-line bg-surface/60 px-6 py-12 sm:px-12 sm:py-16">
          <p className="mono-label">How I work</p>
          <div className="mt-8 grid gap-10 sm:grid-cols-3 sm:gap-8">
            {principles.map((p, i) => (
              <Reveal key={p.title} delay={i * 0.08}>
                <p className="font-display text-[20px] leading-snug sm:text-[22px]">{p.title}</p>
                <p className="mt-3 text-pretty text-[14px] leading-relaxed text-muted">{p.body}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* About teaser */}
      <section className="mx-auto max-w-[1400px] px-5 pt-28 sm:px-8 sm:pt-40">
        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
          <Reveal>
            <div className="relative aspect-[4/5] max-w-[420px] overflow-hidden rounded-image border border-line bg-surface">
              <img
                src="/images/portrait.webp"
                alt={site.name}
                className="size-full object-cover object-top opacity-90"
                loading="lazy"
              />
              <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-bg/80 to-transparent" />
              <p className="mono-label absolute bottom-4 left-4">{site.location}</p>
            </div>
          </Reveal>

          <div className="flex flex-col justify-center">
            <p className="mono-label">Background</p>
            <Lines
              as="h2"
              className="font-display mt-4 max-w-[18ch] text-balance text-[clamp(32px,4.6vw,56px)]"
              lines={['Enterprise data,', 'and the parts', 'that break']}
            />
            <Reveal delay={0.2} className="mt-7 max-w-xl space-y-4 text-pretty text-[15.5px] leading-relaxed text-muted">
              <p>
                I started on the frontend and moved toward the database, which turned out to be where the interesting
                problems live. Since June 2024 I’ve worked on PostgreSQL inside smart-metering and utility platforms:
                the reads, the master data, the reports built on top of them, and whatever is failing at the time.
              </p>
              <p>
                What I bring is the middle of that stack — reading a plan, rewriting a function, and knowing which
                upstream job produced the number that looks wrong.
              </p>
            </Reveal>
            <Reveal delay={0.3} className="mt-8">
              <Link to="/about" className="link-draw inline-flex items-center gap-1.5 text-[14.5px] font-medium">
                More about me
                <ArrowUpRight className="size-4" />
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Stack strip */}
      <section className="mx-auto max-w-[1400px] px-5 pt-24 sm:px-8">
        <div className="border-y border-line py-6">
          <ul className="flex flex-wrap gap-x-8 gap-y-3">
            {skillGroups.slice(0, 5).map((g) => (
              <li key={g.title} className="mono-label">
                <span className="text-fg/80">{g.title}</span>
                <span className="ml-2 text-faint">{g.level}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  )
}

// A short readout fills the middle of the fold on wide screens, where an empty
// field of gradient would otherwise sit between the labels and the name.
function SpecPanel() {
  const rows = [
    ['Focus', 'Database development & performance'],
    ['Platform', 'Enterprise smart metering'],
    ['Stack', 'PostgreSQL · PL/pgSQL · JSONB'],
    ['Status', 'Open to database roles'],
  ]
  return (
    <div className="pointer-events-none absolute inset-x-0 top-1/2 hidden -translate-y-1/2 lg:block">
      <div className="mx-auto flex max-w-[1400px] justify-end px-8">
        <dl className="w-[330px] border-t border-line">
          {rows.map(([key, value]) => (
            <div key={key} className="flex items-baseline justify-between gap-5 border-b border-line py-2.5">
              <dt className="mono-label">{key}</dt>
              <dd className="text-right text-[12.5px] text-fg/70">{value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  )
}

// One amber field and a hairline grid, masked out before the headline. Restrained
// on purpose: the diagrams carry the visual interest.
function HeroField() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0">
      <div className="grid-lines absolute inset-0 [mask-image:radial-gradient(120%_90%_at_70%_0%,#000_20%,transparent_75%)] opacity-70" />
      <div className="absolute -top-[30%] right-[-10%] h-[80%] w-[60%] rounded-full bg-[radial-gradient(closest-side,color-mix(in_oklab,var(--color-accent)_26%,transparent),transparent)] blur-[90px]" />
      <div className="absolute -bottom-[10%] left-[-5%] h-[50%] w-[45%] rounded-full bg-[radial-gradient(closest-side,color-mix(in_oklab,var(--color-signal)_12%,transparent),transparent)] blur-[100px]" />
      <div className="grain absolute inset-0" />
    </div>
  )
}
