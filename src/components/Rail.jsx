import { useEffect, useState } from 'react'

const stops = [
  ['profile', 'Profile'], ['about', 'About'], ['skills', 'Skills'], ['projects', 'Projects'],
  ['experience', 'Experience'], ['awards', 'Awards'], ['certifications', 'Certificates'], ['play', 'Play'], ['contact', 'Contact'],
]

// The hero's dots, carried down the page to show which section you are in.
export default function Rail() {
  const [current, setCurrent] = useState(null)

  useEffect(() => {
    const onScroll = () => {
      const atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4
      let found = null
      for (const [id] of stops) {
        if ((document.getElementById(id)?.getBoundingClientRect().top ?? Infinity) <= window.innerHeight * 0.45) found = id
      }
      setCurrent(atEnd ? 'contact' : found)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  return (
    <nav aria-label="Page sections" className={`fixed top-1/2 right-3 z-40 hidden -translate-y-1/2 flex-col gap-4 transition-[opacity,visibility] duration-300 lg:flex ${current ? 'visible opacity-100' : 'invisible opacity-0'}`}>
      {stops.map(([id, label]) => (
        <a
          key={id}
          href={`#${id}`}
          aria-label={label}
          aria-current={current === id ? 'true' : undefined}
          className={`group relative size-2.5 rounded-full border-2 border-fg transition-colors ${current === id ? 'bg-transparent' : 'bg-fg'}`}
        >
          <span className="pointer-events-none absolute top-1/2 right-5 -translate-y-1/2 rounded-full border border-line bg-[#0b0b10] px-3 py-1 text-xs whitespace-nowrap opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
            {label}
          </span>
        </a>
      ))}
    </nav>
  )
}
