import { useEffect, useRef, useState } from 'react'
import { contactStage, profile, socials } from '../data/portfolio.js'
import useGlassScene from '../hooks/useGlassScene.js'
import CubeArrows from './CubeArrows.jsx'
import Icon from './Icon.jsx'
import SocialLinks from './SocialLinks.jsx'

const whatsapp = socials.find((s) => s.icon === 'whatsapp')

export default function Contact() {
  const stageRef = useRef(null)
  const { sceneRef, state } = useGlassScene(stageRef, contactStage, { lazy: true })
  const [status, setStatus] = useState('idle') // idle | copied | failed

  useEffect(() => {
    if (status === 'idle') return
    const timer = setTimeout(() => setStatus('idle'), 2500)
    return () => clearTimeout(timer)
  }, [status])

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email)
      setStatus('copied')
    } catch {
      setStatus('failed')
    }
  }

  return (
    <footer id="contact" aria-labelledby="contact-title" className="relative mt-10">
      {/* the cube returns to close the page */}
      <div ref={stageRef} className="relative h-[clamp(400px,74svh,700px)] overflow-hidden">
        {state === 'failed' ? (
          <p aria-hidden="true" className="absolute inset-0 grid place-content-center text-center text-[min(20vw,160px)] leading-none font-extrabold text-[#e9e9e9]">
            {contactStage.map((word) => <span key={word} className="block">{word}</span>)}
          </p>
        ) : (
          <CubeArrows className="absolute top-24 right-5 z-10 flex gap-3 sm:right-[7vw]" onPrev={() => sceneRef.current?.spin(-1)} onNext={() => sceneRef.current?.spin(1)} />
        )}
      </div>

      <div className="relative z-10 mx-auto -mt-24 max-w-3xl px-5">
        <div className="glass px-6 py-9 text-center sm:px-10 sm:py-12">
          <h2 id="contact-title" className="text-2xl font-light text-balance sm:text-4xl">
            Let&apos;s build something <strong className="block font-bold">together.</strong>
          </h2>
          <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
            <button type="button" onClick={copyEmail} className="btn btn-solid max-w-full">
              <Icon name={status === 'copied' ? 'check' : 'copy'} className="size-4" />
              {status === 'copied' ? 'Email copied!' : profile.email}
            </button>
            <a href={whatsapp.url} target="_blank" rel="noopener noreferrer" aria-label={`WhatsApp ${profile.phone}`} className="btn">
              <Icon name="whatsapp" className="size-4" /> {profile.phone}
            </a>
          </div>
          <p role="status" className="mt-3 min-h-5 text-sm text-soft">
            {status === 'copied' && <span className="sr-only">Email address copied to clipboard</span>}
            {status === 'failed' && <>Couldn&apos;t copy. <a className="underline" href={`mailto:${profile.email}`}>Email me instead</a>.</>}
          </p>
          <div className="mt-4 flex justify-center"><SocialLinks /></div>
        </div>
      </div>
      <p className="px-5 py-10 text-center text-xs text-soft">© 2026 {profile.name}. Built with React, Three.js and Tailwind CSS.</p>
    </footer>
  )
}
