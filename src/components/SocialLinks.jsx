import { profile, socials } from '../data/portfolio.js'
import Icon from './Icon.jsx'

export default function SocialLinks({ withEmail = false }) {
  const links = withEmail
    ? [...socials, { label: 'Email', icon: 'mail', url: `mailto:${profile.email}` }]
    : socials

  return (
    <ul className="flex gap-3">
      {links.map(({ label, icon, url }) => (
        <li key={label}>
          <a href={url} aria-label={label} title={label} {...(url.startsWith('http') && { target: '_blank', rel: 'noopener noreferrer' })} className="round">
            <Icon name={icon} className="size-[18px]" />
          </a>
        </li>
      ))}
    </ul>
  )
}
