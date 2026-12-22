import { useEffect, useRef, useState } from 'react'
import Icon from './Icon.jsx'

const iconButton = 'round !size-9'

// Full-screen viewer on the native <dialog>, which handles focus trapping and Esc.
export function Lightbox({ items, index, onChange, onClose }) {
  const ref = useRef(null)
  const item = items[index]
  const many = items.length > 1
  const step = (by) => onChange((index + by + items.length) % items.length)
  const close = () => ref.current.close()

  useEffect(() => {
    if (!ref.current.open) ref.current.showModal()
  }, [])

  return (
    <dialog
      ref={ref}
      aria-label={item.caption}
      onClose={onClose}
      onClick={(e) => e.target === e.currentTarget && close()}
      onKeyDown={(e) => {
        if (many && e.key === 'ArrowLeft') step(-1)
        if (many && e.key === 'ArrowRight') step(1)
      }}
      className="m-auto w-[min(96vw,64rem)] max-w-none rounded-3xl border border-line bg-[#0b0b10] p-0 text-left text-fg backdrop:bg-black/80 backdrop:backdrop-blur-md"
    >
      <div className="flex items-start justify-between gap-4 border-b border-line p-3">
        <p className="text-sm">
          {item.caption}
          {item.date && (
            <span className="block text-xs text-soft">
              {item.date}
              {item.number && ` · ${item.number}`}
            </span>
          )}
        </p>
        <button type="button" onClick={close} aria-label="Close" className={iconButton}>
          <Icon name="close" />
        </button>
      </div>
      <div className="flex min-h-[40dvh] items-center justify-center">
        <img key={item.src} src={item.src} alt={item.alt} className="max-h-[70dvh] max-w-full object-contain" />
      </div>
      {many && (
        <div className="flex items-center justify-center gap-4 border-t border-line p-3">
          <button type="button" onClick={() => step(-1)} aria-label="Previous image" className={iconButton}>
            <Icon name="left" />
          </button>
          <span className="text-xs text-soft">{index + 1} / {items.length}</span>
          <button type="button" onClick={() => step(1)} aria-label="Next image" className={iconButton}>
            <Icon name="right" />
          </button>
        </div>
      )}
    </dialog>
  )
}

// Clickable thumbnails with captions.
export function ImageGrid({ items, className = '', ratio = 'aspect-[4/3]' }) {
  const [open, setOpen] = useState(null)

  return (
    <>
      <ul className={`grid gap-3 ${className}`}>
        {items.map((item, i) => (
          <li key={item.src}>
            <button
              type="button"
              onClick={() => setOpen(i)}
              aria-label={`Enlarge: ${item.alt}`}
              className="group block w-full cursor-pointer overflow-hidden rounded-xl border border-line bg-ink transition-colors hover:border-white/70"
            >
              <img src={item.thumb} alt="" loading="lazy" className={`${ratio} w-full object-cover transition-transform duration-300 group-hover:scale-105`} />
            </button>
            <p className="mt-1.5 text-[11px] leading-snug text-soft">
              {item.caption}
              {item.date && <span className="block">{item.date}</span>}
            </p>
          </li>
        ))}
      </ul>
      {open !== null && <Lightbox items={items} index={open} onChange={setOpen} onClose={() => setOpen(null)} />}
    </>
  )
}

// Compact "View certificate" buttons for the experience timeline.
export function CertificateButtons({ items }) {
  const [open, setOpen] = useState(null)

  return (
    <>
      {items.map((item, i) => (
        <button key={item.src} type="button" onClick={() => setOpen(i)} className="btn btn-sm">
          <Icon name="award" className="size-4" /> {item.label ?? 'View certificate'}
        </button>
      ))}
      {open !== null && <Lightbox items={items} index={open} onChange={setOpen} onClose={() => setOpen(null)} />}
    </>
  )
}
