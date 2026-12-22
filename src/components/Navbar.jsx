import { useEffect, useState } from 'react'
import { hero, navLinks } from '../data/portfolio.js'
import Icon from './Icon.jsx'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [shown, setShown] = useState(false)

  // The 3D hero has its own menu; this bar slides in once the hero is scrolled past.
  useEffect(() => {
    const onScroll = () => {
      const past = window.scrollY > (document.getElementById('hero')?.offsetHeight ?? 600) - 80
      setShown(past)
      if (!past) setOpen(false)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  const links = navLinks.map((label) => (
    <a
      key={label}
      href={label === 'About' ? '#profile' : `#${label.toLowerCase()}`} // About starts at the photo and name
      onClick={() => setOpen(false)}
      className="relative py-2 text-sm font-medium after:absolute after:inset-x-0 after:bottom-1 after:h-px after:origin-right after:scale-x-0 after:bg-fg after:transition-transform after:duration-300 hover:after:origin-left hover:after:scale-x-100"
    >
      {label}
    </a>
  ))

  return (
    <header className={`fixed inset-x-3 top-3 z-50 mx-auto max-w-6xl transition-[translate,visibility] duration-300 sm:inset-x-6 ${shown ? 'visible translate-y-0' : 'invisible -translate-y-[130%]'}`}>
      <nav aria-label="Main" className="glass flex h-14 items-center justify-between !rounded-full pr-2 pl-5">
        <a href="#hero" className="flex items-center gap-2 text-[15px]">
          <i aria-hidden="true" className="h-7 w-3.5 rounded-r-full bg-fg" />
          <span><b className="font-bold">{hero.logo[0]}</b> {hero.logo[1]}</span>
        </a>
        <div className="hidden gap-5 lg:flex xl:gap-7">{links}</div>
        <div className="flex items-center gap-2">
          <a href="#contact" className="btn btn-sm !rounded-full max-[360px]:hidden">Contact Me</a>
          <button type="button" className="round !size-9 lg:hidden" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? 'Close menu' : 'Open menu'}>
            <Icon name={open ? 'close' : 'menu'} className="size-4" />
          </button>
        </div>
      </nav>
      {open && (
        <div id="mobile-menu" className="mt-2 flex flex-col items-start rounded-3xl border border-line bg-[#0b0b10] px-6 py-3 lg:hidden">{links}</div>
      )}
    </header>
  )
}
