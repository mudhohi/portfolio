import { useEffect } from 'react'

// One listener for the whole page: lights the .glass panel under the pointer, and tilts those marked .tilt.
export default function usePointerLight() {
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)')
    let tilted = null

    const flatten = () => {
      for (const name of ['--rx', '--ry', '--px', '--py']) tilted?.style.removeProperty(name)
      tilted = null
    }

    const move = (event) => {
      const panel = event.target.closest?.('.glass')
      if (tilted && tilted !== panel) flatten()
      if (!panel) return
      const box = panel.getBoundingClientRect()
      const x = event.clientX - box.left
      const y = event.clientY - box.top
      panel.style.setProperty('--mx', `${x}px`)
      panel.style.setProperty('--my', `${y}px`)
      if (!panel.classList.contains('tilt') || event.pointerType === 'touch' || reduce.matches) return
      const px = x / box.width - 0.5
      const py = y / box.height - 0.5
      panel.style.setProperty('--px', px.toFixed(3))
      panel.style.setProperty('--py', py.toFixed(3))
      panel.style.setProperty('--ry', `${(px * 7).toFixed(2)}deg`)
      panel.style.setProperty('--rx', `${(py * -7).toFixed(2)}deg`)
      tilted = panel
    }

    document.addEventListener('pointermove', move, { passive: true })
    document.addEventListener('pointerdown', move, { passive: true })
    document.documentElement.addEventListener('pointerleave', flatten)
    return () => {
      document.removeEventListener('pointermove', move)
      document.removeEventListener('pointerdown', move)
      document.documentElement.removeEventListener('pointerleave', flatten)
    }
  }, [])
}
