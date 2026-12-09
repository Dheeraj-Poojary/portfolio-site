// Everything the site says about Dheeraj lives here. Edit this file, not the
// pages. Confidential client names, database names, consumer identifiers and
// internal architecture are deliberately generalised or omitted.

import { asset } from '../app/lib/asset'

// Confirmed by Dheeraj, 30 Nov 2026. The other resume's …31@ address was a
// typo. Every contact link on the site reads from this constant, so changing
// it here is enough — except `public/resume.html`, which keeps its own copy.
const EMAIL = 'poojarydheeraj30@gmail.com'

export const site = {
  name: 'Dheeraj B Poojary',
  initials: 'DP',
  role: 'PostgreSQL Database Developer',
  location: 'Mangaluru, India',
  region: 'Karnataka, India',
  timezone: 'Asia/Kolkata',
  utcOffset: 'UTC+05:30',
  email: EMAIL,
  phone: '+91 76196 43020',
  phoneHref: '+917619643020',
  available: true,
  availability: 'Open to database and data engineering roles',
  resume: asset('/resume.html'),
  // The one-line statement that sits under the name.
  statement: 'I make enterprise data fast, correct, and hard to break.',
  intro:
    'PostgreSQL developer working on smart-metering and utility platforms at enterprise scale — PL/pgSQL, JSON-heavy integration, reporting datasets, and the production incidents that sit between them.',
  socials: [
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/dheeraj-poojary-0295552ba/' },
    { label: 'Email', href: `mailto:${EMAIL}` },
    { label: 'Résumé', href: asset('/resume.html') },
    // Add your profile URL, then uncomment:
    // { label: 'GitHub', href: 'https://github.com/your-handle' },
  ],
  marquee: [
    'PostgreSQL',
    'PL/pgSQL',
    'EXPLAIN ANALYZE',
    'JSONB',
    'Pentaho',
    'Airflow',
    'Reconciliation',
    'Index design',
    'Production triage',
  ],
}

export type VisualKey = 'plan' | 'pipeline' | 'reconcile' | 'hierarchy'

export interface CaseSection {
  label: string
  body?: string[]
  bullets?: string[]
}

export interface CodeBlock {
  label: string
  caption: string
  lines: string[]
}

export interface Project {
  slug: string
  title: string
  kicker: string
  year: string
  visual: VisualKey
  size: 'large' | 'small'
  summary: string
  role: string[]
  stack: string[]
  sections: CaseSection[]
  code?: CodeBlock
  outcome: string[]
  lessons: string
}

