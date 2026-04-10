'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

const cityLinks = [
  { label: 'Taiwan', href: '/taiwan' },
  { label: 'Japan', href: '/japan' },
  { label: 'United Kingdom', href: '/uk' },
]

export default function NavBar() {
  const pathname = usePathname()

  return (
    <nav className="sticky top-0 z-10 h-[52px] px-6 flex items-center justify-between border-b border-white/[0.08] bg-[#0a0a0a]">
      <Link
        href="/"
        className="text-sm tracking-widest [font-variant:small-caps] text-white"
      >
        vlomap
      </Link>

      <div className="flex items-center gap-6">
        {cityLinks.map(({ label, href }) => (
          <Link
            key={href}
            href={href}
            className={[
              'text-sm transition-colors',
              pathname === href
                ? 'text-white'
                : 'text-white/40 hover:text-white/70',
            ].join(' ')}
          >
            {label}
          </Link>
        ))}
      </div>
    </nav>
  )
}
