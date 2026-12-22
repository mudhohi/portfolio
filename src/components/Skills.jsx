import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { projectsUsing, skills } from '../data/portfolio.js'
import Section from './Section.jsx'
import Icon from './Icon.jsx'

export default function Skills({ onShowProjects }) {
  const [picked, setPicked] = useState(null)
  const matches = picked ? projectsUsing(picked) : []

  return (
    <Section id="skills" word="Skills">
      <div className="grid gap-5 md:grid-cols-3">
        {skills.map((group, i) => (
          <article key={group.title} className={`glass p-6 sm:p-7 ${i === skills.length - 1 ? 'md:col-span-3' : ''}`}>
            <h3 className="mb-4 font-semibold">{group.title}</h3>
            <ul className="flex flex-wrap gap-2">
              {group.items.map((item) => {
                const count = projectsUsing(item).length
                if (!count) return <li key={item} className="chip">{item}</li>
                const on = picked === item
                return (
                  <li key={item}>
                    <button
                      type="button"
                      aria-pressed={on}
                      onClick={() => setPicked(on ? null : item)}
                      className={`chip cursor-pointer transition-colors ${on ? '!border-fg bg-fg !text-ink' : '!border-white/45 !text-fg hover:bg-white/15'}`}
                    >
                      {item}
                      <span className={`grid size-[18px] place-items-center rounded-full text-[10px] font-semibold ${on ? 'bg-ink text-fg' : 'bg-fg text-ink'}`}>{count}</span>
                    </button>
                  </li>
                )
              })}
            </ul>
          </article>
        ))}
      </div>
      <p className="mt-4 text-center text-sm text-soft">Select a numbered skill to see the projects that use it.</p>

      <AnimatePresence>
        {picked && (
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 24 }}
            className="glass sticky bottom-4 z-20 mx-auto mt-4 max-w-2xl p-5"
          >
            <div className="flex items-center justify-between gap-4">
              <p aria-live="polite" className="font-semibold">{picked} appears in {matches.length} {matches.length === 1 ? 'project' : 'projects'}</p>
              <button type="button" onClick={() => setPicked(null)} aria-label="Close" className="round !size-8"><Icon name="close" className="size-4" /></button>
            </div>
            <ul className="mt-2 space-y-1 text-sm text-soft">
              {matches.map((p) => <li key={p.title}>{p.title}</li>)}
            </ul>
            <button type="button" onClick={() => onShowProjects(picked)} className="btn btn-solid btn-sm mt-4">Show these projects</button>
          </motion.div>
        )}
      </AnimatePresence>
    </Section>
  )
}
