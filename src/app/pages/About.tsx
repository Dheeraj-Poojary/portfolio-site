import { ArrowUpRight } from 'lucide-react'

import { education, experience, facts, principles, site, skillGroups } from '../../data/site'
import { asset } from '../lib/asset'
import { Lines, Reveal } from '../components/motion'

export function About() {
  return (
    <article className="mx-auto max-w-[1400px] px-5 pt-28 sm:px-8 sm:pt-36">
      <p className="mono-label">About</p>
      <Lines
        as="h1"
        className="font-display mt-4 max-w-[20ch] text-balance text-[clamp(38px,6.4vw,96px)]"
        lines={['A database developer', 'who reads the plan']}
      />

      <dl className="mt-12 grid gap-px overflow-hidden rounded-card border border-line bg-line sm:grid-cols-3">
        {facts.map((f) => (
          <div key={f.label} className="bg-bg px-5 py-5">
            <dt className="mono-label">{f.label}</dt>
            <dd className="mt-2 text-[15px]">{f.value}</dd>
          </div>
        ))}
      </dl>

      <div className="mt-16 grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <div>
          <Reveal>
            <div className="relative aspect-[4/5] overflow-hidden rounded-image border border-line bg-surface">
              <img
                src={asset('/images/portrait.webp')}
                alt={site.name}
                className="size-full object-cover object-top opacity-90"
              />
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-[13.5px]">
              {site.socials.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target={s.href.startsWith('http') ? '_blank' : undefined}
                    rel={s.href.startsWith('http') ? 'noreferrer noopener' : undefined}
                    className="link-draw inline-flex items-center gap-1 text-muted hover:text-fg"
                  >
                    {s.label}
                    <ArrowUpRight className="size-3" />
                  </a>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <div>
          <Reveal className="max-w-2xl text-pretty text-[18px] leading-[1.6] text-fg/90 sm:text-[21px]">
            <p>
              I work on the data layer of enterprise utility systems: the schema, the functions the application calls,
              the jobs that fill the tables, and the reports people make decisions from.
            </p>
          </Reveal>

          <Reveal delay={0.1} className="mt-8 max-w-2xl space-y-5 text-pretty text-[16px] leading-relaxed text-muted">
            <p>
              I started in frontend development — a Nuxt.js internship, then a move into database work at Prasanna
              Technologies in June 2024. That path is useful: I’ve spent time on both sides of an API call, so when a
              report is wrong I can follow the number back through the query, the pipeline, the integration and the
              application that asked for it.
            </p>
            <p>
              Most of my day is PostgreSQL. Writing and rewriting PL/pgSQL, extracting typed values out of JSONB
              payloads, designing ETL that has to be defensible, and investigating the occasional function that
              behaved differently at 11am than it did at midnight.
            </p>
            <p>
              My direction is toward database engineering with a stronger data-platform edge: deeper performance work,
              proper orchestration, and managed PostgreSQL in cloud environments. I’m studying that deliberately rather
              than claiming it — see the skill table below for what is production experience and what is not.
            </p>
          </Reveal>

          <Reveal delay={0.15} className="mt-12">
            <h2 className="mono-label">What I bring to a team</h2>
            <ul className="mt-5 grid gap-4 sm:grid-cols-2">
              {[
                ['Production literacy', 'I have seen these systems fail in the ways tutorials never show.'],
                ['Query-level judgement', 'Knowing when to index, when to rewrite, and when the model is the problem.'],
                ['Integration thinking', 'Pipelines that declare what they accepted, rejected and skipped.'],
                ['Honest documentation', 'Case studies and handovers that a colleague can act on without me.'],
              ].map(([title, body]) => (
                <li key={title} className="rounded-card border border-line bg-surface/50 p-5">
                  <p className="text-[15px] font-medium text-fg">{title}</p>
                  <p className="mt-2 text-[13.5px] leading-relaxed text-muted">{body}</p>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.2} className="mt-12">
            <h2 className="mono-label">How I work</h2>
            <ol className="mt-4 divide-y divide-line border-y border-line">
              {principles.map((p, i) => (
                <li key={p.title} className="grid gap-1 py-5 sm:grid-cols-[28px_1fr]">
                  <span className="mono-label tabular-nums text-faint">0{i + 1}</span>
                  <span>
                    <span className="block text-[15.5px]">{p.title}</span>
                    <span className="mt-1 block text-[14px] leading-relaxed text-muted">{p.body}</span>
                  </span>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>
      </div>

      {/* Skills */}
      <section className="mt-28 sm:mt-36">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="mono-label">Technical skills</p>
            <h2 className="font-display mt-3 text-[clamp(30px,4.4vw,52px)]">Labelled by evidence</h2>
          </div>
          <p className="max-w-sm text-[13px] leading-relaxed text-faint">
            “Production” means I’ve used it on live systems. “Working” means I can build with it. “Learning” means
            training only — it is not on my CV as experience.
          </p>
        </div>

        <ul className="mt-10 divide-y divide-line border-y border-line">
          {skillGroups.map((g) => (
            <li key={g.title} className="grid gap-3 py-6 md:grid-cols-[220px_1fr_100px] md:gap-8">
              <p className="text-[15.5px] font-medium">{g.title}</p>
              <div>
                <p className="text-[14.5px] leading-relaxed text-muted">{g.items}</p>
                {g.note && <p className="mt-2 text-[13px] leading-relaxed text-faint">{g.note}</p>}
              </div>
              <p className="mono-label md:text-right">
                <span
                  className={
                    g.level === 'Production'
                      ? 'text-signal'
                      : g.level === 'Working'
                        ? 'text-accent'
                        : 'text-faint'
                  }
                >
                  {g.level}
                </span>
              </p>
            </li>
          ))}
        </ul>
      </section>

      {/* Experience + education */}
      <section className="mt-24 grid gap-16 lg:grid-cols-2 lg:gap-20">
        <div>
          <h2 className="mono-label">Experience</h2>
          <ol className="mt-4 divide-y divide-line border-y border-line">
            {experience.map((e) => (
              <li key={e.title} className="py-5">
                <span className="mono-label tabular-nums text-faint">{e.period}</span>
                <p className="mt-2 text-[16px] font-medium">{e.title}</p>
                <p className="text-[14px] text-muted">{e.org}</p>
                <p className="mt-2 text-[13.5px] leading-relaxed text-muted">{e.detail}</p>
              </li>
            ))}
          </ol>
        </div>
        <div>
          <h2 className="mono-label">Education</h2>
          <ol className="mt-4 divide-y divide-line border-y border-line">
            {education.map((e) => (
              <li key={e.title} className="py-5">
                <span className="mono-label tabular-nums text-faint">{e.period}</span>
                <p className="mt-2 text-[16px] font-medium">{e.title}</p>
                <p className="text-[14px] text-muted">
                  {e.org} · {e.detail}
                </p>
              </li>
            ))}
          </ol>
          <h2 className="mono-label mt-10">Certifications</h2>
          <ul className="mt-4 space-y-2 text-[14px] text-muted">
            <li>SQL (Basic) — HackerRank</li>
            <li>IoT and Cloud Applications, hands-on — NMAM Institute of Technology</li>
          </ul>
        </div>
      </section>
    </article>
  )
}
