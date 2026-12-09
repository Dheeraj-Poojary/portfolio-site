import type { ReactNode } from 'react'

export type IconNode = ReactNode

// Simple geometric marks for the toolkit grid and the skill strip. They are
// drawn here rather than copied from each product, so no vendor artwork ships
// with the site — the shapes only read as the technology they label.

export type TechName =
  | 'postgres'
  | 'sql'
  | 'mysql'
  | 'plpgsql'
  | 'json'
  | 'pentaho'
  | 'airflow'
  | 'n8n'
  | 'docker'
  | 'go'
  | 'nuxt'
  | 'reportplus'
  | 'code'
  | 'gauge'
  | 'shield'
  | 'layers'

const cylinder = (fill: string, shade: string) => (
  <>
    <ellipse cx="12" cy="6" rx="7.5" ry="3.2" fill={fill} />
    <path d="M4.5 6v12c0 1.8 3.4 3.2 7.5 3.2s7.5-1.4 7.5-3.2V6c0 1.8-3.4 3.2-7.5 3.2S4.5 7.8 4.5 6Z" fill={shade} />
    <path d="M4.5 11.5c0 1.8 3.4 3.2 7.5 3.2s7.5-1.4 7.5-3.2" stroke={fill} strokeWidth="1.1" fill="none" opacity="0.75" />
  </>
)

export function TechIcon({ name, className = 'size-6' }: { name: TechName; className?: string }) {
  const blue = '#4f9fe0'
  const cyan = '#35c8e8'

  const body: Record<TechName, IconNode> = {
    postgres: cylinder('#6cb6ee', '#2f6f9f'),
    sql: (
      <>
        <rect x="4" y="4" width="16" height="16" rx="3" fill="#eaf3ff" opacity="0.12" />
        {cylinder(blue, '#28618e')}
        <text x="12" y="16" textAnchor="middle" fontSize="4" fill="#eaf3ff" opacity="0.9">
          SQL
        </text>
      </>
    ),
    mysql: (
      <>
        {cylinder(cyan, '#1d6d8c')}
        <circle cx="17.5" cy="10" r="2.6" fill={cyan} opacity="0.9" />
      </>
    ),
    plpgsql: (
      <>
        <circle cx="12" cy="12" r="4.2" fill="none" stroke={blue} strokeWidth="2" />
        <circle cx="12" cy="12" r="8.6" fill="none" stroke={blue} strokeWidth="2.6" strokeDasharray="3 3.4" opacity="0.9" />
      </>
    ),
    json: (
      <>
        <path d="M9 4c-2.2 0-3 1-3 3v2.2C6 11 5.3 12 4 12c1.3 0 2 1 2 2.8V17c0 2 .8 3 3 3" fill="none" stroke="#7c93b5" strokeWidth="1.7" strokeLinecap="round" />
        <path d="M15 4c2.2 0 3 1 3 3v2.2c0 1.8.7 2.8 2 2.8-1.3 0-2 1-2 2.8V17c0 2-.8 3-3 3" fill="none" stroke="#7c93b5" strokeWidth="1.7" strokeLinecap="round" />
      </>
    ),
    pentaho: (
      <>
        <path d="M12 2.5 20 7v10l-8 4.5L4 17V7l8-4.5Z" fill="none" stroke="#e0457b" strokeWidth="1.9" />
        <path d="M8 14.5 12 7l4 7.5" stroke="#e0457b" strokeWidth="1.9" fill="none" strokeLinecap="round" />
      </>
    ),
    airflow: (
      <>
        <path d="M4 19c0-7 4-12 10-14-1 7-4 10-10 14Z" fill="#21c7c7" opacity="0.85" />
        <path d="M20 19c0-7-4-12-10-14 1 7 4 10 10 14Z" fill="#e0457b" opacity="0.85" />
      </>
    ),
    n8n: (
      <>
        <circle cx="5.5" cy="12" r="2.6" fill="none" stroke="#ea4b71" strokeWidth="1.8" />
        <circle cx="17" cy="6" r="2.6" fill="none" stroke="#ea4b71" strokeWidth="1.8" />
        <circle cx="17" cy="18" r="2.6" fill="none" stroke="#ea4b71" strokeWidth="1.8" />
        <path d="M8 11 14.6 7M8 13l6.6 4" stroke="#ea4b71" strokeWidth="1.6" />
      </>
    ),
    docker: (
      <>
        <rect x="3" y="13" width="15" height="6" rx="1.6" fill="#2496ed" opacity="0.85" />
        <rect x="5" y="9.5" width="3.2" height="3" rx="0.6" fill="#2496ed" />
        <rect x="9" y="9.5" width="3.2" height="3" rx="0.6" fill="#2496ed" />
        <rect x="13" y="9.5" width="3.2" height="3" rx="0.6" fill="#2496ed" />
        <path d="M18.5 13.5c1.6-.3 2.6.4 2.6 1.6-1.2 2-3.4 2.6-5.6 2.6" fill="none" stroke="#2496ed" strokeWidth="1.6" />
      </>
    ),
    go: (
      <>
        <rect x="3" y="7.5" width="18" height="10" rx="5" fill="none" stroke="#4dd0e1" strokeWidth="1.9" />
        <circle cx="9" cy="11.5" r="1.4" fill="#4dd0e1" />
        <circle cx="15" cy="11.5" r="1.4" fill="#4dd0e1" />
        <path d="M7 15.5c1.6 1.4 8.4 1.4 10 0" fill="none" stroke="#4dd0e1" strokeWidth="1.5" strokeLinecap="round" />
      </>
    ),
    nuxt: (
      <>
        <path d="M7 19 13 8l6 11H7Z" fill="none" stroke="#00dc82" strokeWidth="1.9" strokeLinejoin="round" />
        <path d="M3 19l4-7 3 5" fill="none" stroke="#00dc82" strokeWidth="1.9" strokeLinejoin="round" opacity="0.7" />
      </>
    ),
    reportplus: (
      <>
        <rect x="4" y="13" width="3.6" height="7" rx="1" fill="#4f9fe0" />
        <rect x="10.2" y="8" width="3.6" height="12" rx="1" fill="#4f9fe0" opacity="0.8" />
        <rect x="16.4" y="4" width="3.6" height="16" rx="1" fill="#4f9fe0" opacity="0.6" />
      </>
    ),
    code: (
      <>
        <path d="M9 6 3 12l6 6M15 6l6 6-6 6" fill="none" stroke="#4f9fe0" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" />
      </>
    ),
    gauge: (
      <>
        <path d="M4 17a8 8 0 0 1 16 0" fill="none" stroke="#4f9fe0" strokeWidth="2.1" strokeLinecap="round" />
        <path d="M12 17l4.5-5.5" stroke="#4f9fe0" strokeWidth="2.1" strokeLinecap="round" />
      </>
    ),
    shield: (
      <>
        <path d="M12 3.5 19 6v6c0 4.4-3 7.2-7 8.5-4-1.3-7-4.1-7-8.5V6l7-2.5Z" fill="none" stroke="#4f9fe0" strokeWidth="1.9" strokeLinejoin="round" />
        <path d="M9 12.2l2.2 2.2 4-4.2" fill="none" stroke="#4f9fe0" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
      </>
    ),
    layers: cylinder('#4f9fe0', '#1f4f78'),
  }

  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden focusable="false">
      {body[name]}
    </svg>
  )
}
