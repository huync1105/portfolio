const iconSize = 18

const links = [
  { href: '#hero', label: 'Home', icon: 'home' },
  { href: '#about', label: 'About', icon: 'user' },
  { href: '#skills', label: 'Skills', icon: 'code' },
  { href: '#projects', label: 'Projects', icon: 'folder' },
  { href: '#experience', label: 'Experience', icon: 'briefcase' },
  { href: '#contact', label: 'Contact', icon: 'mail' },
]

function NavIcon({ name, className = '' }) {
  const c = `shrink-0 ${className}`
  const props = { width: iconSize, height: iconSize, className: c, 'aria-hidden': true }
  switch (name) {
    case 'home':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
          <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
          <polyline points="9 22 9 12 15 12 15 22" />
        </svg>
      )
    case 'user':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
          <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
          <circle cx="12" cy="7" r="4" />
        </svg>
      )
    case 'code':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
          <polyline points="16 18 22 12 16 6" />
          <polyline points="8 6 2 12 8 18" />
        </svg>
      )
    case 'folder':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
          <path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z" />
        </svg>
      )
    case 'briefcase':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
          <rect width="20" height="14" x="2" y="7" rx="2" ry="2" />
          <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
        </svg>
      )
    case 'mail':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
          <rect width="20" height="16" x="2" y="4" rx="2" />
          <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
        </svg>
      )
    default:
      return null
  }
}

export default function Nav() {
  return (
    <nav
      className="sticky top-0 z-50 glass-card rounded-none border-x-0 border-t-0 py-2 px-3 sm:py-3 sm:px-4"
      aria-label="Main navigation"
    >
      <ul className="flex flex-wrap justify-center gap-2 sm:gap-4 md:gap-6">
        {links.map(({ href, label, icon }) => (
          <li key={href}>
            <a
              href={href}
              className="inline-flex items-center justify-center gap-1.5 sm:gap-2 min-h-[44px] min-w-[44px] sm:min-w-0 sm:min-h-0 py-1 sm:py-0 text-sm font-medium text-slate-200 hover:text-coral-400 transition-colors rounded-lg hover:bg-slate-700/50"
            >
              <NavIcon name={icon} />
              <span>{label}</span>
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}
