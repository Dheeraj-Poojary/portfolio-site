import type { Project } from '../../data/site'
import { cx } from '../lib/cx'
import { CaseVisual } from '../visuals'
import { motion } from 'motion/react'
import { Link } from 'react-router'
import { ArrowUpRight } from 'lucide-react'

export function WorkCard({ project, index = 0 }: { project: Project; index?: number }) {
  const large = project.size === 'large'
  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -8% 0px' }}
      transition={{ duration: 0.85, delay: (index % 2) * 0.08, ease: [0.22, 1, 0.36, 1] }}
      className={cx(large ? 'md:col-span-2' : 'md:col-span-1')}
    >
      <Link to={`/work/${project.slug}`} className="group block">
        {/* 16:10 is the viewBox ratio of the schematics, so nothing crops. */}
        <div className="relative aspect-[16/10] overflow-hidden rounded-image border border-line bg-surface transition-colors duration-500 group-hover:border-line-strong">
          <div className="size-full transition-transform duration-[1400ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.02]">
            <CaseVisual kind={project.visual} className="size-full" />
          </div>
          <span className="mono-label absolute right-4 top-4 tabular-nums text-faint">
            {String(index + 1).padStart(2, '0')}
          </span>
          <span className="absolute bottom-4 right-4 grid size-9 place-items-center rounded-full border border-line-strong bg-bg/70 text-muted opacity-0 backdrop-blur transition-all duration-500 group-hover:opacity-100 group-hover:text-accent">
            <ArrowUpRight className="size-4" />
          </span>
        </div>

        <div className="mt-5 flex items-start justify-between gap-6">
          <div className="min-w-0">
            <h3 className={cx('font-display text-balance', large ? 'text-[30px] sm:text-[40px]' : 'text-[24px] sm:text-[28px]')}>
              {project.title}
            </h3>
            <p className={cx('mt-2 max-w-xl text-pretty text-muted', large ? 'text-[15.5px]' : 'text-[14.5px]')}>{project.summary}</p>
          </div>
          <p className="mono-label mt-2 hidden shrink-0 text-right sm:block">
            {project.kicker}
            <span className="mt-1 block tabular-nums text-faint">{project.year}</span>
          </p>
        </div>
      </Link>
    </motion.div>
  )
}
