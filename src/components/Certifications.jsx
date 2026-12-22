import { useState } from 'react'
import { motion } from 'framer-motion'
import { certifications, mbecCertificates } from '../data/portfolio.js'
import Section from './Section.jsx'
import CertificateRing from './CertificateRing.jsx'
import Icon from './Icon.jsx'

// Courses and committee work are shown separately, in the same layout.
const groups = [
  {
    name: 'Courses',
    heading: 'Professional certifications',
    ring: certifications.flatMap((c) => c.image ?? []),
    list: certifications,
  },
  {
    name: 'Committee & Organization',
    heading: 'Committee & organization certificates',
    ring: Object.values(mbecCertificates),
    list: Object.values(mbecCertificates).map((c) => ({ title: c.caption, issuer: c.date, year: c.date.slice(-4) })),
  },
]

export default function Certifications() {
  const [picked, setPicked] = useState(groups[0].name)
  const group = groups.find((g) => g.name === picked)

  return (
    <Section id="certifications" word="Certificates">
      <div role="group" aria-label="Choose certificate type" className="glass mx-auto mb-5 flex w-fit gap-1 !rounded-full p-2">
        {groups.map(({ name }) => {
          const on = name === picked
          return (
            <button key={name} type="button" aria-pressed={on} onClick={() => setPicked(name)} className={`relative cursor-pointer rounded-full px-4 py-2 text-[13px] transition-colors ${on ? 'text-ink' : 'text-soft hover:text-fg'}`}>
              {on && <motion.span layoutId="certificate-pill" className="absolute inset-0 rounded-full bg-fg" />}
              <span className="relative">{name}</span>
            </button>
          )
        })}
      </div>

      {/* the key gives each group a fresh ring, starting at its first card */}
      <CertificateRing key={group.name} items={group.ring} />

      <div className="glass mt-10 p-7 sm:p-9">
        <h3 className="text-xl font-bold">{group.heading}</h3>
        <ul className="mt-5 grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-3">
          {group.list.map((c) => (
            <li key={c.title} className="flex flex-col border-t border-line pt-5">
              {c.year ? <p className="outlined text-4xl">{c.year}</p> : <Icon name="award" className="size-9" />}
              <h4 className="mt-3 leading-snug font-semibold">{c.title}</h4>
              <p className="mt-1 text-sm text-soft">{c.issuer}</p>
              {c.link && (
                <a href={c.link.url} target="_blank" rel="noopener noreferrer" className="btn btn-sm mt-4 self-start">
                  <Icon name="external" className="size-4" /> {c.link.label}
                </a>
              )}
            </li>
          ))}
        </ul>
      </div>
    </Section>
  )
}
