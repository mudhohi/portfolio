import { awards, certifications, education, mbecCertificates, profile, projects } from '../data/portfolio.js'
import Section from './Section.jsx'

export default function About() {
  const stats = [
    { value: profile.gpa.split('/')[0], label: `GPA out of ${profile.gpa.split('/')[1]}` },
    { value: projects.length, label: 'projects', href: '#projects' },
    { value: awards.length, label: 'awards', href: '#awards' },
    { value: certifications.length + Object.keys(mbecCertificates).length, label: 'certificates', href: '#certifications' },
  ]

  return (
    <Section id="about" word="About">
      <div className="grid gap-5 lg:grid-cols-5">
        <article className="glass flex flex-col justify-between gap-8 p-7 sm:p-9 lg:col-span-3">
          <p className="text-[15px] leading-8 text-soft sm:text-[17px] sm:leading-9">{profile.about}</p>
          <ul className="grid grid-cols-2 gap-x-3 gap-y-5 border-t border-line pt-6 sm:grid-cols-4">
            {stats.map(({ value, label, href }) => {
              const Tag = href ? 'a' : 'div'
              return (
                <li key={label}>
                  <Tag href={href} className="group block">
                    <span className={`outlined block text-4xl sm:text-6xl ${href ? 'transition-colors group-hover:text-fg' : ''}`}>{value}</span>
                    <span className="mt-2 block text-xs text-soft sm:text-sm">{label}</span>
                  </Tag>
                </li>
              )
            })}
          </ul>
        </article>
        <article className="glass p-7 sm:p-9 lg:col-span-2">
          <h3 className="text-xl font-bold">{education.school}</h3>
          <p className="mt-1 text-sm text-soft">{education.program}</p>
          <p className="mt-1 text-sm text-soft">{education.period}</p>
          <h4 className="mt-7 mb-3 text-sm font-semibold">Coursework</h4>
          <ul className="flex flex-wrap gap-2">
            {education.coursework.map((c) => <li key={c} className="chip">{c}</li>)}
          </ul>
          <p className="mt-7 border-t border-line pt-5 text-sm text-soft">
            Based in {profile.location}.<br />Languages: {profile.languages}.
          </p>
        </article>
      </div>
    </Section>
  )
}
