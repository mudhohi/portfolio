import { certifications, mbecCertificates } from '../data/portfolio.js'
import Section from './Section.jsx'
import CertificateRing from './CertificateRing.jsx'
import Icon from './Icon.jsx'

// course certificates that have an image come first, then the MBEC ones
const ringItems = [...certifications.flatMap((c) => c.image ?? []), ...Object.values(mbecCertificates)]

export default function Certifications() {
  return (
    <Section id="certifications" word="Certificates">
      <h3 className="sr-only">Certificates from courses and MBEC activities</h3>
      <CertificateRing items={ringItems} />
      <div className="glass mt-10 p-7 sm:p-9">
        <h3 className="text-xl font-bold">Professional certifications</h3>
        <ul className="mt-5 grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-3">
          {certifications.map((c) => (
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
