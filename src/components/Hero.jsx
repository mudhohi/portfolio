import { useRef } from 'react'
import { hero } from '../data/portfolio.js'
import useGlassScene from '../hooks/useGlassScene.js'
import CubeArrows from './CubeArrows.jsx'
import SocialLinks from './SocialLinks.jsx'
import './Hero.css'

export default function Hero() {
  const sectionRef = useRef(null)
  const { sceneRef, state } = useGlassScene(sectionRef, hero.headline, { id: 'scene' })
  const failed = state === 'failed'
  const loaded = state === 'ready'

  return (
    <section className="hero" id="hero" ref={sectionRef}>
      {failed && (
        <div className="fallback" aria-hidden="true">
          {hero.headline.map((word) => <span key={word}>{word}</span>)}
        </div>
      )}
      <div className="ui">
        <h1 className="sr-only">{hero.headline.join(' ')}</h1>
        <header className="nav">
          <a href="#hero" className="logo">
            <img src="/favicon.svg" alt="" className="logo-mark" />
            <b>{hero.logo[0]}</b>
            <span>{hero.logo[1]}</span>
          </a>
          <ul className="nav-links">
            {hero.links.map((link) => (
              <li key={link.href}><a href={link.href}>{link.label}</a></li>
            ))}
          </ul>
        </header>
        <CubeArrows onPrev={() => sceneRef.current?.spin(-1)} onNext={() => sceneRef.current?.spin(1)} />
        <p className="tagline">
          {hero.tagline[0]}<br />
          {hero.tagline[1]} <strong>{hero.tagline[2]}</strong>
        </p>
        <div className="cta-row">
          <a href={hero.cta.href} className="cta">{hero.cta.label}</a>
          <SocialLinks only={['LinkedIn', 'WhatsApp']} />
        </div>
        {!failed && <div className={loaded ? 'loader done' : 'loader'} id="loader" aria-hidden={loaded}>Loading model</div>}
      </div>
    </section>
  )
}
