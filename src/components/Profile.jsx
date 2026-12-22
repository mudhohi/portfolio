import { profile } from '../data/portfolio.js'
import SocialLinks from './SocialLinks.jsx'

export default function Profile() {
  return (
    <section id="profile" aria-labelledby="profile-title" className="grid scroll-mt-0 gap-5 pt-20 pb-16 sm:py-24 md:grid-cols-[21rem_1fr]">
      <div className="glass tilt portrait mx-auto w-full max-w-[21rem] self-center">
        <span aria-hidden="true" className="portrait-word">Hello</span>
        <img src={profile.photo} alt={`Portrait of ${profile.name}`} width="800" height="1000" className="portrait-person" />
      </div>
      <div className="glass flex flex-col justify-center p-7 sm:p-10">
        <p className="chip self-start">
          <span className="relative flex size-2 shrink-0" aria-hidden="true">
            <span className="absolute inset-0 animate-ping rounded-full bg-prism-amber opacity-75 motion-reduce:animate-none" />
            <span className="relative size-2 rounded-full bg-prism-amber" />
          </span>
          {profile.status}
        </p>
        <h2 id="profile-title" className="mt-5 text-3xl leading-tight font-bold text-balance sm:text-5xl">{profile.name}</h2>
        <p className="mt-3 text-base font-light sm:text-xl">
          {profile.subheadline.split(' · ').map((part) => <span key={part} className="block">{part}</span>)}
        </p>
        <p className="mt-5 max-w-xl text-sm leading-7 text-soft">{profile.intro}</p>
        <div className="mt-7 flex flex-wrap gap-3">
          <a href="#projects" className="btn btn-solid">View Projects</a>
          <a href="#contact" className="btn">Contact Me</a>
        </div>
        <div className="mt-6"><SocialLinks withEmail /></div>
      </div>
    </section>
  )
}
