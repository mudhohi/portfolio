import { useState } from 'react'
import { awards } from '../data/portfolio.js'
import Section from './Section.jsx'
import { Lightbox } from './Media.jsx'

function Poster({ image, className, onOpen }) {
  return (
    <button type="button" onClick={onOpen} aria-label={`Enlarge: ${image.alt}`} className={`poster ${className}`}>
      <img src={image.thumb} alt="" loading="lazy" aria-hidden="true" className="poster-fill" />
      <img src={image.thumb} alt="" loading="lazy" />
    </button>
  )
}

export default function Awards() {
  const [open, setOpen] = useState(null)
  const [first, ...others] = awards

  return (
    <Section id="awards" word="Awards">
      <article className="glass grid gap-5 p-3 sm:p-4 md:grid-cols-[1.15fr_1fr] md:items-center md:gap-8">
        <Poster image={first.image} className="aspect-[1.414]" onOpen={() => setOpen(0)} />
        <div className="px-3 pb-4 md:px-0 md:pr-6 md:pb-0">
          <h3 className="text-2xl leading-snug font-bold sm:text-3xl">{first.title}</h3>
          <p className="mt-2 text-sm font-light">{first.context}</p>
          <p className="mt-5 text-sm leading-7 text-soft">{first.description}</p>
          <p className="mt-4 text-xs text-soft">Certificate no. {first.image.number}</p>
        </div>
      </article>

      <ul className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {others.map((award, i) => (
          <li key={award.title}>
            <article className="glass tilt flex h-full flex-col p-3">
              <Poster image={award.image} className="aspect-[4/5]" onOpen={() => setOpen(i + 1)} />
              <div className="px-2 pt-4 pb-2">
                <h3 className="leading-snug font-semibold">{award.title}</h3>
                <p className="mt-1 text-xs leading-5 text-soft">{award.context}</p>
                {award.description && <p className="mt-3 text-[13px] leading-6 text-soft">{award.description}</p>}
                {award.tags && (
                  <ul className="mt-3 flex flex-wrap gap-1.5">
                    {award.tags.map((tag) => <li key={tag} className="chip !text-[11px]">{tag}</li>)}
                  </ul>
                )}
              </div>
            </article>
          </li>
        ))}
      </ul>

      {open !== null && <Lightbox items={awards.map((a) => a.image)} index={open} onChange={setOpen} onClose={() => setOpen(null)} />}
    </Section>
  )
}
