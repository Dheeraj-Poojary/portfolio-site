import { motion } from 'motion/react'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router'

import { projects, site } from '../../data/site'
import { TechIcon, type TechName } from '../components/TechIcon'
import { asset } from '../lib/asset'

const ease = [0.22, 1, 0.36, 1] as const

const toolkit: Array<{ name: TechName; label: string; note?: string }> = [
  { name: 'postgres', label: 'PostgreSQL' },
  { name: 'sql', label: 'SQL' },
  { name: 'mysql', label: 'MySQL', note: 'Working Knowledge' },
  { name: 'plpgsql', label: 'PL/pgSQL' },
  { name: 'json', label: 'JSON/JSONB' },
  { name: 'pentaho', label: 'Pentaho' },
  { name: 'airflow', label: 'Apache Airflow' },
  { name: 'n8n', label: 'n8n' },
  { name: 'docker', label: 'Docker' },
  { name: 'go', label: 'Go' },
  { name: 'nuxt', label: 'Nuxt.js' },
  { name: 'reportplus', label: 'ReportPlus' },
]

// The three cards the reference lays out side by side. Wording is a plain
// description of the case study it links to; no numbers that the case study
// does not already state.
const featured: Array<{
  slug: string
  title: string
  blurb: string
  tags: string[]
  image: string
  icon: TechName
}> = [
  {
    slug: 'query-plans',
    title: 'Query Performance Engineering',
    blurb: 'Rewrote reporting functions and designed indexes from execution plans and buffer statistics.',
    tags: ['PostgreSQL', 'SQL', 'Indexing', 'EXPLAIN ANALYZE'],
    image: asset('/images/projects/query-performance.jpg'),
    icon: 'gauge',
  },
  {
    slug: 'etl-integration',
    title: 'ETL & Data Integration',
    blurb: 'Built batch pipelines that type JSONB payloads, enrich against master data and reconcile counts.',
    tags: ['Pentaho', 'Airflow', 'ETL', 'n8n'],
    image: asset('/images/projects/etl-integration.jpg'),
    icon: 'layers',
  },
  {
    slug: 'push-reconciliation',
    title: 'Production Data Systems',
    blurb: 'Turned a single success flag into per-record states so failed pushes became countable.',
    tags: ['SQL', 'Monitoring', 'Reconciliation', 'Reliability'],
    image: asset('/images/projects/production-systems.jpg'),
    icon: 'shield',
  },
  {
    slug: 'meter-history',
    title: 'Asset & Meter Data Modelling',
    blurb: 'Modelled meter replacements and network changes so history stays correct after every field visit.',
    tags: ['PostgreSQL', 'Data Modelling', 'Constraints', 'Window Functions'],
    image: asset('/images/projects/meter-history.jpg'),
    icon: 'layers',
  },
]

const glance: Array<{ name: TechName; label: string }> = [
  { name: 'postgres', label: 'Databases' },
  { name: 'airflow', label: 'ETL & Data Engineering' },
  { name: 'code', label: 'Development' },
  { name: 'gauge', label: 'Performance' },
  { name: 'shield', label: 'Reliability' },
]

