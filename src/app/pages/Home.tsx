import { motion } from 'motion/react'
import { ArrowRight, ArrowUpRight, Download } from 'lucide-react'
import { Link } from 'react-router'

import { projects, site } from '../../data/site'
import { TechIcon, type TechName } from '../components/TechIcon'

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
    image: '/images/projects/query-performance.jpg',
    icon: 'gauge',
  },
  {
    slug: 'etl-integration',
    title: 'ETL & Data Integration',
    blurb: 'Built batch pipelines that type JSONB payloads, enrich against master data and reconcile counts.',
    tags: ['Pentaho', 'Airflow', 'ETL', 'n8n'],
    image: '/images/projects/etl-integration.jpg',
    icon: 'layers',
  },
  {
    slug: 'push-reconciliation',
    title: 'Production Data Systems',
    blurb: 'Turned a single success flag into per-record states so failed pushes became countable.',
    tags: ['SQL', 'Monitoring', 'Reconciliation', 'Reliability'],
    image: '/images/projects/production-systems.jpg',
    icon: 'shield',
  },
  {
    slug: 'meter-history',
    title: 'Asset & Meter Data Modelling',
    blurb: 'Modelled meter replacements and network changes so history stays correct after every field visit.',
    tags: ['PostgreSQL', 'Data Modelling', 'Constraints', 'Window Functions'],
    image: '/images/projects/meter-history.jpg',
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
      <section className="relative overflow-hidden pt-24 pb-12 sm:pt-28 lg:pb-14">
        <HeroBackdrop />
        <div className="relative mx-auto grid max-w-[1400px] items-center gap-14 px-5 sm:px-8 lg:grid-cols-[1.04fr_1fr] lg:gap-8">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease }}
          >
            <p className="flex flex-wrap items-center gap-x-3 gap-y-2 text-[11px] font-medium uppercase tracking-[0.22em] text-white/65">
              <span>Database Engineering</span>
              <span className="size-1 rounded-full bg-white/40" aria-hidden />
              <span>Data Platforms</span>
              <span className="hidden h-px w-12 bg-accent/80 sm:block" aria-hidden />
            </p>

            <h1 className="mt-6 text-[clamp(32px,3.55vw,56px)] leading-[1.06] font-semibold tracking-[-0.035em] text-white">
              Engineering reliable <span className="text-accent">data.</span>
              <br />
              Optimizing what matters.
            </h1>

            <p className="mt-6 flex flex-wrap items-center gap-x-2.5 text-[clamp(15px,1.5vw,20px)] text-white/75">
              <span>PostgreSQL</span>
              <Dot />
              <span>SQL</span>
              <Dot />
              <span>ETL</span>
              <Dot />
              <span>Production Systems</span>
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href="#projects"
                className="inline-flex h-[50px] items-center gap-2 rounded-full bg-gradient-to-r from-[#3ee0ff] to-[#36a6f0] px-7 text-[14.5px] font-semibold text-[#04121f] shadow-[0_12px_40px_-10px_rgba(53,200,232,0.85)] transition hover:brightness-110"
              >
                Explore Projects
                <ArrowRight className="size-4" />
              </a>
              <a
                href={site.resume}
                className="inline-flex h-[50px] items-center gap-2 rounded-full border border-white/30 px-7 text-[14.5px] font-medium text-white transition hover:border-white/70 hover:bg-white/5"
              >
                Download Résumé
                <Download className="size-4" />
              </a>
            </div>
          </motion.div>

          <HeroGraphic />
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

          <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {toolkit.map((item) => (
              <li
                key={item.label}
                className="flex min-h-[102px] flex-col items-center justify-center gap-2.5 rounded-xl border border-ink-line bg-white px-2 py-4 text-center shadow-[0_1px_2px_rgba(16,42,75,0.06)]"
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

function Dot() {
  return <span className="size-1 rounded-full bg-accent/70" aria-hidden />
}

// Layered gradients stand in for a 3D render: a navy wash, a faint grid, and a
// wide cyan bloom on the right where the hero graphic sits.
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

function HeroGraphic() {
  return (
    <div aria-hidden className="relative mx-auto hidden w-full max-w-[640px] md:block">
      <div className="halo absolute left-1/2 top-[52%] size-[380px] -translate-x-1/2 -translate-y-1/2 opacity-60" />

      <div className="relative aspect-[10/7.2]">
        {/* PostgreSQL cylinder */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.1, delay: 0.2, ease }}
          className="absolute top-[28%] left-1/2 w-[34%] -translate-x-1/2"
        >
          <Cylinder />
        </motion.div>

        {/* SQL card */}
        <motion.div
          initial={{ opacity: 0, x: -14 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.35, ease }}
          className="absolute top-[6%] left-0 w-[24%] rounded-xl border border-white/15 bg-[#0a2137]/85 p-2.5 backdrop-blur-sm"
        >
          <p className="text-[10px] font-semibold tracking-[0.06em] text-white/90">SQL</p>
          <p className="mt-1 font-mono text-[9px] leading-[1.5] text-[#9fd8f0]">
            SELECT *
            <br />
            FROM data;
          </p>
          <div className="mt-2 flex items-end gap-[3px]">
            {[40, 65, 90, 55].map((h, i) => (
              <span key={i} className="w-[3px] rounded-sm bg-accent/80" style={{ height: `${h / 8}px` }} />
            ))}
          </div>
        </motion.div>

        {/* JSONB card */}
        <motion.div
          initial={{ opacity: 0, x: -14 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.5, ease }}
          className="absolute top-[40%] left-[0%] w-[22%] rounded-xl border border-white/15 bg-[#0a2137]/85 p-2.5 backdrop-blur-sm"
        >
          <p className="text-[10px] font-semibold tracking-[0.06em] text-white/90">JSONB</p>
          <div className="mt-1.5 flex items-center gap-2">
            <span className="font-mono text-[13px] text-[#9fd8f0]">{'{ }'}</span>
            <span className="h-[3px] w-8 rounded-full bg-accent" />
          </div>
        </motion.div>

        {/* Checklist */}
        <motion.div
          initial={{ opacity: 0, x: 14 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.45, ease }}
          className="absolute top-[2%] left-[55%] w-[26%] rounded-xl border border-signal/30 bg-[#082033]/85 p-2.5 backdrop-blur-sm"
        >
          {['ETL Pipelines', 'Data Integration', 'Performance Tuning', 'Data Reliability'].map((row) => (
            <p key={row} className="flex items-center gap-1.5 py-[2px] text-[9.5px] text-white/85">
              <span className="grid size-[11px] shrink-0 place-items-center rounded-[3px] bg-signal/90 text-[#04121f]">
                <svg viewBox="0 0 10 10" className="size-2">
                  <path d="M2 5.2 4 7l4-4.2" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                </svg>
              </span>
              {row}
            </p>
          ))}
        </motion.div>

        {/* Integration tiles */}
        <div className="absolute top-[36%] left-[84%] flex w-[17%] flex-col gap-2">
          {[
            { name: 'airflow' as TechName, label: 'Apache Airflow' },
            { name: 'pentaho' as TechName, label: 'Pentaho' },
            { name: 'n8n' as TechName, label: 'n8n' },
          ].map((t) => (
            <div
              key={t.label}
              className="flex items-center gap-2 rounded-lg border border-white/15 bg-[#0a2137]/85 px-2 py-1.5 backdrop-blur-sm"
            >
              <TechIcon name={t.name} className="size-4 shrink-0" />
              <span className="truncate text-[8.5px] font-medium text-white/85">{t.label}</span>
            </div>
          ))}
        </div>

        {/* Base tiles */}
        <div className="absolute bottom-0 left-[10%] flex w-[78%] gap-1.5">
          {[
            { name: 'mysql' as TechName, label: 'MySQL' },
            { name: 'docker' as TechName, label: 'Docker' },
            { name: 'go' as TechName, label: 'Go' },
            { name: 'nuxt' as TechName, label: 'Nuxt.js' },
            { name: 'reportplus' as TechName, label: 'ReportPlus' },
          ].map((t) => (
            <div
              key={t.label}
              className="flex flex-1 flex-col items-center gap-1 rounded-lg border border-white/15 bg-[#0a2137]/85 px-1 py-2 backdrop-blur-sm"
            >
              <TechIcon name={t.name} className="size-4" />
              <span className="truncate text-[8.5px] font-medium text-white/80">{t.label}</span>
            </div>
          ))}
        </div>

        {/* Connector lines */}
        <svg viewBox="0 0 100 80" className="absolute inset-0 size-full" fill="none">
          <path d="M27 14 H34" stroke="#35c8e8" strokeWidth="0.35" strokeDasharray="1.4 1.2" opacity="0.8" />
          <path d="M25 42 H31" stroke="#35c8e8" strokeWidth="0.35" strokeDasharray="1.4 1.2" opacity="0.8" />
          <path d="M57 8 H63" stroke="#34d399" strokeWidth="0.35" strokeDasharray="1.4 1.2" opacity="0.7" />
          <path d="M70 46 H88" stroke="#35c8e8" strokeWidth="0.35" strokeDasharray="1.4 1.2" opacity="0.7" />
          <path d="M50 62 V72" stroke="#35c8e8" strokeWidth="0.35" strokeDasharray="1.4 1.2" opacity="0.6" />
        </svg>
      </div>
    </div>
  )
}

function Cylinder() {
  return (
    <div className="relative">
      <svg viewBox="0 0 200 170" className="w-full drop-shadow-[0_18px_40px_rgba(47,159,224,0.45)]">
        <defs>
          <linearGradient id="dbTop" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#8fe0ff" />
            <stop offset="1" stopColor="#2f8fd0" />
          </linearGradient>
          <linearGradient id="dbBody" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#123f66" />
            <stop offset="0.42" stopColor="#3d8fc4" />
            <stop offset="1" stopColor="#0f3355" />
          </linearGradient>
          <linearGradient id="dbBase" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#1c5580" />
            <stop offset="1" stopColor="#0a2540" />
          </linearGradient>
        </defs>
        <path d="M32 46v56c0 13 30 24 68 24s68-11 68-24V46Z" fill="url(#dbBody)" />
        <path d="M32 76c0 13 30 24 68 24s68-11 68-24" fill="none" stroke="#8fe0ff" strokeWidth="1.5" opacity="0.5" />
        <path d="M32 93c0 13 30 24 68 24s68-11 68-24" fill="none" stroke="#8fe0ff" strokeWidth="1.2" opacity="0.25" />
        <ellipse cx="100" cy="132" rx="70" ry="10" fill="#04121f" opacity="0.45" />
        <ellipse cx="100" cy="46" rx="68" ry="22" fill="url(#dbTop)" />
        <ellipse cx="100" cy="46" rx="68" ry="22" fill="none" stroke="#bff0ff" strokeWidth="1.4" opacity="0.8" />
        <circle cx="100" cy="88" r="27" fill="#06263d" opacity="0.55" stroke="#9fe4ff" strokeWidth="1.4" />
        <path d="M92 78c0 10-4 16 0 20m16-20c0 10 4 16 0 20" fill="none" stroke="#9fe4ff" strokeWidth="1.8" strokeLinecap="round" />
        <text x="100" y="158" textAnchor="middle" fontSize="13" fontWeight="600" fill="#eaf6ff" fontFamily="Inter, sans-serif">
          PostgreSQL
        </text>
      </svg>
    </div>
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
