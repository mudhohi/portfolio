import { useId, useRef, useState } from 'react'
import { AnimatePresence, motion, useScroll } from 'framer-motion'
import { experience } from '../data/portfolio.js'
import Section from './Section.jsx'
import Icon from './Icon.jsx'
import { CertificateButtons, ImageGrid } from './Media.jsx'

function Role({ role, startOpen }) {
  const [open, setOpen] = useState(startOpen)
  const panelId = useId()

  return (
    <li className="relative pl-7 sm:pl-10">
      <span aria-hidden="true" className={`absolute top-9 left-0 size-3 -translate-x-[5px] rounded-full border-2 border-fg transition-colors ${open ? 'bg-ink' : 'bg-fg'}`} />
      <article className="glass">
        <h4>
          <button type="button" aria-expanded={open} aria-controls={panelId} onClick={() => setOpen(!open)} className="flex w-full cursor-pointer items-center justify-between gap-4 rounded-[inherit] p-5 text-left sm:px-7 sm:py-6">
            <span>
              <span className="block text-[13px] font-light text-soft">{role.date}</span>
              <span className="mt-1 block leading-snug font-semibold">{role.title}</span>
            </span>
            <span aria-hidden="true" className={`round !size-9 text-xl leading-none ${open ? 'rotate-45' : ''}`}>+</span>
          </button>
        </h4>
        <AnimatePresence initial={false}>
          {open && (
            <motion.div id={panelId} initial={{ height: 0 }} animate={{ height: 'auto' }} exit={{ height: 0 }} transition={{ duration: 0.3 }} className="overflow-hidden">
              <div className="px-5 pb-6 sm:px-7">
                <p className="max-w-3xl text-sm leading-7 text-soft">{role.description}</p>
                {role.awards && (
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {role.awards.map((name) => (
                      <li key={name}>
                        <a href="#awards" className="chip !border-prism-amber/60 !text-prism-amber hover:bg-prism-amber/10"><Icon name="award" className="size-4" /> {name}</a>
                      </li>
                    ))}
                  </ul>
                )}
                {role.photos && (
                  <ImageGrid items={role.photos} className={`mt-5 ${role.photos.length > 1 ? 'grid-cols-2 lg:grid-cols-4' : 'max-w-xs grid-cols-1'}`} />
                )}
                {(role.certificates || role.link) && (
                  <div className="mt-5 flex flex-wrap gap-2">
                    {role.certificates && <CertificateButtons items={role.certificates} />}
                    {role.link && (
                      <a href={role.link.url} target="_blank" rel="noopener noreferrer" className="btn btn-sm">
                        <Icon name="external" className="size-4" /> {role.link.label}
                      </a>
                    )}
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </article>
    </li>
  )
}

function Organization({ org }) {
  const ref = useRef(null)
  // the timeline lights up as you read down it
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 75%', 'end 55%'] })

  return (
    <div>
      <div className="mb-5 flex flex-wrap items-baseline justify-between gap-x-4">
        <h3 className="glass !rounded-full px-5 py-2 font-semibold">{org.organization}</h3>
        <p className="glass flex gap-3 !rounded-full px-4 py-2 text-[13px] text-soft"><span>{org.position}</span><span>{org.period}</span></p>
      </div>
      <div ref={ref} className="relative ml-1.5">
        <span aria-hidden="true" className="absolute inset-y-0 left-0 w-px bg-line" />
        <motion.span aria-hidden="true" style={{ scaleY: scrollYProgress }} className="absolute inset-y-0 left-0 w-0.5 origin-top bg-linear-to-b from-prism-blue via-fg to-prism-amber" />
        <ol className="space-y-4">
          {org.roles.map((role, i) => <Role key={role.title + role.date} role={role} startOpen={i === 0} />)}
        </ol>
      </div>
      {org.gallery && (
        <div className="glass mt-4 ml-8 p-5 sm:ml-[46px] sm:p-7">
          <h4 className="mb-4 text-sm font-semibold">Documentation</h4>
          <ImageGrid items={org.gallery} className="grid-cols-2 lg:grid-cols-4" />
        </div>
      )}
    </div>
  )
}

export default function Experience() {
  return (
    <Section id="experience" word="Experience">
      <div className="space-y-14">
        {experience.map((org) => <Organization key={org.organization} org={org} />)}
      </div>
    </Section>
  )
}
