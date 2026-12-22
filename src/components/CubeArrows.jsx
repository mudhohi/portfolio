function Arrow({ d }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={d} />
    </svg>
  )
}

// The hero's two round arrows.
export default function CubeArrows({ onPrev, onNext, labels = ['Rotate cube left', 'Rotate cube right'], className = 'arrows' }) {
  return (
    <div className={className}>
      <button type="button" className="arrow" id={className === 'arrows' ? 'prev' : undefined} aria-label={labels[0]} onClick={onPrev}>
        <Arrow d="M19 12H5M11 6l-6 6 6 6" />
      </button>
      <button type="button" className="arrow" id={className === 'arrows' ? 'next' : undefined} aria-label={labels[1]} onClick={onNext}>
        <Arrow d="M5 12h14M13 6l6 6-6 6" />
      </button>
    </div>
  )
}