export function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden pt-24 pb-14 sm:pt-28 lg:pb-16">
        <HeroBackdrop />
        <div className="relative mx-auto max-w-[1400px] px-5 sm:px-8">
          <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 text-[10.5px] font-medium uppercase tracking-[0.24em] text-white/55">
            <p className="flex items-center gap-2">
              PostgreSQL <span className="text-white/25">/</span> Database Engineering
            </p>
            <p className="flex items-center gap-2">
              <span className="size-1.5 shrink-0 rounded-full bg-signal shadow-[0_0_10px_rgba(52,211,153,0.9)]" aria-hidden />
              <span className="sm:hidden">Open to database roles</span>
              <span className="hidden sm:inline">{site.availability}</span>
            </p>
          </div>

          <div className="mt-8 grid items-start gap-x-12 gap-y-8 lg:mt-10 lg:grid-cols-[1fr_320px]">
            <motion.h1
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease }}
              className="text-[clamp(48px,8.2vw,120px)] leading-[0.86] font-semibold tracking-[-0.045em] text-white"
            >
              Dheeraj B
              <br />
              Poojary
            </motion.h1>

            {/* Phones get the photograph on its own; the wide field is desktop-only. */}
            <motion.div
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.12, ease }}
              className="w-full max-w-[300px] md:hidden"
            >
              <FramedPhoto />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.16, ease }}
              className="w-full lg:justify-self-end lg:pt-1"
            >
              <SpecRows />
            </motion.div>
          </div>

          <HeroField />

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2, ease }}
            className="mt-12 grid gap-8 border-t border-white/12 pt-10 lg:grid-cols-[1.1fr_minmax(0,0.9fr)] lg:gap-16 lg:pt-12"
          >
            <h2 className="max-w-[16ch] text-[clamp(26px,3.1vw,42px)] leading-[1.14] font-semibold tracking-[-0.03em] text-white">
              {site.statement}
            </h2>

            <div>
              <p className="max-w-[54ch] text-[15px] leading-relaxed text-white/70">{site.intro}</p>
              <div className="mt-7 flex flex-wrap items-center gap-x-3 gap-y-3">
                <a
                  href="#projects"
                  className="inline-flex h-11 items-center gap-2 rounded-full bg-gradient-to-r from-[#3ee0ff] to-[#36a6f0] px-5 text-[13.5px] font-semibold text-[#04121f] shadow-[0_12px_34px_-12px_rgba(53,200,232,0.85)] transition hover:brightness-110"
                >
                  Read the case studies
                  <ArrowUpRight className="size-4" />
                </a>
                <a
                  href={site.resume}
                  className="inline-flex h-11 items-center gap-2 rounded-full border border-white/25 px-5 text-[13.5px] font-medium text-white transition hover:border-white/60 hover:bg-white/5"
                >
                  Résumé
                </a>
                <a
                  href={`mailto:${site.email}`}
                  className="text-[13px] text-white/60 underline decoration-white/25 underline-offset-4 transition hover:text-white"
                >
                  {site.email}
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Engineering toolkit */}
      <section id="expertise" className="scroll-mt-24 bg-paper text-ink">
        <div className="mx-auto grid max-w-[1400px] gap-10 px-5 py-14 sm:px-8 lg:grid-cols-[280px_1fr] lg:gap-14 lg:py-16">
          <div>
            <span className="block h-[3px] w-12 rounded-full bg-[#2f7fe0]" aria-hidden />
            <h2 className="mt-5 text-[clamp(24px,2.4vw,30px)] font-semibold tracking-[-0.02em]">Engineering toolkit</h2>
            <p className="mt-3 max-w-[32ch] text-[14.5px] leading-relaxed text-ink-muted">
              A modern stack for building, optimizing and scaling data solutions.
            </p>
            <div className="mt-10 hidden size-[84px] dot-grid lg:block" aria-hidden />
          </div>

          {/* Two copies of the list sit side by side and the track slides by
              exactly half its width, so the loop has no seam. Hover pauses it. */}
          <div className="group relative -mx-5 overflow-hidden px-0 sm:-mx-8">
            <ul className="flex w-max animate-marquee group-hover:[animation-play-state:paused]">
              {[...toolkit, ...toolkit].map((item, i) => (
                <li
                  key={`${item.label}-${i}`}
                  aria-hidden={i >= toolkit.length ? true : undefined}
                  className="mr-3 flex min-h-[102px] w-[148px] shrink-0 flex-col items-center justify-center gap-2.5 rounded-xl border border-ink-line bg-white px-2 py-4 text-center shadow-[0_1px_2px_rgba(16,42,75,0.06)]"
                >
                  <TechIcon name={item.name} className="size-7" />
                  <span className="text-[12.5px] leading-tight font-medium">{item.label}</span>
                  {item.note ? (
                    <span className="rounded bg-[#e3f2fb] px-1.5 py-0.5 text-[9.5px] font-medium text-[#2f7fe0]">
                      {item.note}
                    </span>
                  ) : null}
                </li>
              ))}
            </ul>
            <div aria-hidden className="pointer-events-none absolute inset-y-0 left-0 w-8 bg-gradient-to-r from-paper to-transparent" />
            <div aria-hidden className="pointer-events-none absolute inset-y-0 right-0 w-10 bg-gradient-to-l from-paper to-transparent" />
          </div>
        </div>
      </section>

      {/* Featured projects */}
      <section id="projects" className="scroll-mt-24 bg-paper pb-16 text-ink lg:pb-20">
        <div className="mx-auto grid max-w-[1400px] gap-8 px-5 sm:px-8 lg:grid-cols-[280px_1fr] lg:gap-14">
          <div className="lg:pt-2">
            <span className="block h-[3px] w-12 rounded-full bg-[#2f7fe0]" aria-hidden />
            <h2 className="mt-5 text-[clamp(24px,2.4vw,30px)] font-semibold tracking-[-0.02em]">Featured Projects</h2>
            <p className="mt-3 max-w-[30ch] text-[14.5px] leading-relaxed text-ink-muted">
              Real-world solutions built with modern technologies.
            </p>
            <a
              href="#projects"
              className="mt-7 inline-flex h-11 items-center gap-2 rounded-full border border-ink-line bg-white px-5 text-[13.5px] font-medium text-[#1f5fae] transition hover:border-[#2f7fe0]"
            >
              View All Projects
              <ArrowUpRight className="size-4" />
            </a>
          </div>

          <ul className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {featured.map((card, i) => {
              const project = projects.find((p) => p.slug === card.slug)!
              return (
                <motion.li
                  key={card.slug}
                  initial={{ opacity: 0, y: 22 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '0px 0px -10% 0px' }}
                  transition={{ duration: 0.7, delay: i * 0.08, ease }}
                >
                  <Link
                    to={`/work/${card.slug}`}
                    className="group flex h-full flex-col overflow-hidden rounded-2xl border border-ink-line bg-white shadow-[0_2px_10px_rgba(16,42,75,0.05)] transition hover:-translate-y-0.5 hover:shadow-[0_14px_30px_-14px_rgba(16,42,75,0.35)]"
                  >
                    <div className="relative aspect-[16/9] overflow-hidden bg-[#0a1730]">
                      <img
                        src={card.image}
                        alt=""
                        className="size-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                        loading="lazy"
                      />
                    </div>
                    <div className="flex flex-1 flex-col p-5">
                      <div className="flex items-center gap-2">
                        <TechIcon name={card.icon} className="size-5 shrink-0" />
                        <h3 className="text-[15px] leading-snug font-semibold tracking-[-0.01em]">{card.title}</h3>
                      </div>
                      <p className="mt-2 text-[13px] leading-relaxed text-ink-muted">{card.blurb}</p>
                      <p className="sr-only">{project.kicker} · {project.year}</p>
                      <div className="mt-auto flex items-end justify-between gap-3 pt-5">
                        <ul className="flex flex-wrap gap-1.5">
                          {card.tags.map((t) => (
                            <li
                              key={t}
                              className="rounded-full bg-[#eef4fb] px-2.5 py-1 text-[10.5px] font-medium text-[#52678a]"
                            >
                              {t}
                            </li>
                          ))}
                        </ul>
                        <span className="grid size-8 shrink-0 place-items-center rounded-full bg-[#eef4fb] text-[#2f7fe0] transition group-hover:bg-[#2f7fe0] group-hover:text-white">
                          <ArrowRight className="size-4" />
                        </span>
                      </div>
                    </div>
                  </Link>
                </motion.li>
              )
            })}
          </ul>
        </div>
      </section>

      {/* About and skills strip */}
      <section className="relative overflow-hidden bg-[#071431]">
        <WaveLines />
        <div className="relative mx-auto grid max-w-[1400px] items-center gap-8 px-5 py-11 sm:px-8 lg:grid-cols-[1fr_1px_1.5fr_auto] lg:gap-10">
          <div>
            <h2 className="text-[21px] font-semibold tracking-[-0.01em] text-white">About Me</h2>
            <p className="mt-2 max-w-[42ch] text-[13px] leading-relaxed text-white/70">
              PostgreSQL Database Developer with hands-on experience in enterprise data platforms, SQL development, ETL
              workflows and production troubleshooting.
            </p>
          </div>

          <div className="hidden h-16 w-px bg-white/15 lg:block" aria-hidden />

          <div>
            <p className="text-[13px] font-semibold text-white">Skills at a Glance</p>
            <ul className="mt-4 grid grid-cols-3 gap-4 sm:grid-cols-5">
              {glance.map((s) => (
                <li key={s.label} className="flex flex-col items-center gap-2 text-center">
                  <TechIcon name={s.name} className="size-7" />
                  <span className="text-[11.5px] leading-tight text-white/75">{s.label}</span>
                </li>
              ))}
            </ul>
          </div>

          <a
            href={`mailto:${site.email}`}
            className="inline-flex h-11 shrink-0 items-center gap-2 justify-self-start rounded-full bg-gradient-to-r from-[#3ee0ff] to-[#37a7f0] px-6 text-[13.5px] font-semibold text-[#04121f] shadow-[0_10px_30px_-12px_rgba(53,200,232,0.9)] transition hover:brightness-110 lg:justify-self-end"
          >
            Let’s Connect
            <ArrowRight className="size-4" />
          </a>
        </div>
      </section>
    </>
  )
}

