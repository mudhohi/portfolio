import { useState } from 'react'
import { MotionConfig } from 'framer-motion'
import usePointerLight from './hooks/usePointerLight.js'
import Navbar from './components/Navbar.jsx'
import Rail from './components/Rail.jsx'
import Hero from './components/Hero.jsx'
import Profile from './components/Profile.jsx'
import About from './components/About.jsx'
import Skills from './components/Skills.jsx'
import Projects from './components/Projects.jsx'
import Experience from './components/Experience.jsx'
import Awards from './components/Awards.jsx'
import Certifications from './components/Certifications.jsx'
import Game from './components/Game.jsx'
import Contact from './components/Contact.jsx'

export default function App() {
  const [skill, setSkill] = useState(null) // a skill picked in Skills filters Projects
  usePointerLight()

  const showProjects = (name) => {
    setSkill(name)
    document.getElementById('projects').scrollIntoView()
  }

  return (
    // reducedMotion="user" respects the visitor's OS accessibility setting
    <MotionConfig reducedMotion="user">
      <Navbar />
      <Rail />
      <Hero />
      <main className="mx-auto max-w-6xl px-5 sm:px-8">
        <Profile />
        <About />
        <Skills onShowProjects={showProjects} />
        <Projects skill={skill} onClearSkill={() => setSkill(null)} />
        <Experience />
        <Awards />
        <Certifications />
        <Game />
      </main>
      <Contact />
    </MotionConfig>
  )
}
