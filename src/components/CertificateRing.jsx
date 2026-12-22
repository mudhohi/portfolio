import { useRef, useState } from 'react'
import CubeArrows from './CubeArrows.jsx'
import { Lightbox } from './Media.jsx'

const mod = (value, n) => ((value % n) + n) % n

// Certificates on a 3D ring: drag, use the arrows or dots, select the front one to enlarge it.
export default function CertificateRing({ items }) {
  const count = items.length
  // a short list goes round twice, so there are always cards on both sides of the front one
  const cards = count < 6 ? [...items, ...items] : items
  const slots = cards.length
  const step = 360 / slots
  const [angle, setAngle] = useState(0)
  const [dragging, setDragging] = useState(false)
  const [open, setOpen] = useState(null)
  const drag = useRef(null)
  const dragged = useRef(false)

  const position = -angle / step // which card faces front, fractional while dragging
  const front = mod(Math.round(position), slots)
  const active = front % count
  const item = items[active]

  const turn = (by) => setAngle((a) => (Math.round(a / step) - by) * step)
  const goTo = (i) => {
    let by = mod(i - active, count)
    if (by > count / 2) by -= count
    if (by) turn(by)
  }
  const bringToFront = (slot) => {
    let by = mod(slot - front, slots)
    if (by > slots / 2) by -= slots
    if (by) turn(by)
  }

  const onPointerDown = (event) => {
    dragged.current = false
    if (event.button === 0) drag.current = { id: event.pointerId, x: event.clientX, from: angle }
  }
  const onPointerMove = (event) => {
    const d = drag.current
    if (!d || d.id !== event.pointerId) return
    const dx = event.clientX - d.x
    if (!dragged.current) {
      if (Math.abs(dx) < 6) return
      dragged.current = true
      setDragging(true)
      event.currentTarget.setPointerCapture(event.pointerId)
    }
    setAngle(d.from + dx * 0.3)
  }
  const onPointerEnd = () => {
    drag.current = null
    if (!dragging) return
    setDragging(false)
    setAngle((a) => Math.round(a / step) * step)
  }

  return (
    <div>
      {/* more cards need a wider circle so neighbours do not cut into each other */}
      <div className="cert-stage" style={{ '--fit': 0.565 / Math.tan(Math.PI / slots) }} onPointerDown={onPointerDown} onPointerMove={onPointerMove} onPointerUp={onPointerEnd} onPointerCancel={onPointerEnd}>
        <ul className="cert-ring" style={{ transform: `translateZ(calc(var(--radius) * -1)) rotateY(${angle}deg)`, transition: dragging ? 'none' : undefined }}>
          {cards.map((card, i) => {
            const around = mod(i - position, slots)
            const distance = Math.min(around, slots - around)
            // the second copy of a card is left out of the tab order and screen readers
            const copy = mod(i - front + Math.floor((count - 1) / 2), slots) >= count
            return (
              <li key={`${card.src}-${i}`} aria-hidden={copy || undefined} className="cert-card" style={{ transform: `rotateY(${i * step}deg) translateZ(var(--radius))`, opacity: distance < 0.5 ? 1 : distance < 1.5 ? 0.42 : 0.12 }}>
                <button
                  type="button"
                  tabIndex={copy ? -1 : undefined}
                  aria-label={i === front ? `Enlarge: ${card.alt}` : `Bring to front: ${card.caption}`}
                  onClick={() => !dragged.current && (i === front ? setOpen(active) : bringToFront(i))}
                  onFocus={(e) => e.currentTarget.matches(':focus-visible') && bringToFront(i)}
                  className="block w-full cursor-pointer overflow-hidden rounded-xl border border-white/30"
                >
                  <img src={card.thumb} alt="" loading="lazy" draggable="false" className="aspect-[1.414] w-full object-cover" />
                </button>
              </li>
            )
          })}
        </ul>
      </div>

      <div className="glass mx-auto flex max-w-2xl flex-col items-center gap-4 p-5 sm:flex-row sm:justify-between">
        <p aria-live="polite" className="text-center text-sm sm:text-left">
          <span className="block font-semibold">{item.caption}</span>
          <span className="block text-soft">{item.date}</span>
          {item.number && <span className="block text-xs text-soft">{item.number}</span>}
        </p>
        <CubeArrows className="flex shrink-0 gap-3" onPrev={() => turn(-1)} onNext={() => turn(1)} labels={['Previous certificate', 'Next certificate']} />
      </div>
      <div className="mt-4 flex justify-center gap-4">
        {items.map((card, i) => (
          <button key={card.src} type="button" aria-label={`Show ${card.caption}`} aria-pressed={i === active} onClick={() => goTo(i)} className={`size-3 cursor-pointer rounded-full border-2 border-fg ${i === active ? 'bg-transparent' : 'bg-fg'}`} />
        ))}
      </div>
      {open !== null && <Lightbox items={items} index={open} onChange={(i) => { setOpen(i); goTo(i) }} onClose={() => setOpen(null)} />}
    </div>
  )
}