// Small readout under the portrait: the same four labels the reference page uses.
const specs: Array<[string, string]> = [
  ['Focus', 'Database development & performance'],
  ['Platform', 'Enterprise smart metering'],
  ['Stack', 'PostgreSQL · PL/pgSQL · JSONB'],
  ['Status', 'Open to database roles'],
]

function SpecRows({ className }: { className?: string }) {
  return (
    <dl className={className}>
      {specs.map(([label, value]) => (
        <div key={label} className="flex items-baseline justify-between gap-4 border-t border-white/10 py-2.5 last:border-b">
          <dt className="text-[9px] font-semibold uppercase tracking-[0.22em] text-white/40">{label}</dt>
          <dd className="text-right text-[12px] leading-snug text-white/80">{value}</dd>
        </div>
      ))}
    </dl>
  )
}

// Layered gradients stand in for a 3D render: a navy wash, a faint grid, and a
// wide cyan bloom on the right where the portrait sits.
function HeroBackdrop() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0">
      <div className="absolute inset-0 bg-[radial-gradient(85%_75%_at_72%_0%,#0d2f5c_0%,#071734_48%,#050d1f_100%)]" />
      <div className="grid-lines absolute inset-0 opacity-25" />
      <div className="absolute -top-24 right-[-8%] h-[70%] w-[52%] rounded-full bg-[radial-gradient(closest-side,rgba(47,159,224,0.5),transparent)] blur-[80px]" />
      <div className="absolute bottom-[-20%] left-[-10%] h-[45%] w-[40%] rounded-full bg-[radial-gradient(closest-side,rgba(53,200,232,0.16),transparent)] blur-[90px]" />
      <div className="grain absolute inset-0 opacity-[0.07]" />
    </div>
  )
}

