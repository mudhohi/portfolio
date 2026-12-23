import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { projectFilters, projects, projectsUsing } from '../data/portfolio.js'
import Section from './Section.jsx'
import Icon from './Icon.jsx'
import { ImageGrid } from './Media.jsx'

export default function Projects({ skill, onClearSkill }) {
  const [filter, setFilter] = useState('All')
  const visible = skill ? projectsUsing(skill) : filter === 'All' ? projects : projects.filter((p) => p.categories.includes(filter))

  const choose = (name) => {
    onClearSkill()
    setFilter(name)
  }

  return (
    <Section id="projects" word="Projects">
      <div className="glass mb-5 flex items-center justify-between gap-4 p-3 sm:px-5">
        <div role="group" aria-label="Filter projects by category" className="flex flex-wrap gap-1">
          {projectFilters.map((name) => {
            const on = !skill && filter === name
            return (
              <button key={name} type="button" aria-pressed={on} onClick={() => choose(name)} className={`relative cursor-pointer rounded-full px-4 py-2 text-[13px] transition-colors ${on ? 'text-ink' : 'text-soft hover:text-fg'}`}>
                {on && <motion.span layoutId="filter-pill" className="absolute inset-0 rounded-full bg-fg" />}
                <span className="relative">{name}</span>
              </button>
            )
          })}
          {skill && (
            <button type="button" onClick={() => choose('All')} aria-label={`Stop filtering by ${skill}`} className="flex cursor-pointer items-center gap-2 rounded-full bg-fg px-4 py-2 text-[13px] text-ink">
              Uses {skill} <Icon name="close" className="size-3.5" />
            </button>
          )}
        </div>
        <p aria-hidden="true" className="outlined text-4xl max-sm:hidden sm:text-6xl">{visible.length}</p>
      </div>
      <p className="sr-only" aria-live="polite">{visible.length} projects shown</p>

      <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout" initial={false}>
          {visible.map((p) => (
            <motion.li key={p.title} layout initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }} transition={{ duration: 0.3 }}>
              <article className="glass tilt flex h-full flex-col p-6">
                {p.status && <p className="chip mb-3 self-start !border-prism-amber/60 !text-prism-amber">{p.status}</p>}
                <h3 className="text-[17px] leading-snug font-semibold">{p.title}</h3>
                <p className="mt-3 text-[13.5px] leading-7 text-soft">{p.description}</p>
                {p.images && <ImageGrid items={p.images} ratio="aspect-[8/5]" className={`mt-4 ${p.images.length > 1 ? 'grid-cols-2' : 'grid-cols-1'}`} />}
                <ul className="mt-auto flex flex-wrap gap-2 pt-5">
                  {p.tags.map((t) => <li key={t} className="chip">{t}</li>)}
                </ul>
                {(p.demo || p.repo) && (
                  <div className="mt-5 flex flex-wrap gap-2">
                    {p.demo && (
                      <a href={p.demo} target="_blank" rel="noopener noreferrer" aria-label={`${p.demoLabel ?? 'Live demo'}: ${p.title}`} className="btn btn-sm btn-solid">
                        <Icon name="external" className="size-4" /> {p.demoLabel ?? 'Live demo'}
                      </a>
                    )}
                    {p.repo && (
                      <a href={p.repo} target="_blank" rel="noopener noreferrer" aria-label={`GitHub: ${p.title}`} className="btn btn-sm">
                        <Icon name="github" className="size-4" /> GitHub
                      </a>
                    )}
                  </div>
                )}
              </article>
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>
    </Section>
  )
}