export const projects: Project[] = [
  {
    slug: 'query-plans',
    title: 'Reading the plan, not guessing',
    kicker: 'Performance',
    year: '2025 — 2026',
    visual: 'plan',
    size: 'large',
    summary:
      'Reporting functions over millions of metering rows had drifted from seconds into minutes. The problem was in the execution plan, not in the query text.',
    role: ['Diagnosis', 'SQL and PL/pgSQL rewrite', 'Index design'],
    stack: ['PostgreSQL', 'PL/pgSQL', 'EXPLAIN (ANALYZE, BUFFERS)', 'pg_stat_statements', 'Indexing'],
    sections: [
      {
        label: 'The problem',
        body: [
          'Reporting functions behind operational dashboards had drifted from fast enough to too slow. They grouped metering reads by consumer and by the distribution hierarchy, joined against wide master tables, and were called directly from the application, so their cost landed on the person waiting for the screen.',
          'Under concurrent use the instance showed sustained CPU pressure and heavy temporary-file activity. Nothing had obviously changed in the code — the data had grown, and the plans had quietly re-decided how to execute.',
        ],
      },
      {
        label: 'System context',
        body: [
          'A smart-metering platform. Meter reads arrive in high-volume tables, are resolved against master data — consumers, meters, the network hierarchy — and roll up into datasets used by dashboards and scheduled exports. The slow paths were PL/pgSQL functions rather than ad-hoc queries, which meant the planner saw them as one opaque block from the caller’s side.',
        ],
      },
      {
        label: 'What made it hard',
        bullets: [
          'The plan looked acceptable when run alone, and was not acceptable under concurrency.',
          'Row estimates were stale after bulk loads, so the planner chose nested loops over large inputs.',
          'JSON payload work happened inside the join, which hid the real cost from a casual read of the SQL.',
          'Functions wrapped row-at-a-time logic in loops, so the planner could never choose a set-based strategy.',
          'The schema could not be changed freely — this was a live platform, not a greenfield model.',
        ],
      },
      {
        label: 'The approach',
        bullets: [
          'Reproduce with realistic parameters and real data distribution, not a toy subset.',
          'Capture EXPLAIN (ANALYZE, BUFFERS) rather than EXPLAIN, so estimated rows could be compared against actual rows and buffer reads against cache hits.',
          'Follow the widening gap between estimated and actual row counts — that gap is what makes the planner pick the wrong join.',
          'Look for sort and hash nodes writing to temporary files, which is where the disk time hides.',
          'Check whether the JSON extraction ran once per row or once per stage.',
          'Rewrite for set-based execution first, then add indexes that match the access pattern the rewrite created.',
        ],
      },
    ],
    code: {
      label: 'Before / after, simplified',
      caption:
        'Illustrative shape of the change, not production code. The gain came from letting the planner work on a smaller, pre-aggregated input.',
      lines: [
        '-- before: aggregate after joining everything',
        'SELECT m.meter_no, sum(r.kwh)',
        'FROM   meter_read r',
        'JOIN   meter m        ON m.id = r.meter_id',
        'JOIN   consumer c     ON c.id = m.consumer_id',
        "WHERE  r.read_date >= $1",
        "  AND  r.payload ->> 'quality' = 'valid'",
        'GROUP  BY m.meter_no;',
        '',
        '-- after: reduce first, join the small side once',
        'WITH reading AS (',
        '  SELECT meter_id,',
        '         sum(kwh) AS kwh',
        '  FROM   meter_read',
        '  WHERE  read_date >= $1',
        "    AND  payload @> '{\"quality\":\"valid\"}'",
        '  GROUP  BY meter_id',
        ')',
        'SELECT m.meter_no, r.kwh',
        'FROM   reading r',
        'JOIN   meter m ON m.id = r.meter_id;',
        '',
        '-- index built without blocking writes',
        'CREATE INDEX CONCURRENTLY meter_read_meter_date',
        '  ON meter_read (meter_id, read_date)',
        '  INCLUDE (kwh);',
      ],
    },
    outcome: [
      'The heaviest reports returned inside the dashboard’s request window again, so they could stay interactive instead of moving to a nightly job.',
      'The instance stopped showing sustained CPU pressure during reporting peaks, and temporary-file writes dropped away from the top of the profile.',
      'The rewrites were set-based, so the next data growth changes the cost curve rather than the architecture.',
      'The indexes were built concurrently, which meant the fix did not need a maintenance window on a live platform.',
    ],
    lessons:
      'A plan that looks fine on its own says little about behaviour under concurrency. Reading estimated against actual rows is unglamorous and almost always finds the answer faster than rewriting from instinct.',
  },
  {
    slug: 'etl-integration',
    title: 'JSON in, reporting out',
    kicker: 'ETL & integration',
    year: '2024 — 2026',
    visual: 'pipeline',
    size: 'large',
    summary:
      'A batch pipeline that turns semi-structured meter events into reporting datasets a utility can be audited on — with the validation to prove it.',
    role: ['ETL development', 'JSONB transformation', 'Data validation'],
    stack: ['PostgreSQL', 'JSONB', 'Pentaho Data Integration', 'Airflow', 'n8n'],
    sections: [
      {
        label: 'The problem',
        body: [
          'Source systems did not agree on shape. Some delivered clean relational rows, others delivered semi-structured payloads whose keys varied by event type and by device generation. Reporting needed one flat, validated, reconciled dataset that a utility could be held to.',
          'The harder requirement was trust. When a number in a report looked wrong, somebody had to be able to say which stage changed it, and why.',
        ],
      },
      {
        label: 'System context',
        body: [
          'Scheduled jobs extract from source systems, transform and type the payloads, enrich records against master data, apply business validation, and load reporting tables. Exceptions do not silently disappear — they are captured with enough context to be investigated and replayed.',
        ],
      },
      {
        label: 'What made it hard',
        bullets: [
          'Payload shape drifted between event types, so a single rigid schema would break on the next device batch.',
          'Late-arriving and duplicate records had to be handled idempotently — a re-run must not double-count.',
          'Master-data enrichment could fail on unmatched keys, which is a data problem, not a job failure.',
          'Validation rules were business rules: overlapping readings, missing intervals, impossible values.',
          'Every stage needed counters, so a reconciliation gap could be traced to one step.',
        ],
      },
      {
        label: 'The approach',
        bullets: [
          'Type the payload once at the boundary: extract the keys the reporting model needs into typed columns, and keep the raw payload for audit.',
          'Use JSONB containment and path operators so filtering happens in the database rather than in application code.',
          'Make every load idempotent with an upsert keyed on the natural identity of the record.',
          'Enrich with a left join against master data and route unmatched rows to an exception set instead of dropping them.',
          'Emit row counts per stage, then reconcile the counts end to end after each run.',
        ],
      },
    ],
    code: {
      label: 'Typed extraction at the boundary',
      caption:
        'Simplified illustration. Reading a path once into a typed column keeps the reporting model flat and lets the planner use ordinary indexes.',
      lines: [
        'WITH typed AS (',
        '  SELECT id,',
        "         payload #>> '{meter,serial}'      AS meter_serial,",
        "         (payload #>> '{reading,total}')::numeric AS total_kwh,",
        "         (payload #>> '{reading,at}')::timestamptz AS read_at,",
        "         payload ->> 'event_type'          AS event_type",
        '  FROM   staging.raw_event',
        "  WHERE  payload @> '{\"event_type\":\"reading\"}'",
        ')',
        'INSERT INTO reporting.meter_reading (event_id, meter_id, total_kwh, read_at)',
        'SELECT t.id, m.id, t.total_kwh, t.read_at',
        'FROM   typed t',
        'JOIN   master.meter m ON m.serial = t.meter_serial',
        'ON CONFLICT (event_id) DO NOTHING;  -- re-runs stay safe',
      ],
    },
    outcome: [
      'Reporting datasets became reproducible: the same input produced the same output, and a re-run could not double-count.',
      'Unmatched master-data keys surfaced as an exception set with a reason, instead of silently reducing a report total.',
      'Failed records could be traced to the stage that altered them, which turned “the numbers look wrong” into a specific question.',
    ],
    lessons:
      'Integration work is mostly the definition of “done”. Once each stage declares what it accepted, rejected and skipped, most data-quality arguments end before they start.',
  },
  {
    slug: 'push-reconciliation',
    title: 'When the push fails quietly',
    kicker: 'Production triage',
    year: '2025',
    visual: 'reconcile',
    size: 'small',
    summary:
      'An outbound API push where “sent” did not mean “accepted”. The reconciliation view that made the difference visible.',
    role: ['Troubleshooting', 'SQL analysis', 'Status modelling'],
    stack: ['PostgreSQL', 'REST APIs', 'Request/response logging', 'Reconciliation SQL'],
    sections: [
      {
        label: 'The problem',
        body: [
          'An outbound push sent records to an external system and recorded them as sent. Downstream, records were missing. Because failures were only counted at the request level, a partially accepted or silently rejected payload looked identical to a success.',
        ],
      },
      {
        label: 'What made it hard',
        bullets: [
          'Failure was visible only in the response body, not in the status column.',
          'Retries had to be safe: a duplicate push is worse than a late one.',
          'Some records were never acknowledged at all — neither success nor explicit error.',
        ],
      },
      {
        label: 'The approach',
        bullets: [
          'Parse the stored request and response logs into a queryable status per record, not per batch.',
          'Model explicit states — pending, accepted, rejected, retrying, orphaned — instead of one boolean.',
          'Reconcile the source set against the acknowledged set on every run, and surface the difference by reason.',
          'Make retries idempotent on the external identifier so a re-send cannot duplicate.',
        ],
      },
    ],
    outcome: [
      'Missing records became a countable, explainable set instead of a support ticket.',
      'Retries were scoped to genuinely failed records, which removed the duplicate-send risk.',
      'Response bodies became the primary diagnostic, so a new failure mode is legible on the first occurrence.',
    ],
    lessons:
      'A boolean success flag is a lie in any integration that can partially fail. Model the states you actually have, and reconciliation stops being detective work.',
  },
  {
    slug: 'meter-history',
    title: 'A meter history field crews can trust',
    kicker: 'Data modelling',
    year: '2024 — 2025',
    visual: 'hierarchy',
    size: 'small',
    summary:
      'Surveys, installations and replacements modelled so a meter’s history — and the network it sits in — stays correct after every field visit.',
    role: ['Schema design', 'Constraint design', 'Quality-control queries'],
    stack: ['PostgreSQL', 'Constraints', 'Window functions', 'Validation SQL'],
    sections: [
      {
        label: 'The problem',
        body: [
          'Field operations change physical reality faster than the database. A meter is replaced, a consumer moves to a new connection, a survey corrects a device that was recorded wrongly. If the model overwrites the old value, the history is gone and consumption gets attributed to the wrong asset.',
        ],
      },
      {
        label: 'What made it hard',
        bullets: [
          'A replacement creates a new device but must not break the reporting continuity of the connection.',
          'The distribution hierarchy is deep and moves: a meter can be reassigned to a different transformer.',
          'Duplicates arrive from both the field app and the survey import.',
        ],
      },
      {
        label: 'The approach',
        bullets: [
          'Keep device identity and connection identity separate, so replacing a meter does not rewrite history.',
          'Effective-date the relationships rather than updating them in place, and query “as of” a date.',
          'Enforce the invariants in the database with keys and constraints, not only in application code.',
          'Write quality-control queries that surface overlaps, gaps and orphaned devices before they reach a report.',
        ],
      },
    ],
    outcome: [
      'Consumption could be attributed to the asset that was actually installed at the time of reading.',
      'Overlapping and orphaned records became detectable before publication rather than after a complaint.',
      'Field-app and survey imports shared one validation path, so the same rule could not pass in one channel and fail in the other.',
    ],
    lessons:
      'Most “reporting bugs” in asset-heavy systems are modelling bugs. Deciding what is an entity and what is a relationship is the expensive decision; the SQL afterwards is comparatively easy.',
  },
]