// The wide field from the reference: the database cards and integration tiles
// sit around his own photograph, so the portrait reads as the thing the stack
// works on. Sized in percentages, so it keeps its shape at every width.
function HeroField() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1, delay: 0.24, ease }}
      className="relative mt-8 hidden w-full md:block"
    >
      <div aria-hidden className="halo absolute top-[48%] left-1/2 size-[440px] -translate-x-1/2 -translate-y-1/2 opacity-55" />

      <div className="relative aspect-[10/4]">
        {/* Portrait, centred in the field */}
        <div className="absolute top-[6%] left-1/2 w-[24%] -translate-x-1/2">
          <FramedPhoto />
        </div>

        {/* SQL card */}
        <motion.div
          initial={{ opacity: 0, x: -16 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease }}
          className="absolute top-[14%] left-[3%] w-[24%] rounded-xl border border-white/15 bg-[#0a2137]/85 p-3 backdrop-blur-sm"
        >
          <p className="text-[11px] font-semibold tracking-[0.06em] text-white/90">SQL</p>
          <p className="mt-1.5 font-mono text-[10px] leading-[1.6] text-[#9fd8f0]">
            SELECT *
            <br />
            FROM data;
          </p>
          <div className="mt-2 flex items-end gap-[3px]">
            {[40, 65, 90, 55].map((h, i) => (
              <span key={i} className="w-[4px] rounded-sm bg-accent/80" style={{ height: `${h / 7}px` }} />
            ))}
          </div>
        </motion.div>

        {/* JSONB card */}
        <motion.div
          initial={{ opacity: 0, x: -16 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.52, ease }}
          className="absolute top-[58%] left-[3%] w-[20%] rounded-xl border border-white/15 bg-[#0a2137]/85 p-3 backdrop-blur-sm"
        >
          <p className="text-[11px] font-semibold tracking-[0.06em] text-white/90">JSONB</p>
          <div className="mt-2 flex items-center gap-2">
            <span className="font-mono text-[14px] text-[#9fd8f0]">{'{ }'}</span>
            <span className="h-[3px] flex-1 rounded-full bg-accent" />
          </div>
        </motion.div>

        {/* Checklist */}
        <motion.div
          initial={{ opacity: 0, x: 16 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.46, ease }}
          className="absolute top-[8%] left-[71%] w-[23%] rounded-xl border border-signal/30 bg-[#082033]/85 p-3 backdrop-blur-sm"
        >
          {['ETL Pipelines', 'Data Integration', 'Performance Tuning', 'Data Reliability'].map((row) => (
            <p key={row} className="flex items-center gap-2 py-[3px] text-[11px] text-white/85">
              <span className="grid size-3 shrink-0 place-items-center rounded-[3px] bg-signal/90 text-[#04121f]">
                <svg viewBox="0 0 10 10" className="size-2">
                  <path d="M2 5.2 4 7l4-4.2" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
                </svg>
              </span>
              {row}
            </p>
          ))}
        </motion.div>

        {/* Integration tiles */}
        <div className="absolute top-[52%] left-[77%] flex w-[17%] flex-col gap-2.5">
          {[
            { name: 'airflow' as TechName, label: 'Apache Airflow' },
            { name: 'pentaho' as TechName, label: 'Pentaho' },
            { name: 'n8n' as TechName, label: 'n8n' },
          ].map((t) => (
            <div
              key={t.label}
              className="flex items-center gap-2 rounded-lg border border-white/15 bg-[#0a2137]/85 px-2.5 py-2 backdrop-blur-sm"
            >
              <TechIcon name={t.name} className="size-4 shrink-0" />
              <span className="truncate text-[10px] font-medium text-white/85">{t.label}</span>
            </div>
          ))}
        </div>

        {/* Base tiles */}
        <div className="absolute bottom-[2%] left-[33%] flex w-[34%] gap-2">
          {[
            { name: 'mysql' as TechName, label: 'MySQL' },
            { name: 'docker' as TechName, label: 'Docker' },
            { name: 'go' as TechName, label: 'Go' },
            { name: 'nuxt' as TechName, label: 'Nuxt.js' },
            { name: 'reportplus' as TechName, label: 'ReportPlus' },
          ].map((t) => (
            <div
              key={t.label}
              className="flex flex-1 flex-col items-center gap-1.5 rounded-lg border border-white/15 bg-[#0a2137]/85 px-1 py-2.5 backdrop-blur-sm"
            >
              <TechIcon name={t.name} className="size-5" />
              <span className="truncate text-[9.5px] font-medium text-white/80">{t.label}</span>
            </div>
          ))}
        </div>

        {/* Connector lines */}
        <svg aria-hidden viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 size-full" fill="none">
          <path d="M27 24 H38" stroke="#35c8e8" strokeWidth="0.3" strokeDasharray="1.6 1.4" opacity="0.8" />
          <path d="M23 66 H38" stroke="#35c8e8" strokeWidth="0.3" strokeDasharray="1.6 1.4" opacity="0.8" />
          <path d="M62 14 H71" stroke="#34d399" strokeWidth="0.3" strokeDasharray="1.6 1.4" opacity="0.7" />
          <path d="M62 58 H77" stroke="#35c8e8" strokeWidth="0.3" strokeDasharray="1.6 1.4" opacity="0.7" />
          <path d="M50 81 V85" stroke="#35c8e8" strokeWidth="0.3" strokeDasharray="1.6 1.4" opacity="0.6" />
        </svg>
      </div>
    </motion.div>
  )
}

