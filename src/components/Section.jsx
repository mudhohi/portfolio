import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'

// A section headed by a huge word that the glass panels frost as they pass over it.
export default function Section({ id, word, children }) {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const opacity = useTransform(scrollYProgress, [0, 0.14], [1, 0.4])

  return (
    <section ref={ref} id={id} aria-labelledby={`${id}-title`} className="relative pt-16 pb-10 sm:pt-24">
      <motion.h2 id={`${id}-title`} className="giant" style={{ opacity }}>{word}</motion.h2>
      <div className="relative z-10">{children}</div>
    </section>
  )
}