export const bySlug = (slug: string) => projects.find((p) => p.slug === slug)

export const specialisms = [
  {
    index: '01',
    title: 'Database development',
    body: 'Schema, PL/pgSQL functions and procedures, CTEs, window functions and JSONB access paths. Written so the planner can use them, not just so they run.',
    tools: ['PostgreSQL', 'PL/pgSQL', 'JSONB'],
  },
  {
    index: '02',
    title: 'Performance',
    body: 'Execution plans, buffer statistics, temporary-file spills and index design. Diagnosing what is actually slow before rewriting what looks wrong.',
    tools: ['EXPLAIN ANALYZE', 'Index design', 'pg_stat'],
  },
  {
    index: '03',
    title: 'ETL & integration',
    body: 'Batch pipelines that combine source systems, enrich against master data, validate, and reconcile before anything reaches a report.',
    tools: ['Pentaho', 'Airflow', 'n8n'],
  },
  {
    index: '04',
    title: 'Production support',
    body: 'Failed pushes, orphaned records, connection and transaction problems, vacuum drift. The unglamorous work that keeps a platform trustworthy.',
    tools: ['SQL triage', 'Reconciliation', 'Monitoring'],
  },
]

export const principles = [
  {
    title: 'Measure before rewriting.',
    body: 'Plans and buffer statistics first. The expensive part of a query is rarely the part that looks expensive.',
  },
  {
    title: 'Make failure visible.',
    body: 'A pipeline that fails loudly costs a morning. One that quietly produces wrong numbers costs a quarter and some trust.',
  },
  {
    title: 'Leave it readable.',
    body: 'Code only its author can debug becomes the next person’s incident. Clear beats clever when production is the reader.',
  },
]

