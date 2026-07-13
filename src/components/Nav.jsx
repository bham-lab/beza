const links = [
  { href: '#about', label: 'About' },
  { href: '#trajectory', label: 'Trajectory' },
  { href: '#project', label: 'Project' },
  { href: '#certificates', label: 'Certificates' },
  { href: '#contact', label: 'Contact' },
]

export default function Nav() {
  return (
    <nav className="sticky top-0 z-20 border-b border-line bg-void/85 backdrop-blur-md">
      <div className="max-w-[1080px] mx-auto px-8 h-16 flex items-center justify-between">
        <div className="font-display font-semibold text-lg">
          Bezakulu<span className="text-gold">.</span>
        </div>
        <ul className="flex gap-4 sm:gap-7">
          {links.map((l, i) => (
            <li key={l.href} className={i === 3 ? 'hidden sm:block' : ''}>
              <a
                href={l.href}
                className="text-sm text-starlight-dim hover:text-gold focus-visible:text-gold transition-colors"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  )
}
