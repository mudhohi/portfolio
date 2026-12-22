import { useEffect, useRef, useState } from 'react'

// Puts the glass-cube scene inside containerRef. `lines` must be a stable array.
export default function useGlassScene(containerRef, lines, { id, lazy = false } = {}) {
  const sceneRef = useRef(null)
  const [state, setState] = useState('loading') // loading | ready | failed

  useEffect(() => {
    const container = containerRef.current
    // A fresh canvas per mount, so a remount never reuses a disposed WebGL context.
    const canvas = document.createElement('canvas')
    canvas.className = 'stage-canvas'
    if (id) canvas.id = id
    canvas.setAttribute('aria-label', 'Rotatable glass cube. Drag to rotate.')
    container.prepend(canvas)
    let cancelled = false
    let watcher

    // Three.js is loaded separately so the rest of the page appears first.
    const build = () =>
      import('../three/glassScene.js')
        .then(({ createGlassScene }) => {
          if (cancelled) return
          sceneRef.current = createGlassScene({ canvas, container, lines, onReady: () => setState('ready') })
        })
        .catch(() => !cancelled && setState('failed'))

    if (lazy) {
      watcher = new IntersectionObserver(([entry]) => {
        if (!entry.isIntersecting) return
        watcher.disconnect()
        build()
      }, { rootMargin: '600px' })
      watcher.observe(container)
    } else {
      build()
    }

    return () => {
      cancelled = true
      watcher?.disconnect()
      sceneRef.current?.dispose()
      sceneRef.current = null
      canvas.remove()
    }
  }, [containerRef, lines, id, lazy])

  return { sceneRef, state }
}