export interface SkillGroup {
  title: string
  level: string
  items: string
  note?: string
}

export const skillGroups: SkillGroup[] = [
  {
    title: 'Database development',
    level: 'Production',
    items: 'PostgreSQL, SQL, PL/pgSQL, stored procedures and functions, complex joins, CTEs, window functions, subqueries, dynamic SQL, JSON and JSONB',
    note: 'MySQL: working knowledge, not day-to-day production work',
  },
  {
    title: 'Performance and reliability',
    level: 'Production',
    items: 'EXPLAIN (ANALYZE, BUFFERS), execution-plan analysis, indexing, join strategy, temporary-file and buffer investigation, vacuum and autovacuum monitoring, connection and transaction troubleshooting',
  },
  {
    title: 'ETL and data engineering',
    level: 'Production',
    items:
      'ETL design and integration, Pentaho Data Integration (Kettle), Apache Airflow orchestration, n8n workflows, data transformation and validation, reconciliation, reporting dataset preparation',
  },
  {
    title: 'Reporting',
    level: 'Production',
    items: 'Pentaho Reporting, ReportPlus, dashboard and report dataset design',
  },
  {
    title: 'APIs, version control and tooling',
    level: 'Production',
    items:
      'REST API and database integration, API and function development, Git and GitHub version control, Docker',
    note: 'Python, Go utilities and Java: working knowledge',
  },
  {
    title: 'Currently learning',
    level: 'Learning',
    items: 'Managed PostgreSQL on cloud (RDS, Cloud SQL), dbt, Terraform and CI/CD pipelines, NoSQL and MongoDB',
    note: 'Training and self-directed study only — not yet production experience',
  },
]

