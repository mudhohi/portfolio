import { profile, socials } from '../data/portfolio.js'
import Icon from './Icon.jsx'

// `only` limits the list to these labels.
export default function SocialLinks({ withEmail = false, only }) {
  const links = withEmail
    ? [...socials, { label: 'Email', icon: 'mail', url: `mailto:${profile.email}` }]
    : socials
  const shown = only ? links.filter((link) => only.includes(link.label)) : links

  return (
    <ul className="flex gap-3">
      {shown.map(({ label, icon, url }) => (
        <li key={label}>
          <a href={url} aria-label={label} title={label} {...(url.startsWith('http') && { target: '_blank', rel: 'noopener noreferrer' })} className="round">
            <Icon name={icon} className="size-[18px]" />
          </a>
        </li>
      ))}
    </ul>
  )
}