// His own photograph, framed so it fits the illustration without changing it.
function FramedPhoto({ className }: { className?: string }) {
  return (
    <figure
      className={`relative overflow-hidden rounded-xl border border-white/20 bg-[#0a2137] shadow-[0_30px_60px_-30px_rgba(4,18,31,0.95)] ${className ?? ''}`}
    >
      <img
        src={asset('/images/portrait.webp')}
        alt="Portrait of Dheeraj B Poojary"
        width={847}
        height={1280}
        className="aspect-[4/5] w-full object-cover object-top"
      />
      <div
        aria-hidden
        className="absolute inset-0 bg-[linear-gradient(160deg,rgba(62,224,255,0.12),transparent_45%,rgba(3,10,20,0.35))]"
      />
      <div
        aria-hidden
        className="absolute inset-0 bg-[radial-gradient(115%_75%_at_50%_32%,transparent_30%,rgba(5,13,31,0.6)_100%)]"
      />
      <span aria-hidden className="absolute top-2 left-2 size-3 border-t border-l border-accent/80" />
      <span aria-hidden className="absolute top-2 right-2 size-3 border-t border-r border-accent/80" />
      <span aria-hidden className="absolute bottom-2 left-2 size-3 border-b border-l border-accent/80" />
      <span aria-hidden className="absolute right-2 bottom-2 size-3 border-r border-b border-accent/80" />
    </figure>
  )
}

// Thin neon wave lines under the About strip, drawn as one SVG so the section
// keeps a flat background.
function WaveLines() {
  return (
    <svg
      aria-hidden
      viewBox="0 0 1440 220"
      preserveAspectRatio="none"
      className="pointer-events-none absolute inset-0 size-full opacity-70"
      fill="none"
    >
      {Array.from({ length: 14 }).map((_, i) => (
        <path
          key={i}
          d={`M0 ${140 + i * 6} C 240 ${60 + i * 4}, 520 ${210 - i * 5}, 780 ${130 + i * 3} S 1240 ${40 + i * 5}, 1440 ${110 + i * 4}`}
          stroke={i % 3 === 0 ? '#35c8e8' : '#2f6ea8'}
          strokeWidth="0.8"
          opacity={0.12 + (i % 4) * 0.05}
        />
      ))}
      <path
        d="M0 170 C 260 90, 560 230, 820 150 S 1260 60, 1440 130"
        stroke="#3ee0ff"
        strokeWidth="1.2"
        opacity="0.5"
      />
    </svg>
  )
}