export const experience = [
  {
    period: 'Jun 2024 — present',
    title: 'SQL Database Administrator / Database Developer',
    org: 'Prasanna Technologies, Mangaluru',
    detail:
      'PostgreSQL development, ETL design and integration, REST API and database integration, and production support for smart-metering and utility-management platforms: SQL and PL/pgSQL, JSONB transformation, performance investigation, reporting, and data integration.',
  },
  {
    period: 'Jan 2024 — Feb 2024',
    title: 'Frontend Developer Intern',
    org: 'Exelon Circuits, Manipal',
    detail:
      'Responsive interfaces in Nuxt.js and modern frontend tooling. The role that led into database work.',
  },
]

export const education = [
  {
    period: '2022 — 2024',
    title: 'Master of Computer Applications',
    org: 'NMAM Institute of Technology, Nitte',
    detail: 'CGPA 9.10',
  },
  // Confirmed: 2019 — 2022. The resume that said 2019 — 2024 was wrong; it
  // overlapped the MCA, which starts in 2022.
  {
    period: '2019 — 2022',
    title: 'Bachelor of Computer Applications',
    org: 'Sri Bhuvanendra College, Karkala',
    detail: 'CGPA 9.29',
  },
]

export const facts = [
  { label: 'In production databases', value: 'Jun 2024' },
  { label: 'Based in', value: 'Mangaluru, IN' },
  { label: 'Languages', value: 'EN · KN · Tulu · HI' },
]
