import Link from 'next/link'

const cities = [
  {
    id: 'taiwan',
    label: 'Taiwan',
    description: 'night markets, mountains & city life',
    href: '/taiwan',
  },
  {
    id: 'japan',
    label: 'Japan',
    description: 'temples, trains & hidden alleys',
    href: '/japan',
  },
  {
    id: 'uk',
    label: 'United Kingdom',
    description: 'castles, countryside & coastal towns',
    href: '/uk',
  },
]

export default function Home() {
  return (
    <div className="flex flex-col flex-1 justify-between px-6 py-16">

      {/* Hero */}
      <div className="flex flex-col items-center text-center flex-1 justify-center">
        <p className="text-xs text-white/40 mb-4 tracking-widest">// travel discovery</p>

        <h1 className="text-4xl md:text-5xl font-normal text-white leading-tight mb-4">
          see the vibe before you go.
        </h1>

        <p className="text-sm text-white/50 max-w-[400px] leading-relaxed mb-8">
          watch real travel vlogs for any city, before you book.
        </p>

        <div className="w-full max-w-sm border-t border-white/10 mb-8" />

        {/* City cards */}
        <div className="flex flex-col sm:flex-row gap-3 w-full max-w-2xl">
          {cities.map(({ id, label, description, href }) => (
            <Link
              key={id}
              href={href}
              className="flex-1 bg-[#111111] border border-white/10 rounded-lg p-6 text-left transition-colors hover:border-white/20 group"
            >
              <p className="text-sm text-white mb-1">{label}</p>
              <p className="text-xs text-white/40 leading-relaxed">{description}</p>
            </Link>
          ))}
        </div>
      </div>

      {/* Footer */}
      <p className="text-center text-xs text-white/20 mt-16">
        vlomap · mvp · 2026
      </p>

    </div>
  )
}
