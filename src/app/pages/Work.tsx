import { motion } from 'motion/react'
import { ArrowLeft, ArrowUpRight } from 'lucide-react'
import { Link, Navigate, useParams } from 'react-router'

import { bySlug, projects } from '../../data/site'
import { Lines, Reveal } from '../components/motion'
import { CaseVisual } from '../visuals'

const ease = [0.22, 1, 0.36, 1] as const

export function Work() {
  const { slug } = useParams()
  const project = slug ? bySlug(slug) : undefined
  if (!project) return <Navigate to="/" replace />
  const index = projects.findIndex((p) => p.slug === project.slug)
  const next = projects[(index + 1) % projects.length]

  return (
    <article className="mx-auto max-w-[1400px] px-5 pt-28 sm:px-8 sm:pt-36">
      <Link
        to="/#work"
        className="inline-flex h-9 items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-muted transition-colors hover:text-fg"
      >
        <ArrowLeft className="size-3.5" />
        All case studies
      </Link>

      <div className="mt-8 grid gap-8 lg:grid-cols-[1.4fr_1fr] lg:items-end lg:gap-16">
        <div>
          <p className="mono-label">
            {project.kicker} <span className="text-faint">/ {project.year}</span>
          </p>
          <Lines
            as="h1"
            className="font-display mt-4 max-w-[16ch] text-balance text-[clamp(40px,6.6vw,96px)]"
            lines={[project.title]}
          />
        </div>
        <Reveal delay={0.2} className="max-w-md text-pretty text-[16px] leading-relaxed text-muted lg:pb-3">
          {project.summary}
        </Reveal>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 26 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.15, ease }}
        className="mt-12 overflow-hidden rounded-image border border-line bg-surface"
      >
        <CaseVisual kind={project.visual} className="aspect-[16/10] w-full" />
      </motion.div>

      {/* Meta */}
      <dl className="mt-12 grid grid-cols-2 gap-px overflow-hidden rounded-card border border-line bg-line lg:grid-cols-4">
        {[
          ['My role', project.role.join(' · ')],
          ['Year', project.year],
          ['Visual', 'Schematic'],
          ['Stack', project.stack.join(' · ')],
        ].map(([label, value]) => (
          <div key={label} className="bg-bg px-5 py-5">
            <dt className="mono-label">{label}</dt>
            <dd className="mt-2 text-[13.5px] leading-relaxed text-fg/85">{value}</dd>
          </div>
        ))}
      </dl>

      {/* Narrative */}
      <div className="mt-20 grid gap-10 lg:grid-cols-[220px_1fr] lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <p className="mono-label">Write-up</p>
          <p className="mt-3 text-[13px] leading-relaxed text-faint">
            Generalised for confidentiality. No client names, production identifiers or consumer data.
          </p>
        </div>

        <div className="max-w-3xl">
          {project.sections.map((section, i) => (
            <Reveal key={section.label} delay={0.02 * i} className="border-t border-line py-9 first:border-t-0 first:pt-0">
              <h2 className="mono-label text-accent">{section.label}</h2>
              {section.body?.map((paragraph) => (
                <p key={paragraph} className="mt-4 text-pretty text-[16px] leading-[1.7] text-fg/80">
                  {paragraph}
                </p>
              ))}
              {section.bullets && (
                <ul className="mt-5 space-y-3">
                  {section.bullets.map((b) => (
                    <li key={b} className="grid grid-cols-[18px_1fr] gap-3 text-[15.5px] leading-relaxed text-fg/80">
                      <span className="mt-[9px] h-px w-[18px] bg-line-strong" aria-hidden />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              )}
            </Reveal>
          ))}

          {project.code && (
            <Reveal className="my-10 overflow-hidden rounded-card border border-line bg-surface">
              <div className="flex items-center justify-between border-b border-line px-5 py-3">
                <p className="mono-label text-fg/70">{project.code.label}</p>
                <span className="mono-label text-faint">sql</span>
              </div>
              <pre className="overflow-x-auto px-5 py-5 font-mono text-[12.5px] leading-[1.75]">
                <code>
                  {project.code.lines.map((line, i) => (
                    <span
                      key={i}
                      className={
                        line.trim().startsWith('--') ? 'block text-faint' : 'block text-fg/85'
                      }
                    >
                      {line || '\u00a0'}
                    </span>
                  ))}
                </code>
              </pre>
              <p className="border-t border-line px-5 py-3 text-[12.5px] leading-relaxed text-faint">
                {project.code.caption}
              </p>
            </Reveal>
          )}

          <Reveal className="border-t border-line py-9">
            <h2 className="mono-label text-accent">What changed</h2>
            <ul className="mt-5 space-y-3">
              {project.outcome.map((o) => (
                <li key={o} className="grid grid-cols-[18px_1fr] gap-3 text-[15.5px] leading-relaxed text-fg/80">
                  <span className="mt-[9px] h-px w-[18px] bg-accent/60" aria-hidden />
                  <span>{o}</span>
                </li>
              ))}
            </ul>
            <p className="mt-6 font-mono text-[11.5px] leading-relaxed text-faint">
              Exact before/after timings available on request — measured figures are not published here.
            </p>
          </Reveal>

          <Reveal className="border-t border-line py-9">
            <h2 className="mono-label text-accent">What it taught me</h2>
            <p className="mt-4 text-pretty text-[17px] leading-[1.65] text-fg/85">{project.lessons}</p>
          </Reveal>
        </div>
      </div>

      {/* Next */}
      <Link to={`/work/${next.slug}`} className="group mt-28 block border-t border-line pt-10">
        <p className="mono-label">Next case study</p>
        <div className="mt-4 flex items-end justify-between gap-6">
          <h2 className="font-display max-w-[18ch] text-[clamp(32px,6vw,80px)] transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-2">
            {next.title}
          </h2>
          <span className="hidden shrink-0 items-center gap-2 text-[13.5px] text-muted transition-colors group-hover:text-accent sm:flex">
            {next.kicker}
            <ArrowUpRight className="size-4" />
          </span>
        </div>
      </Link>
    </article>
  )
}
